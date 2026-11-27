import { SKILLS_TAXONOMY, ALL_SKILLS_LIST } from './skillsDatabase.js';
import { normalizeKeyword } from './synonyms.js';
import { auditAtsHealth, estimateYearsOfExperience } from './parser.js';

/**
 * Extract all technical, domain, and soft skills from a body of text
 */
export function extractSkillsFromText(text) {
  if (!text) return new Map();

  const lowerText = ' ' + text.toLowerCase().replace(/[\r\n\t]/g, ' ') + ' ';
  const foundSkills = new Map(); // normalized skill -> { original, category, count }

  // Search each category in taxonomy
  for (const [category, skills] of Object.entries(SKILLS_TAXONOMY)) {
    for (const skill of skills) {
      // Escape special characters in skill name for regex (e.g., c++, c#, .net)
      const escapedSkill = skill.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
      
      // Word boundary regex that accounts for punctuation like c++ or .net
      let regex;
      if (skill.endsWith('+') || skill.endsWith('#')) {
        regex = new RegExp(`(?:^|\\s|[,;.:/])${escapedSkill}(?:\\s|[,;.:/]|\$)`, 'gi');
      } else {
        regex = new RegExp(`\\b${escapedSkill}\\b`, 'gi');
      }

      const matches = lowerText.match(regex);
      if (matches && matches.length > 0) {
        const canonical = normalizeKeyword(skill);
        const existing = foundSkills.get(canonical);
        if (existing) {
          existing.count += matches.length;
        } else {
          foundSkills.set(canonical, {
            skill: canonical,
            display: skill.toUpperCase() === skill ? skill : skill.charAt(0).toUpperCase() + skill.slice(1),
            category,
            count: matches.length
          });
        }
      }
    }
  }

  return foundSkills;
}

/**
 * Extract required years of experience from Job Description
 */
export function extractRequiredYearsFromJd(jdText) {
  const patterns = [
    /(\d+)\+?\s*(?:-\s*(\d+))?\s*(?:years?|yrs?)(?:\s+of)?\s+(?:hands-on\s+)?experience/i,
    /minimum(?:\s+of)?\s+(\d+)\s*(?:years?|yrs?)/i,
    /at\s+least\s+(\d+)\s*(?:years?|yrs?)/i,
    /(\d+)\s*\+\s*years/i
  ];

  for (const p of patterns) {
    const match = jdText.match(p);
    if (match) {
      return parseInt(match[1], 10);
    }
  }

  // Seniority cues
  if (/lead|principal|staff|director|head of/i.test(jdText)) return 8;
  if (/senior|sr\./i.test(jdText)) return 5;
  if (/mid-level|intermediate/i.test(jdText)) return 3;
  if (/junior|entry-level|associate/i.test(jdText)) return 1;

  return 2; // default
}

/**
 * Extract degree requirements from Job Description and Resume
 */
export function extractDegrees(text) {
  const degrees = [];
  const lower = text.toLowerCase();

  if (/ph\.?d|doctorate|doctoral/i.test(lower)) degrees.push('PhD');
  if (/master|m\.s\.|msc|mba/i.test(lower)) degrees.push('Masters');
  if (/bachelor|b\.s\.|bsc|b\.a\.|undergraduate/i.test(lower)) degrees.push('Bachelors');
  if (/associate|diploma/i.test(lower)) degrees.push('Associates');

  return [...new Set(degrees)];
}

/**
 * Multi-dimensional ATS Scorer
 */
export function calculateAtsMatch(resumeText, jobDescriptionText) {
  if (!resumeText || !jobDescriptionText) {
    return {
      overallScore: 0,
      breakdown: { hardSkills: 0, softSkills: 0, experience: 0, education: 0, formatting: 0 },
      matchedKeywords: [],
      missingCritical: [],
      missingBonus: [],
      stats: {}
    };
  }

  // 1. Extract skills from both documents
  const jdSkills = extractSkillsFromText(jobDescriptionText);
  const resumeSkills = extractSkillsFromText(resumeText);

  // 2. Classify JD skills into Critical (high frequency/required) vs Bonus
  const matchedKeywords = [];
  const missingCritical = [];
  const missingBonus = [];

  let jdHardSkillsCount = 0;
  let matchedHardSkillsCount = 0;
  let jdSoftSkillsCount = 0;
  let matchedSoftSkillsCount = 0;

  for (const [canonical, jdData] of jdSkills.entries()) {
    const isSoft = jdData.category === 'soft_skills_leadership';
    if (isSoft) {
      jdSoftSkillsCount++;
    } else {
      jdHardSkillsCount++;
    }

    const inResume = resumeSkills.has(canonical);

    if (inResume) {
      const resumeData = resumeSkills.get(canonical);
      matchedKeywords.push({
        skill: jdData.display,
        canonical,
        category: jdData.category,
        jdMentions: jdData.count,
        resumeMentions: resumeData.count
      });

      if (isSoft) matchedSoftSkillsCount++;
      else matchedHardSkillsCount++;
    } else {
      // Missing skill: check if critical (frequency >= 2 or core technical)
      const isCritical = jdData.count >= 2 || ['languages', 'frameworks_libraries', 'cloud_devops'].includes(jdData.category);
      const missingItem = {
        skill: jdData.display,
        canonical,
        category: jdData.category,
        jdMentions: jdData.count,
        importance: isCritical ? 'Critical' : 'Bonus'
      };

      if (isCritical) {
        missingCritical.push(missingItem);
      } else {
        missingBonus.push(missingItem);
      }
    }
  }

  // 3. Compute Subscores
  const hardSkillsScore = jdHardSkillsCount > 0
    ? Math.round((matchedHardSkillsCount / jdHardSkillsCount) * 100)
    : 100;

  const softSkillsScore = jdSoftSkillsCount > 0
    ? Math.round((matchedSoftSkillsCount / jdSoftSkillsCount) * 100)
    : 100;

  // 4. Experience Score
  const jdReqYears = extractRequiredYearsFromJd(jobDescriptionText);
  const resumeYears = estimateYearsOfExperience(resumeText);
  let experienceScore = 100;
  if (resumeYears < jdReqYears) {
    const ratio = resumeYears / jdReqYears;
    experienceScore = Math.max(Math.round(ratio * 90), 40);
  }

  // 5. Education Score
  const jdDegrees = extractDegrees(jobDescriptionText);
  const resumeDegrees = extractDegrees(resumeText);
  let educationScore = 100;
  if (jdDegrees.length > 0) {
    const hasMatch = jdDegrees.some(deg => resumeDegrees.includes(deg));
    educationScore = hasMatch ? 100 : 60;
  }

  // 6. Formatting & Health Audit
  const formattingAudit = auditAtsHealth(resumeText);
  const formattingScore = formattingAudit.healthScore;

  // 7. Weighted Composite Overall Score
  // Hard skills: 40%, Soft skills: 15%, Experience: 15%, Education: 10%, Formatting: 20%
  const overallScore = Math.min(
    100,
    Math.round(
      hardSkillsScore * 0.40 +
      softSkillsScore * 0.15 +
      experienceScore * 0.15 +
      educationScore * 0.10 +
      formattingScore * 0.20
    )
  );

  return {
    overallScore,
    breakdown: {
      hardSkills: hardSkillsScore,
      softSkills: softSkillsScore,
      experience: experienceScore,
      education: educationScore,
      formatting: formattingScore
    },
    matchedKeywords: matchedKeywords.sort((a, b) => b.jdMentions - a.jdMentions),
    missingCritical: missingCritical.sort((a, b) => b.jdMentions - a.jdMentions),
    missingBonus: missingBonus.sort((a, b) => b.jdMentions - a.jdMentions),
    experienceDetails: {
      jdYearsRequired: jdReqYears,
      resumeYearsFound: resumeYears,
      meetsRequirement: resumeYears >= jdReqYears
    },
    educationDetails: {
      jdDegreesRequired: jdDegrees,
      resumeDegreesFound: resumeDegrees,
      meetsRequirement: jdDegrees.length === 0 || jdDegrees.some(d => resumeDegrees.includes(d))
    },
    formattingAudit,
    stats: {
      totalJdKeywords: jdSkills.size,
      totalMatched: matchedKeywords.length,
      totalMissing: missingCritical.length + missingBonus.length
    }
  };
}
