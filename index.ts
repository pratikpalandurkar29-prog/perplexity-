import express from 'express';
import {tavily} from '@tavily/core';
import { GoogleGenAI } from '@google/genai'; // 1. Import Gemini SDK
import 'dotenv/config';
import { prompt_template } from './prompt';
import {system_prompt} from "./prompt";

const client = tavily({ apiKey: process.env.TRAVILY_API_KEY });
const ai = new GoogleGenAI({
    apiKey: process.env['GEMINI_API_KEY'],
});

const generationConfig = {
    temperature: 1,
    max_output_tokens: 65536,
    topP: 0.95,
    thinkingLevel: 'high',
};

const app = express();

app.use(express.json()); // for parsing application/json if we use body ,req.body we have to use express.json ass middle ware 

app.post('/perplexity_ask',async (req, res) => {
  //get the querry from the user
  const querry = req.body.querry; // give me the best rust resources 

  // make sure user has credit/acess to hit the endpoint 

  // check if we have web search index for a similar querry
  
  // web search to gather resources 
    
    const webSearchResponse = await client.search(querry, {
        searchDepth: "advanced"
    });

 const webSearchResult = webSearchResponse.results;








  // do some context engineering on prompt + web search responces
  // hit the llm amd stream back the respons

  const prompt =prompt_template
  .replace("{{web_Search_Results}}",JSON.stringify(webSearchResult))
  .replace("{{USER_querry}}",JSON.stringify(querry))



    const interaction = await ai.interactions.create({
        model: 'models/gemini-3-flash-preview',
        input: '',
        generation_config: generationConfig,
        system: system_prompt,
    });

    if (interaction.output_text) {
    console.log(interaction.output_text);
    }
  

});
  // also stream back sources and folloe up q (which we can get from onother parallel ll call )




app.listen(3000);
