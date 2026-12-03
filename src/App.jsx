import { useEffect, useState } from "react";
import DoctorCard from "./component/DoctorCard";
import AddDoctor from "./pages/AddDoctor";
function App(){
  let[doctorData,setDoctorData]=useState([]);
  useEffect(()=>{
    fetch("https://api-bdti.onrender.com/doctors")
    .then((resp)=>(resp.json()))
    .then((data)=>{setDoctorData(data)})
    .then((error)=>(console.log(error)))
  },[])
  console.log(doctorData)
  return (
    <div>
      {doctorData.length > 0 ?(doctorData.map((d)=>(
        <DoctorCard key={d.id} name={d.name} age={d.age} salary={d.salary} gender={d.gender} specialization={d.specialization}/>
      ))): <h1 align='center'>Doctor Details Loading...</h1>}
    </div>
  )
  
}
export default App;