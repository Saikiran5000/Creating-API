
const Employee=require("../models/Employee");


const createEmployee= async(req,res)=>{
    try{
        const {name,phone,city}=req.body;
       const  employee=new Employee({
            name,
            phone,
            city
        })
        await employee.save();    
        res.status(201).json(employee);
    }
    catch{
        console.log("error occured");
        res.status(500).json({message:"error"})
    }
}

module.exports={createEmployee};