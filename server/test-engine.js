import { calculateAtsMatch } from './nlp/atsScorer.js';

const jd = `
Looking for a Senior Full Stack Engineer with 5+ years of experience.
Must have strong experience in React, TypeScript, Node.js, and PostgreSQL.
Hands-on experience with Docker, Kubernetes (k8s), and AWS is required.
Strong leadership, cross-functional collaboration, and communication skills.
Bachelor's degree in Computer Science or related field required.
Nice to have: Redis, GraphQL, and CI/CD pipelines.
`;

const resume = `
John Doe
johndoe@email.com | (555) 123-4567 | linkedin.com/in/johndoe | github.com/johndoe

Senior Software Engineer with 6 years of experience.
Expertise in React, TypeScript, Node.js, and Postgres.
Architected containerized services using Docker and Kubernetes on AWS.
Spearheaded cross-functional collaboration across product and engineering teams.
Bachelor of Science in Computer Science.

Experience:
- Architected enterprise cloud applications using React and Node.js.
- Reduced API response times by 40% with database indexing and caching.
- Spearheaded adoption of Docker for microservices development.
- Automated deployment workflows.
- Mentored junior engineers and conducted code reviews.
`;

const result = calculateAtsMatch(resume, jd);
console.log('Match Result Test:');
console.log('Overall Score:', result.overallScore);
console.log('Breakdown:', result.breakdown);
console.log('Matched count:', result.matchedKeywords.length);
console.log('Missing Critical count:', result.missingCritical.length);
console.log('Missing Bonus count:', result.missingBonus.length);
console.log('Formatting Score:', result.formattingAudit.healthScore);
