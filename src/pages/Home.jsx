import { useEffect, useState } from "react";
import DoctorCard from "../component/DoctorCard";

function Home(){
    let [doctorData,setDoctorData]=useState([]);
    useEffect(()=>{
        fetch("https://api-bdti.onrender.com/doctors")
        .then((resp)=>(resp.json()))
        .then((data)=>{setDoctorData(data)})
        .then((error)=>(console.log(error)))
    },[])
    let filterDoctor=doctorData.filter((d)=>{
        return d.name.toLowerCase().includes(searchDoctor.toLowerCase())
    })
    let container={
        display:"flex",
        justifyContent:"flex-start",
        flexWrap:"wrap",
        gap:"20px",
        margin:"10px"
    }
    return(
        <div>
            <center>
                <label style={{frontsize:"25px"}}>search for Doctor:</label>
                <input type="text" name="search" id="search" onchange={(e)=>{
                    setSearchDoctor(e.target.value)}} style={{padding:"10px",width:"50%", borderRadius:"8px"}}/>

            </center>
            <div style={container}  >  
            {filterDoctor.length > 0 ?(filterDoctor.map((d)=>(
            
                <DoctorCard key={d.id} name={d.name} age={d.age} salary={d.salary} gender={gender} specialization={specialization}
                />
            ))): <h1 align='center'>Doctor Details Loading.....</h1>
            }
        </div>
    </div>    
    )
      
}
export default Home;