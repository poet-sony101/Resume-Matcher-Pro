// Comprehensive Skills Taxonomy categorized for modern tech and business roles
export const SKILLS_TAXONOMY = {
  languages: [
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'golang', 'go', 'rust',
    'ruby', 'php', 'swift', 'kotlin', 'scala', 'r', 'dart', 'shell', 'bash', 'powershell',
    'sql', 'html', 'html5', 'css', 'css3', 'sass', 'scss', 'less', 'lua', 'perl', 'haskell',
    'elixir', 'clojure', 'matlab', 'vba', 'solidity', 'assembly', 'graphql'
  ],
  frameworks_libraries: [
    'react', 'react.js', 'react native', 'vue', 'vue.js', 'angular', 'next.js', 'nuxt.js',
    'svelte', 'sveltekit', 'node.js', 'express', 'express.js', 'nestjs', 'fastify', 'koa',
    'django', 'fastapi', 'flask', 'spring', 'spring boot', 'asp.net', '.net core', 'ruby on rails',
    'laravel', 'symfony', 'flutter', 'tailwind css', 'bootstrap', 'material ui', 'chakra ui',
    'styled-components', 'redux', 'redux toolkit', 'zustand', 'mobx', 'tanstack query', 'trpc',
    'electron', 'tauri', 'ionic', 'jquery', 'pandas', 'numpy', 'scipy', 'scikit-learn',
    'pytorch', 'tensorflow', 'keras', 'hugging face', 'langchain', 'llamaindex', 'opencv',
    'three.js', 'd3.js', 'prisma', 'typeorm', 'hibernate', 'sqlalchemy', 'entity framework'
  ],
  cloud_devops: [
    'aws', 'amazon web services', 'azure', 'microsoft azure', 'gcp', 'google cloud',
    'docker', 'kubernetes', 'k8s', 'terraform', 'ansible', 'pulumi', 'helm', 'jenkins',
    'github actions', 'gitlab ci', 'bitbucket pipelines', 'circleci', 'argo cd', 'flux',
    'prometheus', 'grafana', 'datadog', 'new relic', 'splunk', 'elk stack', 'elasticsearch',
    'logstash', 'kibana', 'nginx', 'apache', 'caddy', 'envoy', 'traefik', 'linux', 'unix',
    'ubuntu', 'debian', 'centos', 'redhat', 'serverless', 'aws lambda', 'cloud functions',
    'cloud run', 'fargate', 'ecs', 'eks', 'gke', 'aks', 's3', 'cloudfront', 'route 53',
    'iam', 'vpc', 'sqs', 'sns', 'eventbridge', 'dynamodb', 'step functions', 'open telemetry'
  ],
  databases_storage: [
    'postgresql', 'postgres', 'mysql', 'mariadb', 'mongodb', 'redis', 'memcached',
    'cassandra', 'couchdb', 'sqlite', 'dynamodb', 'cockroachdb', 'neo4j', 'oracle',
    'sql server', 'supabase', 'firebase', 'firestore', 'faunadb', 'pinecone', 'weaviate',
    'milvus', 'qdrant', 'chromadb', 'snowflake', 'bigquery', 'redshift', 'clickhouse'
  ],
  data_ai_ml: [
    'machine learning', 'deep learning', 'artificial intelligence', 'genai', 'generative ai',
    'natural language processing', 'nlp', 'computer vision', 'large language models', 'llm',
    'retrieval augmented generation', 'rag', 'reinforcement learning', 'data analysis',
    'data engineering', 'data science', 'business intelligence', 'power bi', 'tableau',
    'looker', 'apache spark', 'pyspark', 'apache kafka', 'kafka', 'apache flink', 'airflow',
    'dbt', 'databricks', 'hadoop', 'vector embeddings', 'fine-tuning', 'prompt engineering'
  ],
  architecture_methodology: [
    'microservices', 'monolith', 'event-driven architecture', 'rest api', 'restful',
    'graphql', 'grpc', 'websockets', 'rpc', 'domain-driven design', 'ddd', 'test-driven development',
    'tdd', 'behavior-driven development', 'bdd', 'ci/cd', 'agile', 'scrum', 'kanban',
    'system design', 'distributed systems', 'scalability', 'high availability', 'fault tolerance',
    'object-oriented programming', 'oop', 'functional programming', 'design patterns',
    'mvc', 'server-side rendering', 'ssr', 'static site generation', 'ssg', 'jamstack'
  ],
  testing_security: [
    'unit testing', 'integration testing', 'end-to-end testing', 'e2e', 'jest', 'vitest',
    'mocha', 'chai', 'cypress', 'playwright', 'selenium', 'puppeteer', 'pytest', 'junit',
    'postman', 'k6', 'jmeter', 'sonarqube', 'cybersecurity', 'owasp', 'penetration testing',
    'vulnerability assessment', 'soc2', 'iso 27001', 'oauth', 'oauth2', 'jwt', 'saml', 'sso',
    'zero trust', 'ssl/tls', 'encryption'
  ],
  soft_skills_leadership: [
    'leadership', 'mentorship', 'team leadership', 'people management', 'project management',
    'cross-functional collaboration', 'stakeholder management', 'communication', 'problem solving',
    'critical thinking', 'decision making', 'strategic planning', 'conflict resolution',
    'time management', 'adaptability', 'analytical skills', 'agile coaching', 'code review',
    'technical writing', 'documentation', 'customer facing', 'negotiation', 'hiring'
  ],
  certifications: [
    'aws certified solutions architect', 'aws certified developer', 'aws certified devops engineer',
    'aws certified cloud practitioner', 'google cloud certified', 'gcp professional cloud architect',
    'microsoft certified azure administrator', 'azure solutions architect', 'cka', 'ckad',
    'certified kubernetes administrator', 'pmp', 'project management professional', 'cissp',
    'ceh', 'certified ethical hacker', 'comptia security+', 'comptia network+', 'scrum master',
    'csm', 'safe agilist', 'prince2', 'itil'
  ]
};

// Flattened lookup set for quick matching
export const ALL_SKILLS_LIST = Object.values(SKILLS_TAXONOMY).flat();
