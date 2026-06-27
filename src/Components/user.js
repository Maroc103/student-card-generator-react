import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { show } from "../Redux2/Actions/useractions";

function Users() {
    const user=useSelector((state)=>state.user)
    const dispatch=useDispatch()
    const handleshow=(user)=>{
        show(user,dispatch)
    }
    return (
        <div>
            <p> {user} </p>
            <button onClick={()=>{handleshow("abdelfattah")}}>Show</button>
        </div>
    )
}

export default Users;
