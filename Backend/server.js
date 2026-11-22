import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app=express();
const PORT=process.env.PORT;
import connectDB from "./db.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";

app.use(cors());
app.use(express.json());

await connectDB();

app.get("/",(req,res)=>{
    res.send("Vehicle service running");
});

app.use("/api/invoices", invoiceRoutes);

app.listen(PORT,()=>{
    console.log(`Here is your vehicle service bill on ${PORT}`);
});