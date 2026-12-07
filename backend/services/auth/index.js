import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from 'dns';
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();
const port=process.env.port
const app=express();

app.get("/",(req,res)=>{
    res.json({message:"hello from auth"});
})

app.listen(port,()=>{
    console.log(`auth server is running on port ${port}`);
    connectDB();
})

