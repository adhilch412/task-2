

import messageReducer from './message'
import {CounterReducer} from './counter'
import { createStore,combineReducers } from "redux";

const rootReducer=combineReducers({
  counter:CounterReducer,
  message:messageReducer,
})
const store=createStore(rootReducer);
export default store;


