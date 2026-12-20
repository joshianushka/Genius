import express from "express";
import dotenv from "dotenv";


dotenv.config();
const port=process.env.PORT
const app=express();

app.use(express.json());



app.get("/",(req,res)=>{
    res.json({message:"hello from agent server"});
})

app.listen(port,()=>{
    console.log(`agent server is running on port ${port}`);
    
})
