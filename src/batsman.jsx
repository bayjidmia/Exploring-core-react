import { useState } from "react"





export default function Running (){
     

// state er kaj
  const [runs,setruns] =useState(5)

  const runns =()=>{
    const newruns =runs+1;
    setruns(newruns)
  }





    const Mystyle ={
        border :'2px solid red',
    paddingTop :'30px',
    paddingRight: '15px', 
    paddingBottom: '5px',
    paddingLeft: '25px', 
    }
    return(
        <div style={Mystyle}>
            <h1>player name :</h1>
            <p>player run :{runs}</p>
            <button onClick={runns}>click</button>
        </div>
    )
}