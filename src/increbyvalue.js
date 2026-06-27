import React, { useState } from "react";


function Ibvalue(){
    const [count,setCount]=useState(0)
    const [add,setAdd]=useState()
    const handleIncrement=()=>{
        setCount(count+1)
    }
    const handleDecrement =()=>{
        setCount(count-1)
    }
    const handleclick=()=>{
        setCount(count + add);
    }
    return (
        <div>
            <button onClick={handleIncrement}>+</button>
            <p>{count} </p>
            <button onClick={handleDecrement}>-</button>
            <input  onChange={(e)=>{setAdd(parseInt(e.target.value));}}/>
            <button onClick={handleclick}>IncremenetByValue</button>
        </div>
    )
}

export default Ibvalue