// What each project was built with. One list feeds the home page, the case studies and the 3D tour.
export const tech = {
  dolmen: 'Python, FastAPI, React, Mapbox, Gemini',
  ally: 'Base44, Twilio, Google Maps, Google Calendar, Gmail',
  pod: 'TypeScript, React, AWS CDK, Claude, Whop',
  preppilot: 'Claude, Amazon Bedrock, AWS Lambda, DynamoDB',
  cartblanche: 'Python, Gemini, OpenAI, SQLite, Streamlit, Docker',
  docuflow: 'FastAPI, AWS Lambda, PostgreSQL, pgvector, Gemini, LandingAI',
  'wound-care-billing': 'Python, DuckDB, Gemini, Next.js',
  'triton-kernels': 'PyTorch, Triton, CUDA C++, NVIDIA A100',
  'llm-quantization': 'vLLM, Qwen2.5-7B, NVIDIA A100',
  'edge-cache': 'Python, Streamlit',
  'sec-filings-agent': 'Gemini, DuckDB, ChromaDB',
  specterross: 'ElevenLabs, Databricks, AWS Lambda, Gemini, React',
  'astro-rag': 'Cloudflare Workers, Cloudflare Vectorize, Cloudflare D1, Gemini, React',
  wildfire: 'TypeScript, Cloudflare Workers, PostgreSQL, Mapbox',
  'nyc-transit-hub': 'Python, Flask, SQLite, React, TypeScript, Gemini, Docker',
  optum: 'C#, .NET Core, React, SQL Server, Redis, gRPC, Azure, GitHub Actions, GPT-4',
  research: 'Python, pandas, SQL',
}

// Logos in public/logos. Names without an official logo to use are shown as text.
export const logos = {
  Python: 'python', FastAPI: 'fastapi', React: 'react', Mapbox: 'mapbox', Gemini: 'gemini', OpenAI: 'openai', 'GPT-4': 'openai', Twilio: 'twilio', 'Google Maps': 'google-maps', 'Google Calendar': 'google-calendar', Gmail: 'gmail',
  TypeScript: 'typescript', Claude: 'claude', PostgreSQL: 'postgresql', DuckDB: 'duckdb', ChromaDB: 'chroma', 'Next.js': 'nextjs', PyTorch: 'pytorch', 'CUDA C++': 'nvidia', 'NVIDIA A100': 'nvidia', vLLM: 'vllm', 'Qwen2.5-7B': 'qwen', 'Qwen3-8B': 'qwen',
  Streamlit: 'streamlit', ElevenLabs: 'elevenlabs', Databricks: 'databricks', 'Cloudflare Workers': 'cloudflare-workers', 'Cloudflare Vectorize': 'cloudflare', 'Cloudflare D1': 'cloudflare', Flask: 'flask', SQLite: 'sqlite', Docker: 'docker', '.NET Core': 'dotnet', 'C#': 'csharp',
  'SQL Server': 'sqlserver', Redis: 'redis', gRPC: 'grpc', Azure: 'azure', 'GitHub Actions': 'github-actions', Playwright: 'playwright', pandas: 'pandas', Swift: 'swift', LangGraph: 'langgraph', OpenSearch: 'opensearch',
  AWS: 'aws', 'AWS CDK': 'cdk', 'AWS Lambda': 'aws-lambda', 'Amazon Bedrock': 'bedrock', DynamoDB: 'dynamodb', Rekognition: 'rekognition', 'Amazon Lex': 'lex', NKI: 'neuron',
}

// Marks drawn in black or navy. They get a pale backing on dark sections.
export const dark = new Set(['nextjs', 'duckdb', 'openai', 'elevenlabs', 'mapbox', 'langgraph', 'sqlite', 'opensearch', 'pandas', 'aws', 'playwright', 'postgresql', 'grpc'])
