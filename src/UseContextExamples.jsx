{/*useContext is a React Hook that allows components to access shared data without passing props manually through every intermediate component. It helps us share data between multiple components without prop drilling.*/}
{/*Prop Drilling: Prop Drilling means passing props through intermediate components that don't actually need those props */}
{/*createContext(): React provides a function createContext(). It creates a context object that can hold shared information for components.  const myContext=createContext() ,createContext creates a context, myContext stores that context object, we can use this context to share data with child components. you can also provide a default value. const myContexet=createContext("Hello"); the default value  is used when a component reads this context without a matching provider above it. */}
{/*Context Provider: a provider makes a context value available to components inside its tree 
    <myContext.provider value="hello">
    <component/>
    </myContext.provider> myContext.provider provides the value, value contains the shared data, components inside the provider can access the data */}
{/* useContext(): useContext() is the Hook used to read the nearest matching context value. const value=useContext(myContext);*/}
import {createContext, useContext, useState,useCallback, useMemo} from 'react';
const myContext1=createContext();//create a context object, this should be in outside component, at the module's top level.because we want to use the same context object to be reused across renders
{/*multiple contexts */}
const context1=createContext();
const context2=createContext();
const context3=createContext();
{/*useContext with default value */}
const context4=createContext("Default context");
function UseContextExamples(){
    {/*useContext with useState */}
    const[number1,setNumber1]=useState(0);
    {/*useContext with objects */}
    const Object1={name1:"Uday",age:21,city:"hyd"}
    {/*useContext with arrays */}
    const array1=["apple","banana","grapes"];
    {/*useContext with funtions */}
    const [array2,setArray2]=useState(["apple", "banana","grapes"]);
    {/*updating object with useContext */}
    const[object2,setObject2]=useState({name1:"Charu",aadhar:384579135});
    {/*useCallback */}
    {/*everytime App renders, JavaScript creates a new function */}
    {/*useCallback()-remembering a function, remembers a function reference between renders as long as its dependencies have not changed.*/}
    const[Object3, setObject3]=useState({Movie:"Vaaza",year:2026});
    {/*useMemo()-remembers the result of a calculation between renders */}
    {/*Everytime parent renders, a new object is created, even if the contents are the same, the object reference is different. context consumers can therefore re-render.  for optimize useCallback and useMemo*/}
    {/*useMemo()-to avoid creating a new context value object on every render when its contents have not changed. */}
    {/*useMemo() remembers the result of a calculation between renders while its dependencies remain unchanged.  */}
    const[Object4,setObject4]=useState({Mother:"Sara",Father:"Saran"});
    function addArray2(){
        setArray2(prev=>[...prev,"sapota"]);
    }
    function updateObject2(){
        setObject2(prev=>({...prev,name1:"Rasam"}))
    }
    const updateObject3=useCallback(()=>{
        setObject3(prev=>({...prev,year:2021}))
    },[]);
    const updateObject4=useCallback(()=>{setObject4(prev=>({...prev,Father:"Sara Father"}))},[]);
    const object4Memo=useMemo(()=>{return {Object4, updateObject4}},[Object4, updateObject4]);
    return(
        <div>
            <myContext1.Provider value="Hello"> {/*provider makes "hello" avaialble to components inside its tree */}
                <Child1/>
            </myContext1.Provider>
            <myContext1.Provider value="Ravan"> {/*myContext1.Provider provides "Ravan" to Component1 and its descendents, Intermediate components don't need to pass any props */}
                <Component1/>
            </myContext1.Provider>
            <myContext1.Provider value={{number1,setNumber1}}> {/*first {} is jsx expression, second {} is javascript object */}
                <UseState1/>
                <UseState2/>
            </myContext1.Provider>
            <myContext1.Provider value={Object1}>
                <Objectt1/>
            </myContext1.Provider>
            <myContext1.Provider value={array1}>
                <Arrayy1/>
            </myContext1.Provider>
            {/*multiple contexts */}
            <context1.Provider value="context1">
                <context2.Provider value="context2 context">
                    <context3.Provider value="context3 context">
                        <Multiple1/> {/*child can access all three contexts */}
                    </context3.Provider>
                </context2.Provider>
            </context1.Provider>
            {/*useContext with default values */}
            <Default1/>
            <context4.Provider value="context4">
                <Default2/>
            </context4.Provider>
            {/*same context has multiple providers  (Nested Providers)*/}
            {/*React reads the nearest matching provider above the component  */}
            <myContext1.Provider value="Prabhas">
                <Multiple2/>
                <Multiple3/>
                <myContext1.Provider value="Anushka">
                    <Multiple3/>
                    <myContext1.Provider value="Bahubali">
                        <Multiple4/>
                    </myContext1.Provider>
                </myContext1.Provider>
            </myContext1.Provider>
            {/*useContext with functions */}
            <myContext1.Provider value={{array2, addArray2}}>
                <Arrayy2/>
            </myContext1.Provider>
            {/*updating objects with useContext */}
            <myContext1.Provider value={{object2,updateObject2}}>
                <UpdateObjectt2/>
            </myContext1.Provider>
            {/*useCallback */}
            <myContext1.Provider value={{Object3,updateObject3}}>
                <UseCallBack1/>
            </myContext1.Provider>
            <myContext1.Provider value={object4Memo}>
                <UseMemo1/>
            </myContext1.Provider>
        </div>
    )
}
export default UseContextExamples;
function Child1(){
    const data=useContext(myContext1);//useContext(myContext1) tells react which context you want to read. react looks for the nearest matching provider above Child1. It returns the provider value, "Hello", the value is stored in data variable. call useContext() at the top level of function component. 
    return(
        <div>{data}</div>
    )
}
{/*useContext without prop drilling */}
function Component1(){
    return <Component2/>
}
function Component2(){
    return <Component3/>
}
function Component3(){
    return <Component4/>
}
function Component4(){
    const name=useContext(myContext1);
    return(
        <div>
            <p>Welcome, {name}</p>
        </div>
    )
}
function UseState1(){
    const {number1, setNumber1}=useContext(myContext1);
    return(
        <div>
            <p>First useState is {number1}</p>
            <button onClick={()=>setNumber1(number1+1)}>Increase useState1</button>
        </div>
    )
}
function UseState2(){
    const {number1,setNumber1}=useContext(myContext1);
    return(
        <div>
            <p>Second useState is {number1}</p>
            <button onClick={()=>setNumber1(number1+2)}>Increase useState2</button>
        </div>
    )
}
function Objectt1(){
    const user=useContext(myContext1);
    const{name1, age, city}=useContext(myContext1);
    return(
        <div>
            <p>{user.name1}-{user.age}-{user.city}</p>
            <p>{name1}</p>
            <p>{age}</p>
            <p>{city}</p>
        </div>
    )
}
function Arrayy1(){
    const data=useContext(myContext1);
    return(
        <div>
            {data.map((item,index)=><p key={index}>{item}</p>)}
        </div>
    )
}
{/*multiple contexts */}
function Multiple1(){
    const name=useContext(context1);
    const email=useContext(context2);
    const phone=useContext(context3);
    return(
        <div>
            {name}
            {email}
            {phone}
        </div>
    )
}
{/*useContext with default values */}
function Default1(){
    const default1=useContext(context4);//if a component uses the context, and no matching provider exists above it, it receives default value
    return(
        <div>
            <p>this is default context value:- {default1}</p>
        </div>
    )
}
function Default2(){
    const default2=useContext(context4);
    return(
        <div>
            <p>Context 4 value is {default2}</p>
        </div>
    )
}
{/*same context has multiple providers (Nested Providers) */}
function Multiple2(){
    const data=useContext(myContext1);
    return(
        <div><p>same context has multiple providers {data}</p></div>
    )
}
function Multiple3(){
    const data=useContext(myContext1);
    return(
        <div><p>same context has multiple providers {data}</p></div>
    )
}
function Multiple4(){
    const data=useContext(myContext1);
    return(
        <div><p>same context has multiple providers {data}</p></div>
    )
}
{/*useContext with functions */}
function Arrayy2(){
    const {array2,addArray2}=useContext(myContext1);
    return(
        <div>
            <button onClick={addArray2}>add array item</button>
            {array2.map((item,index)=><p key={index}>{item}</p>)}
        </div>
    )
}
{/*updating objects with useContext */}
function UpdateObjectt2(){
    const{object2,updateObject2}=useContext(myContext1);
    return(
        <div>
            {object2.name1}
            {object2.aadhar}
            <button onClick={updateObject2}>update object</button>
        </div>
    )
}
{/*context re-renders: when a context provider's value changes, React automatically re-renders the components that consume that context. react checks the previous and new provider values using Object.is() If they are different, context consumers are notified and re-renderd */}
{/*Object.is() is a JavaScript method used to check whether two values are the same */}
{/*Object.is(previousObject,newObject) */}
{/*parent renders can cause components to render again */}
{/*everytime App renders, a new function is created, Javascript creates a new Objects */}
{/*useCallback() */}
function UseCallBack1(){
    const{Object3,updateObject3}=useContext(myContext1);
    return(
        <div>
            {Object3.Movie}
            {Object3.year}
            <button onClick={updateObject3}>update usecallback</button>
        </div>
    )
}
{/*useMemo */}
function UseMemo1(){
    const{Object4,updateObject4}=useContext(myContext1);
    return(
        <div>
            <p>{Object4.Mother}</p>
            <p>{Object4.Father}</p>
            <button onClick={updateObject4}>Update Object4</button>
        </div>
    )
}


{/*Context API is a react feature used to share data between multiple components without passing props manually through every intermediate component, it helps us avoid a problem called prop drilling. */}
{/*useContext is a react hook used to consume or access the data provided by context API. */}
{/*context API is a react's data sharing feature, useContext() is hook. Context API is used to create and provide shared data,useContext() is used to consume shared data. Context API uses createContext() and Provider, useContext() uses useContex() */}
{/*context API is the overall mechanism for shared data between components whereas useContext() is a Hook provided by React to access that shared data. */}
