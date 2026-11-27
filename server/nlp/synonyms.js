// Normalization dictionary for common abbreviations, tech synonyms, and phrasing variants
export const SYNONYM_MAP = {
  // Abbreviations & Tech names
  'k8s': 'kubernetes',
  'kube': 'kubernetes',
  'postgres': 'postgresql',
  'pgsql': 'postgresql',
  'mongo': 'mongodb',
  'gcp': 'google cloud',
  'google cloud platform': 'google cloud',
  'aws': 'amazon web services',
  'azure': 'microsoft azure',
  'ms azure': 'microsoft azure',
  'js': 'javascript',
  'ts': 'typescript',
  'py': 'python',
  'golang': 'go',
  'reactjs': 'react',
  'react.js': 'react',
  'vuejs': 'vue',
  'vue.js': 'vue',
  'nextjs': 'next.js',
  'nuxtjs': 'nuxt.js',
  'nodejs': 'node.js',
  'node': 'node.js',
  'expressjs': 'express',
  'express.js': 'express',
  'nest': 'nestjs',
  'fastapi': 'fastapi',
  'spring-boot': 'spring boot',
  'tf': 'terraform',
  'ci/cd': 'ci/cd',
  'continuous integration': 'ci/cd',
  'continuous deployment': 'ci/cd',
  'continuous delivery': 'ci/cd',
  'gh actions': 'github actions',
  'ml': 'machine learning',
  'dl': 'deep learning',
  'ai': 'artificial intelligence',
  'genai': 'generative ai',
  'gen-ai': 'generative ai',
  'llms': 'large language models',
  'llm': 'large language models',
  'nlp': 'natural language processing',
  'cv': 'computer vision',
  'rag': 'retrieval augmented generation',
  'db': 'database',
  'rest': 'rest api',
  'restful': 'rest api',
  'restful apis': 'rest api',
  'e2e': 'end-to-end testing',
  'unit tests': 'unit testing',
  'front-end': 'frontend',
  'back-end': 'backend',
  'full-stack': 'fullstack',
  'pmp': 'project management professional',
  'csm': 'scrum master',
  'devops': 'devops',
  'mlopps': 'mlops',
  'tailwindcss': 'tailwind css',
  'tailwind': 'tailwind css',
  'git action': 'github actions'
};

/**
 * Normalizes a keyword string to its canonical form
 */
export function normalizeKeyword(word) {
  if (!word) return '';
  const clean = word.toLowerCase().trim().replace(/[-_]/g, ' ');
  return SYNONYM_MAP[clean] || SYNONYM_MAP[word.toLowerCase().trim()] || clean;
}
