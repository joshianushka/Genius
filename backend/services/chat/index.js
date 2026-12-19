import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import dns from 'dns';
import router from "./routes/chat.routes.js"

dns.setServers(["8.8.8.8", "8.8.4.4"]);

dotenv.config();
const port=process.env.PORT
const app=express();

app.use(express.json());

app.use("/",router)

app.get("/",(req,res)=>{
    res.json({message:"hello from chat server"});
})

app.listen(port,()=>{
    console.log(`chat server is running on port ${port}`);
    connectDB();
})
