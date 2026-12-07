import express from "express";
import dotenv from "dotenv";

dotenv.config();
const port=process.env.port
const app=express();

app.get("/",(req,res)=>{
    res.json({message:"hello from gateway"});
})

app.listen(port,()=>{
    console.log(`Gateway server is running on port ${port}`);
})

