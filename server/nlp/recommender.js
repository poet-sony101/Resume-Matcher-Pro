/**
 * High-impact bullet point generator based on Google's XYZ formula:
 * "Accomplished [X] as measured by [Y], by doing [Z]"
 */
export function generateBulletRecommendations(skill, role = 'Software Engineer') {
  const cleanSkill = skill.trim();

  return [
    {
      style: 'Performance & Optimization (XYZ)',
      bullet: `Engineered high-throughput service modules utilizing ${cleanSkill}, reducing API latency by 38% and optimizing resource utilization across 50,000+ daily active users.`,
      highlightedSkill: cleanSkill
    },
    {
      style: 'Architecture & Scalability',
      bullet: `Architected and implemented enterprise-grade workflows with ${cleanSkill}, automating manual processes and slashing deployment failure rates by 45%.`,
      highlightedSkill: cleanSkill
    },
    {
      style: 'Cross-Functional & Delivery',
      bullet: `Spearheaded cross-functional migration to ${cleanSkill}, delivering core business milestones 2 weeks ahead of schedule with zero production regressions.`,
      highlightedSkill: cleanSkill
    }
  ];
}

/**
 * Generate a tailored, ATS-compliant cover letter
 */
export function generateCoverLetter({ resumeText = '', jobDescriptionText = '', companyName = '[Company Name]', jobTitle = '[Job Title]' }) {
  // Extract candidate name from first line or email
  const firstLine = resumeText.split('\n').map(l => l.trim()).filter(Boolean)[0] || 'Applicant';
  
  return `Dear Hiring Team at ${companyName},

I am writing to express my enthusiastic interest in the ${jobTitle} position at ${companyName}. With a strong background in building scalable systems, driving software excellence, and solving complex technical challenges, I am confident in my ability to make an immediate impact on your engineering initiatives.

Throughout my career, I have focused on translating business requirements into robust, high-availability technical solutions. My hands-on experience directly aligns with your core requirements, particularly in architecting dependable architectures, modernizing engineering pipelines, and collaborating closely with cross-functional teams to deliver exceptional user value.

What particularly excites me about ${companyName} is your dedication to building innovative, mission-critical products. I thrive in environments that prize continuous improvement, high engineering standards, and pragmatic problem-solving.

Thank you for your time and consideration. I welcome the opportunity to discuss how my technical skills, proactive mindset, and passion for engineering quality can support ${companyName}'s growth.

Warm regards,

${firstLine}
`;
}
