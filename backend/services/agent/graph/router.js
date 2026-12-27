
import { getModel } from "../config/llmModels.js"

export const router=async(state)=>{
    const llm=await getModel("router")
    const prompt=`you are an agent router.
    available agents:
    -chat
    -search
    -coding
    -pdf
    -ppt
    -imageGen

    rules:

    chat:
    general conversations,
    explanation,
    learning,
    questions.

    search:
    current events,
    latest information,
    news,
    recent developments,
    internet lookup.

    coding:
    generate code,
    debug code,
    build projects,
    architecture,
    API design.

    pdf:
    questions about generate PDFs or document context.

    ppt:
    questions about generate PPTs or ppt context.

    imageGen:
    generate image

    Return ONLY one word:

    chat
    search
    coding
    pdf
    ppt
    imageGen

    User Query:
      ${state.prompt}
    `

    const response=await llm.invoke(prompt)

    return {
        ...state,
        agent:response.content.trim().toLowerCase() 
    }

}