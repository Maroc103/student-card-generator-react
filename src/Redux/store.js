import {applyMiddleware, legacy_createStore as createStore } from "redux";
import counterReducer from "./Redusers/counterReducer";
import reduxThunk from "redux-thunk"
const enhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__;

const store = createStore(counterReducer,enhancer(applyMiddleware(reduxThunk)));
export default store;
