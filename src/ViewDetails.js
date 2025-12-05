import { use, useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom";

export default function ViewDetails(){


    const {studentid}=useParams();
    const[studentData,setstudentData] =useState({});
    useEffect(()=>{
        fetch("http://localhost:8000/students/" + studentid )
        .then((res)=>res.json())
        .then((data)=>setstudentData(data))
        .catch((err)=>console.log(err.message))
    }, []);
    
return(
    <div className="container">
        <h1> Student Details </h1>
       {   studentData && <div className="details">
            <p><strong>ID:</strong>{studentData.id}</p>
            <p><strong>Name:</strong>{studentData.name}</p>
            <p><strong>Place</strong>{studentData.place}</p>
            <p><strong>phone</strong>{studentData.phone}</p>
        </div>}
        <Link to="/" className="btn btn-back">Back</Link>
        
    </div>
)


}