export const TRACKS = [
  { id:'all',    label:'All tracks',            dot:'var(--muted)' },
  { id:'ai',     label:'Artificial Intelligence',dot:'#7c5cfc' },
  { id:'ml',     label:'Machine Learning',       dot:'#1d9e75' },
  { id:'cloud',  label:'Cloud & Infrastructure', dot:'#185fa5' },
  { id:'data',   label:'Data Engineering',       dot:'#ba7517' },
  { id:'devops', label:'MLOps & DevOps',         dot:'#993c1d' },
]

export const TRACK_META = {
  ai:     { label:'Artificial Intelligence', color:'var(--ai)',    bg:'var(--ai-l)',    text:'var(--ai-d)',    border:'var(--ai-m)' },
  ml:     { label:'Machine Learning',        color:'var(--ml)',    bg:'var(--ml-l)',    text:'var(--ml-d)',    border:'var(--ml-m)' },
  cloud:  { label:'Cloud & Infrastructure',  color:'var(--cloud)', bg:'var(--cloud-l)', text:'var(--cloud-d)', border:'var(--cloud-m)' },
  data:   { label:'Data Engineering',        color:'var(--data)',  bg:'var(--data-l)',  text:'var(--data-d)',  border:'var(--data-m)' },
  devops: { label:'MLOps & DevOps',          color:'var(--devops)',bg:'var(--devops-l)',text:'var(--devops-d)',border:'var(--devops-m)' },
}

export const LEVEL_META = {
  beginner:     { label:'Beginner',     bg:'var(--ml-l)',     text:'var(--ml-d)' },
  intermediate: { label:'Intermediate', bg:'var(--data-l)',   text:'var(--data-d)' },
  advanced:     { label:'Advanced',     bg:'var(--ai-l)',     text:'var(--ai-d)' },
  expert:       { label:'Expert',       bg:'var(--devops-l)', text:'var(--devops-d)' },
}

export const TRACK_COUNTS = { ai:48, ml:62, cloud:55, data:38, devops:37 }

export const FEATURED_COURSE = {
  id:'llm-bootcamp', track:'ai', trackLabel:'Artificial Intelligence',
  icon:'🧠', title:'LLM Engineering Bootcamp',
  subtitle:'RAG · Fine-tuning · Agents · Evaluation',
  desc:'Build production LLM applications from scratch. Covers prompt engineering, retrieval-augmented generation, function calling, agent frameworks (LangChain, LlamaIndex), and model evaluation pipelines.',
  pills:['Python','LangChain','OpenAI API','FAISS','LlamaIndex','Pinecone'],
  progress:72, modules:36, hours:19, author:'Lena Schulz',
}

export const AUTHORS = [
  { initials:'LS', name:'Lena Schulz',     spec:'AI / LLMs',       track:'ai',    courses:8 },
  { initials:'PN', name:'Dr. Priya Nair',  spec:'Deep Learning',    track:'ml',    courses:7 },
  { initials:'MW', name:'Marcus Webb',      spec:'Cloud & Infra',    track:'cloud', courses:9 },
  { initials:'JK', name:'Jonas Kim',        spec:'Data Engineering', track:'data',  courses:6 },
  { initials:'FA', name:'Fatima Al-Rashid', spec:'MLOps',            track:'devops',courses:7 },
]

export const TAGS = ['LangChain','PyTorch','AWS','RAG','Docker','Kafka','Terraform','Spark','MLflow','Kubernetes','GCP','Agents','Hugging Face','OpenAI','dbt','Snowflake','FastAPI']
