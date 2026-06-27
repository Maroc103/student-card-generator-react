import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ADD5, DECREMENT, INCREMENT } from "../Redux/Actions/types";
import { add5, decrement, increment } from "../Redux/Actions/counterActions";
function Counter() {
  const [count, setCount] = useState(0);
  const countState = useSelector((state) => state.count);
  const dispatch = useDispatch();
  const handleIncrement = () => {
    // setCount(count + 1);
    increment(dispatch);
  };
  const handleDicrement = () => {
    // setCount(count - 1);
    decrement(dispatch);
  };
  const addnumber = (vl) => {
    add5(vl, dispatch);
  };
  return (
    <div className="container">
      <p>{countState}</p>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDicrement}>Decrement</button>
      <button
        onClick={() => {
          addnumber(90);
        }}
      >
        add5
      </button>
    </div>
  );
}
export default Counter;
