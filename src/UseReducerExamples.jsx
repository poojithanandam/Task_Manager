{/*useReducer() is a React Hook used to manage state in a component. It is an alternative to useState(), especially when state management involves multiple actions or complex state updates. */}
{/*State: stores current data
    Action: Describes what operation should happen
    Reducer: a function that decides how the state should change based on action. 
    Dispatch: a function used to send an action to reducer. */}
    {/*const[state,dispatch]=useReducer(reducer, initialState); */}
    {/*Reducer: a reducer is a javaScript function that determines how the state should change based on received action. */}
    {/*function reducer(state,action){return new state} */}
    {/*action: an action is an object that describes what we want to do with the state.an action generally contains a type property. Action types are commonly written in uppercase for readability. this is a convention, not a React requirement */}
import {useReducer,createContext, useContext} from 'react';
{/*useReducer with useContext */}
const context1=createContext();
const initialState=0;
function reducer1(state,action){
    switch(action.type){
        case "INCREMENT":
            return state+1;
        case "DECREMENT":
            return state-1;
        case "RESET":
            return initialState;
        default:
            return state;//the default case handles unknown actions.
    }
}
function reducer2(state,action){
    if(action.type==="INCREMENT"){
        return state+action.payload
    }
}
function reducer3(state,action){
    if(action.type==="CHANGE_CITY"){
        return {...state, city:action.payload}
    }
}
function arrayReducer(state,action){
    switch(action.type){
        case "ADD":
            return [...state,action.payload];
        case "DELETE":
            return state.filter(item=>item!==action.payload)
        default:
            return state;
    }
}
function array2Reducer(state,action){
    switch(action.type){
        case "ADD":
            return [...state,action.payload];
        case "REMOVE":
            return state.filter(item=>item.name1!==action.payload)
    }
}
function lazyReducer1(state, action){
    if(action.type==="INCRE"){
        return state+11;
    }
    return state;
}
function lazyReducerInit(item){
    return item*10;
}
function reducer4(state,action){
    if(action.type==="INCREASE"){
        return state+10;
    }
    return state;
}
{/*we should not directly update the existing state, state.name1="bla"(wrong) correct:- return {...state, name1:"bla"}. If we mutate an object and return the same reference, React may not detect the change as a new state, so return a new object or new array.  */}
{/*second argument in useReducer function represents the initial state  */}
function UseReducerExamples(){
    {/*call useReducer() only at the top level of a React component */}
    const[count1,dispatch1]=useReducer(reducer1,initialState);
    {/*passing payload through dispatch */}
    const[count2,dispatch2]=useReducer(reducer2,0);
    {/*useRerducer with objects */}
    const[count3,dispatch3]=useReducer(reducer3,{name1:"Hari",age:32,city:"Hyd"});
    {/*useReducer with arrays */}
    const[array1,dispatch4]=useReducer(arrayReducer,["Sundar","Ramachari","Subbu"]);
    {/*array of objects */}
    const[array2,dispatch5]=useReducer(array2Reducer,[{name1:"japan",age:23},{name1:"England",age:45}])
    {/*lazy initialization: Imagine you want to initialize your state using a function that performs a complex calculation. Syntax: const[state, dispatch]=useReducer(reducer, initialArg, init); initialArg:- the argument passed to the initialization function. init:- a function that calculates the initial state. */}
    const[lazy1,dispatchLazy]=useReducer(lazyReducer1,1002,lazyReducerInit);
    {/*useReducer with useContext */}
    const[count4,dispatch6]=useReducer(reducer4,0);
    return(
        <div>
            {count1}
            <button onClick={()=>dispatch1({type:"INCREMENT"})}>Increase Count1</button>
            <button onClick={()=>dispatch1({type:"DECREMENT"})}>Decrease count1</button>
            <button onClick={()=>dispatch1({type:"RESET"})}>Rest count1</button>
            <p>UseReducer 2 {count2}</p>
            <button onClick={()=>dispatch2({type:"INCREMENT",payload:5})}>Increase count2</button>
            <p>Use Reducer with Objects {count3.name1}-{count3.age}-{count3.city}</p>
            <button onClick={()=>dispatch3({type:"CHANGE_CITY",payload:"bangalore"})}>Change use Reducer Object</button>
            {array1.map((item,index)=><p key={index}>{item}</p>)}
            <button onClick={()=>dispatch4({type:"ADD",payload:"Jagan"})}>Add array item</button>
            <button onClick={()=>dispatch4({type:"DELETE", payload:"Ramachari"})}>Delete array Item</button>
            {/*array of objects */}
            {array2.map((item,index)=><p key={index}>{item.name1}-{item.age}</p>)}
            <button onClick={()=>dispatch5({type:"ADD",payload:{name1:"Swiss",age:90}})}>add array of objects</button>
            <button onClick={()=>dispatch5({type:"REMOVE",payload:"England"})}>remove array of objects</button>
            {/*lazy Initialization */}
            {lazy1}
            <button onClick={()=>dispatchLazy({type:"INCRE"})}>Increase lazy1</button>
            {/*useReducer manages the state and defines how it changes. useContext allows other components to access the state and dispatch function without passing props. */}
            <context1.Provider value={{count4,dispatch6}}>
                <Child1/>
            </context1.Provider>
        </div>
    )
}
export default UseReducerExamples;
function Child1(){
    const{count4,dispatch6}=useContext(context1);
    return(
        <div>
            <p>UseReducer with useContext {count4}</p>
            <button onClick={()=>dispatch6({type:"INCREASE"})}>Increase count 4</button>
        </div>
    )
}