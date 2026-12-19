import Conversation from "../models/conversation.model.js"


export const createConversation=async(req,res)=>{
    try{
        const userId=req.headers["x-user-id"]
        console.log("userId in createConversation:",userId)
        const conversation=await Conversation.create({
            userId:userId,
        })
        return res.status(201).json(conversation)
    }catch(err){
        return res.status(500).json({message:`create conversation error:${err}`})
    }
}