import { useState, useEffect } from "react";
import axios from "axios";

function EmployeeForm({ refresh, editEmployee, setEditEmployee }) {

const [form,setForm] = useState({
name:"",
email:"",
mobile:"",
department:"",
salary:""
});

useEffect(()=>{

if(editEmployee){
setForm(editEmployee);
}

},[editEmployee])


const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value});
}


const handleSubmit = async(e)=>{

e.preventDefault();

if(!form.name || !form.email || !form.mobile || !form.department || !form.salary){
alert("All fields are mandatory");
return;
}

if(!/\S+@\S+\.\S+/.test(form.email)){
alert("Invalid email");
return;
}

if(form.mobile.length !== 10){
alert("Mobile must be 10 digits");
return;
}

if(form.salary<=0){
    alert("salary must be greater than 0");
    return;
}


if(editEmployee){

await axios.put(`http://localhost:5000/employees/${editEmployee._id}`,form);

setEditEmployee(null);

}
else{

await axios.post("http://localhost:5000/employees",form);

}

setForm({
name:"",
email:"",
mobile:"",
department:"",
salary:""
});

refresh();

}

return(

<div className="card p-4 mb-4 shadow">

<h4 className="mb-3">
{editEmployee ? "Update Employee" : "Add Employee"}
</h4>

<form onSubmit={handleSubmit}>

<div className="row">

<div className="col-md-6 mb-3">
<input className="form-control" name="name" value={form.name} placeholder="Employee Name" onChange={handleChange}/>
</div>

<div className="col-md-6 mb-3">
<input className="form-control" name="email" value={form.email} placeholder="Email" onChange={handleChange}/>
</div>

<div className="col-md-6 mb-3">
<input className="form-control" name="mobile" value={form.mobile} placeholder="Mobile Number" onChange={handleChange}/>
</div>

<div className="col-md-6 mb-3">
<input className="form-control" name="department" value={form.department} placeholder="Department" onChange={handleChange}/>
</div>

<div className="col-md-6 mb-3">
<input className="form-control" name="salary" value={form.salary} placeholder="Salary" onChange={handleChange}/>
</div>

</div>

<button className="btn btn-primary">

{editEmployee ? "Update Employee" : "Add Employee"}

</button>

</form>

</div>

)

}

export default EmployeeForm;