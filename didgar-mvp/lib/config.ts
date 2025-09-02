export const config = {
  openaiApiKey: process.env.OPENAI_API_KEY,
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  enableRAG: process.env.ENABLE_RAG === '1',
  emailProvider: process.env.EMAIL_PROVIDER || 'none', // 'sendgrid' | 'ses' | 'none'
  sendgridKey: process.env.SENDGRID_API_KEY,
  sesRegion: process.env.AWS_REGION,
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};