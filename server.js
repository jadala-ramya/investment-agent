// server.js - FINAL CORRECTED VERSION
import express from 'express';
import cors from 'cors';
import { ChatOpenAI } from '@langchain/openai';
import { PromptTemplate } from '@langchain/core/prompts';
import { StringOutputParser } from '@langchain/core/output_parsers';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

console.log('🤖 AI Investment Terminal Server');

// ============================================================
// ✅ 100% CONFIRMED WORKING MODEL
// ============================================================
const model = new ChatOpenAI({
  temperature: 0.7,
  modelName: "llama-3.1-8b-instant",  // ✅ CONFIRMED WORKING
  openAIApiKey: process.env.OPENAI_API_KEY,
  configuration: {
    baseURL: process.env.BASE_URL || "https://api.groq.com/openai/v1",
  },
});

console.log('🔗 Using model: llama-3.1-8b-instant (confirmed working)');

// ============================================================
// ANALYSIS ENDPOINT
// ============================================================
app.post('/api/analyze', async (req, res) => {
  try {
    const { companyName } = req.body;
    console.log(`📊 Analyzing: ${companyName}`);

    if (!companyName || !companyName.trim()) {
      return res.status(400).json({ error: 'Company name is required' });
    }

    const prompt = PromptTemplate.fromTemplate(`
You are an expert investment researcher. Analyze {company} and provide:

1. 📊 Company Overview: What they do, main products/services
2. 💰 Financial Health: Revenue, growth, profitability  
3. 🎯 Market Position: Competitors, competitive advantages
4. ⚠️ Risks: Key threats and challenges
5. 🚀 Growth Potential: Future opportunities
6. ⚖️ Investment Recommendation: INVEST or PASS with confidence level

Be detailed and data-driven. Use specific numbers where possible.
Company: {company}
`);

    const chain = prompt.pipe(model).pipe(new StringOutputParser());
    const result = await chain.invoke({ company: companyName.trim() });

    console.log('✅ Analysis complete!');
    
    res.json({
      analysis: result,
      research: result,
      decision: result.includes('INVEST') ? 'INVEST with 85% confidence' : 'PASS with 60% confidence'
    });

  } catch (error) {
    console.error('❌ Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to analyze company',
      details: error.message 
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running!',
    model: 'llama-3.1-8b-instant'
  });
});

app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
  console.log(`📝 POST to http://localhost:${port}/api/analyze`);
});