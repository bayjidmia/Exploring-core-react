import { useState } from "react"

export default function Countly(){
   const [count , setCount] =useState(0);
    const handleOut =()=>{
            const newcount =count+1;
            setCount(newcount)
    }
    return(
        <div>
            <h1>count :{count}</h1>
            <button onClick={handleOut}>click here </button>
        </div>
    )
}