const express =require("express");
const mongoose=require("mongoose");
const cors=require("cors");

const Employee=require("./models/Employee");

const app =express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/employeeDB")
.then(()=>console.log("mongo DB connected"))
.catch(err=>console.log(err));

app.post("/employees", async (req,res)=>{

try{

const employee = new Employee(req.body);

await employee.save();

res.json(employee);

}
catch(err){
res.status(500).json(err);
}

});

app.get("/employees",async(req,res)=>{
    const employees=await Employee.find();
    res.json(employees);

});

app.delete("/employees/:id",async(req,res)=>{
    await Employee.findByIdAndDelete(req.params.id);
    res.json({message:"employee deleted"});
});


app.put("/employees/:id", async (req,res)=>{

try{

const updatedEmployee = await Employee.findOneAndUpdate(
{ _id: req.params.id },
req.body,
{ new:true }
);

res.json(updatedEmployee);

}
catch(err){

console.log(err);
res.status(500).json(err);

}

});
app.listen(5000,()=>{
console.log("Service running on port 5000");
});