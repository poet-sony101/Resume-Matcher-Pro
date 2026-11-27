import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

// Strong action verbs that ATS and hiring managers look for
export const STRONG_ACTION_VERBS = [
  'accelerated', 'achieved', 'architected', 'automated', 'built', 'championed', 'consolidated',
  'decreased', 'delivered', 'designed', 'developed', 'devised', 'doubled', 'drove', 'engineered',
  'established', 'executed', 'expanded', 'expedited', 'formulated', 'generated', 'guided',
  'implemented', 'improved', 'increased', 'initiated', 'instituted', 'integrated', 'launched',
  'led', 'maximized', 'mentored', 'migrated', 'modernized', 'negotiated', 'optimized',
  'orchestrated', 'overhauled', 'partnered', 'pioneered', 'reduced', 'refactored', 'resolved',
  'revamped', 'scaled', 'simplified', 'spearheaded', 'standardized', 'streamlined', 'transformed'
];

// Weak verbs and overused filler clichés that hurt ATS score
export const WEAK_FILLER_WORDS = [
  'helped with', 'responsible for', 'worked on', 'assisted in', 'duties included',
  'familiar with', 'participated in', 'handled', 'tried to', 'synergy', 'team player',
  'hard worker', 'go-to person', 'detail-oriented', 'self-starter', 'results-driven'
];

/**
 * Parse uploaded buffer (PDF or DOCX or text) into raw string
 */
export async function parseDocument(fileBuffer, mimeType, originalName = '') {
  const ext = originalName.toLowerCase().split('.').pop();

  if (mimeType === 'application/pdf' || ext === 'pdf') {
    const parser = new PDFParse({ data: fileBuffer });
    const textResult = await parser.getText();
    await parser.destroy();
    return textResult.text || '';
  }

  if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    ext === 'docx'
  ) {
    const result = await mammoth.extractRawText({ buffer: fileBuffer });
    return result.value || '';
  }

  // Fallback to UTF-8 string for txt/markdown
  return fileBuffer.toString('utf-8');
}

/**
 * Detect contact information from resume text
 */
export function extractContactInfo(text) {
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  const linkedinMatch = text.match(/linkedin\.com\/in\/[a-zA-Z0-9_-]+/i);
  const githubMatch = text.match(/github\.com\/[a-zA-Z0-9_-]+/i);
  const portfolioMatch = text.match(/https?:\/\/(?!linkedin|github)[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}[^\s]*/i);

  return {
    email: emailMatch ? emailMatch[0] : null,
    phone: phoneMatch ? phoneMatch[0] : null,
    linkedin: linkedinMatch ? linkedinMatch[0] : null,
    github: githubMatch ? githubMatch[0] : null,
    portfolio: portfolioMatch ? portfolioMatch[0] : null
  };
}

/**
 * Detect sections and quantify experience
 */
export function extractResumeSections(text) {
  const sections = {
    summary: '',
    experience: '',
    education: '',
    skills: '',
    projects: '',
    certifications: ''
  };

  const lines = text.split('\n');
  let currentSection = 'summary';

  for (const line of lines) {
    const trimmed = line.trim().toLowerCase();
    if (/^(work\s+experience|professional\s+experience|experience|employment\s+history)/i.test(trimmed)) {
      currentSection = 'experience';
      continue;
    } else if (/^(education|academic\s+background|degrees)/i.test(trimmed)) {
      currentSection = 'education';
      continue;
    } else if (/^(skills|technical\s+skills|core\s+competencies|technologies)/i.test(trimmed)) {
      currentSection = 'skills';
      continue;
    } else if (/^(projects|personal\s+projects|key\s+projects)/i.test(trimmed)) {
      currentSection = 'projects';
      continue;
    } else if (/^(certifications|licenses|credentials)/i.test(trimmed)) {
      currentSection = 'certifications';
      continue;
    }

    if (sections[currentSection] !== undefined) {
      sections[currentSection] += line + '\n';
    }
  }

  return sections;
}

/**
 * Estimate total years of professional experience from date ranges in text
 */
export function estimateYearsOfExperience(text) {
  const currentYear = new Date().getFullYear();
  const yearRegex = /\b(19\d{2}|20\d{2})\b/g;
  const matches = [...text.matchAll(yearRegex)].map(m => parseInt(m[1], 10));

  if (matches.length < 2) {
    // Check for explicit "X+ years of experience" pattern
    const explicitMatch = text.match(/(\d+)\+?\s*(?:years?|yrs?)(?:\s+of)?\s+experience/i);
    if (explicitMatch) {
      return parseInt(explicitMatch[1], 10);
    }
    return 1; // Default minimum
  }

  const validYears = matches.filter(y => y >= 1990 && y <= currentYear + 1);
  if (validYears.length === 0) return 1;

  const minYear = Math.min(...validYears);
  const maxYear = Math.max(...validYears);

  return Math.min(Math.max(maxYear - minYear, 1), 35);
}

/**
 * Audit formatting, readability, and ATS compliance health
 */
export function auditAtsHealth(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Detect bullet points
  const bulletMatches = text.match(/^[\s]*[•\-\*–]\s+.+/gm) || [];
  const bulletCount = bulletMatches.length;

  // Detect strong verbs
  const lowerText = text.toLowerCase();
  const foundStrongVerbs = STRONG_ACTION_VERBS.filter(verb => {
    const reg = new RegExp(`\\b${verb}\\b`, 'i');
    return reg.test(lowerText);
  });

  // Detect weak filler clichés
  const foundWeakWords = WEAK_FILLER_WORDS.filter(weak => {
    return lowerText.includes(weak);
  });

  // Check contact info
  const contact = extractContactInfo(text);

  // Issues list
  const issues = [];
  const praises = [];

  // Word count check
  if (wordCount < 300) {
    issues.push({
      type: 'warning',
      category: 'Length',
      message: `Resume is too short (${wordCount} words). ATS systems favor 450 - 900 words.`
    });
  } else if (wordCount > 1100) {
    issues.push({
      type: 'warning',
      category: 'Length',
      message: `Resume might be too lengthy (${wordCount} words). Keep under 1,000 words for a concise 1-2 page format.`
    });
  } else {
    praises.push(`Optimal resume word length (${wordCount} words).`);
  }

  // Bullet point density check
  if (bulletCount < 5) {
    issues.push({
      type: 'warning',
      category: 'Structure',
      message: 'Very few bullet points detected. ATS parses bulleted achievements much better than paragraphs.'
    });
  } else {
    praises.push(`Found ${bulletCount} bulleted achievements for easy ATS parsing.`);
  }

  // Action verbs check
  if (foundStrongVerbs.length < 5) {
    issues.push({
      type: 'action',
      category: 'Impact',
      message: 'Low number of powerful action verbs. Start bullets with strong verbs (e.g. Architected, Automated, Spearheaded).'
    });
  } else {
    praises.push(`Great action verb variety (${foundStrongVerbs.length} distinct power verbs).`);
  }

  // Weak buzzwords check
  if (foundWeakWords.length > 0) {
    issues.push({
      type: 'action',
      category: 'Clichés',
      message: `Found passive or overused phrases: ${foundWeakWords.slice(0, 3).map(w => `"${w}"`).join(', ')}. Replace with quantifiable results.`
    });
  }

  // Contact checks
  if (!contact.email) issues.push({ type: 'danger', category: 'Contact', message: 'Missing email address.' });
  if (!contact.phone) issues.push({ type: 'danger', category: 'Contact', message: 'Missing phone number.' });
  if (!contact.linkedin) issues.push({ type: 'action', category: 'Contact', message: 'No LinkedIn profile URL detected.' });

  // ATS formatting score (0 - 100)
  let healthScore = 100;
  if (!contact.email) healthScore -= 20;
  if (!contact.phone) healthScore -= 15;
  if (wordCount < 300 || wordCount > 1200) healthScore -= 15;
  if (bulletCount < 5) healthScore -= 15;
  if (foundStrongVerbs.length < 5) healthScore -= 10;
  if (foundWeakWords.length > 2) healthScore -= 10;

  return {
    healthScore: Math.max(healthScore, 20),
    wordCount,
    bulletCount,
    contact,
    strongVerbsCount: foundStrongVerbs.length,
    foundStrongVerbs: foundStrongVerbs.slice(0, 10),
    foundWeakWords,
    issues,
    praises
  };
}
