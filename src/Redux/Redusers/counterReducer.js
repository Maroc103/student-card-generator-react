import {ADD5, DECREMENT, INCREMENT } from "../Actions/types";
const counterReducer = (state = {count:0}, action) => {
  switch (action.type) {
    case INCREMENT:
      return {...state,count:state.count+1};
    case DECREMENT:
      return {...state,count:state.count-1};
    case ADD5:
        return {...state,count:state.count+action.value}
    default:
      return state
  }
};
export default counterReducer;