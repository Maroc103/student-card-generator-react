import { SHOW } from "../Actions/types";

const userReducer = (state = { user: "none" }, action) => {
  switch (action.type) {
    case SHOW:
      return { ...state, user: action.user };
    default:
      return state;
  }
};
export default userReducer