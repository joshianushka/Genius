import { getModel } from "../config/llmModels.js"

export const chatAgent=async(state)=>{
    const llm=await getModel("chat")
    const systemPrompt="you are an intelligent AI assistant-GeniusAI. You are helpful, creative, clever, and very friendly. Answer as concisely as possible. If you don't know the answer, just say 'Hmm, I'm not sure.' Don't try to make up an answer."
    const response=await llm.invoke([
        {
            "role":"system",
            "content":systemPrompt
        },{
            "role":"human",
            "content":state.prompt
        }
    ])

    return{
        ...state,
        aiResponse:response.content
    }
}