// test-server.js
import express from 'express';
import cors from 'cors';
import { ChatOpenAI } from '@langchain/openai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = 3002;

app.use(cors());
app.use(express.json());

console.log('🧪 Test server starting...');
console.log('BASE_URL:', process.env.BASE_URL || 'https://keylessai.thryx.workers.dev/v1');

const model = new ChatOpenAI({
  temperature: 0.7,
  modelName: "gpt-4o",
  openAIApiKey: "not-needed",  // This is the key
  configuration: {
    baseURL: process.env.BASE_URL || "https://keylessai.thryx.workers.dev/v1",
  },
});

app.post('/api/test', async (req, res) => {
  try {
    const { message } = req.body;
    console.log('📩 Test message:', message);
    
    const response = await model.invoke(message);
    console.log('✅ Test response received');
    
    res.json({ 
      success: true, 
      response: response.content 
    });
  } catch (error) {
    console.error('❌ Test error:', error.message);
    console.error('Full error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message,
      details: error.stack 
    });
  }
});

app.listen(port, () => {
  console.log(`🧪 Test server running at http://localhost:${port}`);
  console.log(`   Try: POST http://localhost:${port}/api/test`);
  console.log(`   Body: { "message": "Hello, are you working?" }`);
});