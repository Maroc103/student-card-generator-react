import { ADD5, DECREMENT, INCREMENT } from "./types";

export const increment = async (dispatch) => {
  return dispatch({ type: INCREMENT });
};
export const decrement = async (dispatch) => {
  return dispatch({ type: DECREMENT });
};
export const add5 = async (vl, dispatch) => {
  return dispatch({
    type: ADD5,
    value: vl,
  });
};
