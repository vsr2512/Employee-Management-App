import { useEffect, useState } from "react";
import axios from "axios";

import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

function App(){

const [employees,setEmployees] = useState([]);
const [editEmployee,setEditEmployee] = useState(null);

const fetchEmployees = async ()=>{

const res = await axios.get("http://localhost:5000/employees");

setEmployees(res.data);

}

useEffect(()=>{
fetchEmployees();
},[]);

return(

<div className="container mt-5">

<h2 className="text-center mb-4">
Employee Management System
</h2>

<EmployeeForm
refresh={fetchEmployees}
editEmployee={editEmployee}
setEditEmployee={setEditEmployee}
/>

<EmployeeTable
employees={employees}
refresh={fetchEmployees}
setEditEmployee={setEditEmployee}
/>

</div>

)

}

export default App;