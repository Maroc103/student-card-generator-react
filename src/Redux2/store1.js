import {applyMiddleware, legacy_createStore as createStore } from "redux";
import userReducer from "./Reducers/userReducer";
import reduxThunk from "redux-thunk";
const enhancer=window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
const store1 = createStore(userReducer,enhancer(applyMiddleware(reduxThunk)));

export default store1;
