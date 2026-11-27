import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { parseDocument, extractContactInfo, extractResumeSections, auditAtsHealth } from './nlp/parser.js';
import { calculateAtsMatch } from './nlp/atsScorer.js';
import { generateBulletRecommendations, generateCoverLetter } from './nlp/recommender.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDist = path.join(__dirname, '../client/dist');

const app = express();
const port = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Serve static frontend assets if directory exists
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
}

// Configure Multer for file uploads in memory
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 } // 15MB limit
});

// Sample data for quick testing
const SAMPLE_DATA = {
  softwareEngineer: {
    title: 'Senior Full Stack Engineer (Cloud & React/Node)',
    jobDescription: `Company: Apex Technologies
Title: Senior Full Stack Engineer
Location: Remote (US / Canada)

About the Role:
We are looking for a Senior Full Stack Engineer with 5+ years of professional experience to help scale our cloud-native enterprise platform. You will design, build, and maintain mission-critical web applications and distributed backend microservices.

Key Responsibilities:
- Design and implement responsive, high-performance web applications using React, TypeScript, and Next.js.
- Build resilient, scalable REST and GraphQL APIs using Node.js, Express, and PostgreSQL.
- Architect and manage cloud infrastructure on AWS (ECS, Lambda, S3, RDS, CloudWatch) using Terraform and Docker.
- Orchestrate automated CI/CD pipelines using GitHub Actions to achieve continuous deployment.
- Write robust unit testing and integration testing using Jest and Cypress.
- Mentor junior engineers, conduct thorough code reviews, and drive agile scrum practices.

Required Qualifications:
- Bachelor's degree in Computer Science, Software Engineering, or equivalent experience.
- 5+ years of experience with modern JavaScript / TypeScript, React, and Node.js.
- Strong expertise with PostgreSQL or MySQL and database schema optimization.
- Proven hands-on experience with Docker, Kubernetes, and AWS cloud services.
- Solid understanding of microservices architecture, system design, and security best practices (OAuth2, JWT).
- Strong communication, problem solving, and cross-functional leadership skills.

Bonus Points:
- Experience with Redis caching and Apache Kafka event streaming.
- Familiarity with Tailwind CSS and Next.js App Router.
- AWS Certified Solutions Architect certification.`,
    sampleResume: `ALEX RIVERA
San Francisco, CA | (555) 382-9102 | alex.rivera.dev@gmail.com | linkedin.com/in/alex-rivera-dev | github.com/alexrivera-dev

PROFESSIONAL SUMMARY
Results-driven Full Stack Engineer with 6 years of experience architecting high-performance web applications and cloud microservices. Proven track record of scaling user-facing applications using React, TypeScript, Node.js, and AWS. Passionate about automated testing, CI/CD, and developer productivity.

CORE TECHNICAL SKILLS
- Languages: TypeScript, JavaScript, Python, SQL, HTML5, CSS3
- Frontend: React, Redux, Next.js, Tailwind CSS, Jest
- Backend: Node.js, Express, PostgreSQL, REST API, GraphQL, Redis
- Cloud & DevOps: AWS (EC2, S3, RDS), Docker, GitHub Actions, CI/CD, Linux, Git
- Methodologies: Agile, Scrum, Microservices, System Design, Unit Testing, Code Review

WORK EXPERIENCE

Senior Software Engineer | CloudScale Systems (2022 - Present)
- Architected and deployed a multi-tenant SaaS dashboard using React, TypeScript, and Tailwind CSS, increasing page load speed by 42%.
- Engineered scalable REST APIs using Node.js and PostgreSQL, supporting over 200,000 concurrent API requests with 99.98% uptime.
- Containerized microservices using Docker and implemented automated testing in GitHub Actions CI/CD pipelines, decreasing release deployment cycles from 2 hours to 14 minutes.
- Mentored a team of 4 junior developers through regular pair programming and comprehensive code reviews.

Software Engineer | NexaByte Solutions (2019 - 2022)
- Built responsive client-facing web applications using React, Redux, and JavaScript, boosting user engagement by 28%.
- Designed database schemas and optimized complex SQL queries in PostgreSQL, reducing average query response times by 35%.
- Implemented automated unit testing with Jest, raising overall test coverage from 55% to 88%.
- Collaborated in a cross-functional agile team to ship bi-weekly sprint deliverables on time.

EDUCATION
Bachelor of Science in Computer Science | University of California, Berkeley (2015 - 2019)`
  },
  devOpsEngineer: {
    title: 'Senior DevOps / Cloud Platform Engineer',
    jobDescription: `Company: CloudGrid Infrastructure
Title: Lead DevOps Engineer
Requirements:
- 6+ years of experience in DevOps and Site Reliability Engineering.
- Deep expertise with Kubernetes, Docker, Helm, and Terraform.
- Extensive experience designing multi-region architectures on AWS or GCP.
- Mastery of Prometheus, Grafana, Datadog monitoring and incident response.
- Strong scripting skills in Python and Bash.
- Strong focus on security, SOC2 compliance, and zero-trust networking.`,
    sampleResume: `JORDAN CHEN
Seattle, WA | (206) 441-8930 | jordan.chen.ops@gmail.com | linkedin.com/in/jordanchen-ops

PROFESSIONAL SUMMARY
Senior DevOps Engineer with 7 years of expertise automating Kubernetes clusters, infrastructure-as-code, and resilient CI/CD pipelines.

CORE SKILLS
- Cloud: AWS, GCP, Terraform, Ansible
- Containers: Docker, Kubernetes, Helm
- CI/CD & Scripting: GitHub Actions, Jenkins, Python, Bash
- Observability: Prometheus, Grafana, Datadog, ELK Stack

EXPERIENCE
Lead DevOps Engineer | Vertex Cloud (2021 - Present)
- Automated Kubernetes cluster provisioning using Terraform on AWS, cutting infrastructure deployment times by 60%.
- Configured Prometheus and Grafana alerts, reducing Mean Time to Resolution (MTTR) by 45%.`
  }
};

// Route: Health check
app.get(['/api/health', '/health'], (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Route: Get sample resume and job description
app.get(['/api/sample-data', '/sample-data'], (req, res) => {
  res.json(SAMPLE_DATA);
});

// Route: Parse uploaded resume file (PDF/DOCX)
app.post(['/api/parse-resume', '/parse-resume'], upload.single('resumeFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    const rawText = await parseDocument(req.file.buffer, req.file.mimetype, req.file.originalname);
    const contactInfo = extractContactInfo(rawText);
    const sections = extractResumeSections(rawText);
    const audit = auditAtsHealth(rawText);

    res.json({
      fileName: req.file.originalname,
      fileSize: req.file.size,
      text: rawText,
      contactInfo,
      sections,
      audit
    });
  } catch (error) {
    console.error('File parsing error:', error);
    res.status(500).json({ error: 'Failed to parse file: ' + error.message });
  }
});

// Route: Run full ATS match comparison
app.post(['/api/match', '/match'], (req, res) => {
  try {
    const { resumeText, jobDescriptionText } = req.body;
    if (!resumeText || !jobDescriptionText) {
      return res.status(400).json({ error: 'Both resumeText and jobDescriptionText are required.' });
    }

    const matchResults = calculateAtsMatch(resumeText, jobDescriptionText);
    res.json(matchResults);
  } catch (error) {
    console.error('Match calculation error:', error);
    res.status(500).json({ error: 'Failed to calculate match: ' + error.message });
  }
});

// Route: Generate tailored STAR / XYZ bullet recommendations for a missing skill
app.post(['/api/generate-bullets', '/generate-bullets'], (req, res) => {
  try {
    const { skill, role } = req.body;
    if (!skill) {
      return res.status(400).json({ error: 'Skill is required.' });
    }
    const bullets = generateBulletRecommendations(skill, role);
    res.json({ skill, bullets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Route: Generate customized cover letter
app.post(['/api/generate-cover-letter', '/generate-cover-letter'], (req, res) => {
  try {
    const { resumeText, jobDescriptionText, companyName, jobTitle } = req.body;
    const letter = generateCoverLetter({
      resumeText,
      jobDescriptionText,
      companyName: companyName || 'Hiring Company',
      jobTitle: jobTitle || 'Target Role'
    });
    res.json({ coverLetter: letter });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fallback SPA routing to client index.html if present
if (fs.existsSync(clientDist)) {
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(clientDist, 'index.html'));
    }
    next();
  });
}

// Only listen directly when running outside of Vercel serverless environment
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`====================================================`);
    console.log(`🚀 Resume Matcher Pro Desktop is LIVE!`);
    console.log(`📡 URL: http://localhost:${port}`);
    console.log(`🔒 100% Local and Privacy-first processing active`);
    console.log(`====================================================`);
  });
}

export default app;
