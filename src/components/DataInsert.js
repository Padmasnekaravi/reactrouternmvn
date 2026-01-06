import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const DataInsert = () => {

  const navigate=useNavigate()
  const[sno,setSno]=useState("")
  const[sname,setSname]=useState("")
  const[mark,setMark]=useState("")
  const[rank,setRank]=useState("")
const [finres,setFinres]=useState([])

  const dis=(event)=>{
    if(event.target.id==="sno")
      setSno(event.target.value)
      if(event.target.id==="sname")
        setSname(event.target.value)
      if(event.target.id==="mark")
        setMark(event.target.value)
      if(event.target.id==="rank")
        setRank(event.target.value)
    }
const result=()=>{
  const resjson={
    sno:sno,
    sname:sname,
    mark:mark,
    rank:rank
  }
  console.log("myjson:",resjson)
  setFinres([resjson,...finres])//array object this import title
  //finres.push(resjson)
}
  return (
    <div>
      <h1>Student Details component</h1>
      <br></br>
      <input type="text" id="sno" onChange={(ev)=>dis(ev)} value={sno} placeholder='Enter roll number:'></input><br></br>
      <input type="text" id="sname" onChange={(ev)=>dis(ev)} value={sname} placeholder='Enter the sname:'></input><br></br>
     <input type="text" id="mark" onChange={(ev)=>dis(ev)} value={mark} placeholder='Enter the mark:'></input><br></br>
     <input type="text" id="rank" onChange={(ev)=>dis(ev)} value={rank} placeholder='Enter the rank:'></input><br></br>
     <button onClick={result}>store array</button>
     <button onClick={()=>navigate("/View")}>Go to view component</button>
     <hr size="2" color="blue"></hr>
           <h1>Student Result</h1>
      <hr size="2" color="blue"></hr>
      {finres.map((item)=>
      <>
     Roll Number:{item.sno}
      <br></br>
    Student Name:{item.sname}
      <br></br>
     Student Mark:{item.mark}
     <br></br>
     Student Rank:{item.rank}  
     <hr size="2" color="blue" width="90%" align="left"></hr>
     <br></br>   
     </>
)}
    </div>
  )
}

export default DataInsert

