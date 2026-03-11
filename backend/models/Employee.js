const mongoose =require("mongoose")
const employeeSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        trim:true
    },
    mobile:{
        type:String,
        required:true,
        trim:true
    },
    department:{
        type:String,
        required:true,
        trim:true
    },
    salary:{
        type:Number,
        required:true,
        trim:true
    }
});
module.exports= mongoose.model("Employee",employeeSchema);