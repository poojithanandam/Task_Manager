{/*useCallback() is a React hook that lets us cache a function definition between renders. It returns the same function reference between renders as long as its dependencies have not changed.
    const fun=useCallback(()=>{},[]);
    empty dependency, []. single dependency [count1]. Multiple dependencies : [count1, count2,count3] */}
    {/*React compares dependencies using Object.is() */}
import {useCallback,useState, createContext, useContext,useMemo} from 'react';
const context3=createContext();
function UseCallBackExamples(){
    const[count1,setCount1]=useState(0);
    {/*useCallback with useState */}
    {/*useCallback with useContext */}
    const[count2,setCount2]=useState(2000);
    const count1Callback=useCallback(()=>{setCount1(prev=>prev+4)},[]);//we can call state setters inside a useCallback() function. prev receives the latest value, so empty dependency is ok.
    const count2Callback=useCallback(()=>{setCount2(prev=>prev+3)},[]);
    const count2Memo=useMemo(()=>{return {count2,count2Callback}},[count2,count2Callback])
    return(
        <div>
            <p>UseCallback with useState {count1}</p>
            <button onClick={count1Callback}>Increase count1</button>
            <context3.Provider value={count2Memo}>
                <Child1/>
            </context3.Provider>
            {/*but this creates new object whenever parent renders so use useMemo */}
        </div>
    )
}
export default UseCallBackExamples;
function Child1(){
    const{count2,count2Callback}=useContext(context3);
    return(
        <div>
            <p>UseCallback with usecontext {count2}</p>
            <button onClick={count2Callback}>Increase useContext</button>
        </div>
    )
}
{/*useMemo:- Caches a calculated value, useCallback:- Caches a function reference */}
{/*useMemo:- Returns the calculated result, useCallback:- returns the function */}