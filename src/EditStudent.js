import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditStudent(){
    const [id, setid] = useState("");
    const [name, setname] = useState("");
    const [place, setplace] = useState("");
    const [phone, setphone] = useState("");
    const navigate = useNavigate();
    const {studentid}=useParams();
    //const[studentData,setstudentData] =useState({});
    useEffect(()=>{
        fetch("http://localhost:8000/students/" + studentid )
        .then((res)=>res.json())
        .then((data)=> {
            console.log(data);
            setid(data.id);
            setname(data.name);
             setplace(data.place);
               setphone(data.phone);
        })
        .catch((err)=>console.log(err.message))
    }, []);


 
 const handleSubmit=(e)=>{
        e.preventDefault();
        const studentData= {id , name , place , phone};
        console.log(studentData);
        fetch("http://localhost:8000/students/"+ studentid ,{
            method : 'PUT',
            headers:{
                "content-type" : "application/json"
            },
            body: JSON.stringify(studentData)
         })
         
        .then((res)=>{
            alert("Student Data Saved Successfully")
            navigate("/");
        })
        .catch((err)=>console.log(err.message))
    
    }


return(
   <div className="container">
    <h2>Edit Student Details </h2>
    <form  onSubmit={handleSubmit}>
        <label htmlFor="id">ID: </label>
        <input type="text" id="id" placeholder="Enter your Id" name="id" required value={id} onChange={e=>setid(e.target.value)}/>

        <label htmlFor="Name">Name: </label>
        <input type="text" id="Name" placeholder="Enter you Name" name="Name" required  value={name} onChange={e=>setname(e.target.value)}/>

        <label htmlFor="Place">Place: </label>
        <input type="text" id="Place" placeholder="Enter your place"name="Place"required   value={place} onChange={e=>setplace(e.target.value)}/>

        <label htmlFor="Phone">Phone: </label>
        <input type="Phone" id="id" placeholder="Enter you Phone Number"name="Phone"required   value={phone} onChange={e=>setphone(e.target.value)}/>

        <button className="btn btn-save">Update</button>
        <Link to="/" className="btn btn-back">Back</Link>
    </form>
    </div>
)


}
