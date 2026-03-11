import axios from "axios";

function EmployeeTable({ employees, refresh, setEditEmployee }) {

const deleteEmployee = async(id)=>{

await axios.delete(`http://localhost:5000/employees/${id}`);

refresh();

}

return(

<div className="card p-4 shadow">

<h4 className="mb-3">Employee List</h4>

<table className="table table-striped table-hover">

<thead className="table-dark">
<tr>
<th>Name</th>
<th>Email</th>
<th>Mobile</th>
<th>Department</th>
<th>Salary</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{employees.map(emp=>(

<tr key={emp._id}>

<td>{emp.name}</td>
<td>{emp.email}</td>
<td>{emp.mobile}</td>
<td>{emp.department}</td>
<td>{emp.salary}</td>

<td>

<button
className="btn btn-warning btn-sm me-2"
onClick={()=>setEditEmployee(emp)}
>
Edit
</button>

<button
className="btn btn-danger btn-sm"
onClick={()=>deleteEmployee(emp._id)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default EmployeeTable;