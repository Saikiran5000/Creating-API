
const express=require("express");
const app=express()
const mongoose=require("mongoose");
const dotEnv=require("dotenv");
const bodyParser=require("body-parser");
const employeeRoutes=require("./routes/employeeRoutes");

dotEnv.config();
app.use(bodyParser.json());
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Mongodb connected")
})
.catch((error)=>{
    console.log(error);
});

app.use("/employees",employeeRoutes);

app.listen(5000,()=>{
    console.log("SERVER STARTED");
})