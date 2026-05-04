import express from 'express'
import mongoose from 'mongoose'
import router from './routes/authRoutes.ts';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv'
const app=express();
//update to env
const PORT=3000;
dotenv.config();
app.use(cookieParser())
app.use(express.json());

app.use('/',router);

const dbURI='mongodb://localhost:27017/bamboo';
mongoose.connect(dbURI).then(()=>{
    console.log("connected to mongodb");

console.log("Connected DB name:", mongoose.connection.name);
console.log("Connected host:", mongoose.connection.host);
console.log("Ready state:", mongoose.connection.readyState);
    app.listen(PORT,()=>console.log(`Server is running on port 3000`));
}).catch((err) => console.error('MongoDB connection error:', err));
