import { createStore,applyMiddleware } from "redux";
import {thunk} from "redux-thunk";

const initialState = {
    value:0
};
const Countereducer = (state = initialState, action) =>{
    switch(action.type){
        case "INCREMENT":
            return { ...state, value: state.value + 1 };
        case "DECREMENT":
            return { ...state, value: state.value - 1 };
        case "RESET":
            return {...state,value:0};
        default:
            return state;
    }
}
export const increment = () => {
    return {
        type: "INCREMENT"
    };
}
    export const decrement = () => {
    return {
        type: "DECREMENT"
    }
     
}
export const reset = () =>{
    return{
        type:"RESET"
    }
}

const store = createStore(Countereducer, applyMiddleware(thunk));

export default store;