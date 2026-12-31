{/* useRef is a React Hook used to store a value that persists between component renders
    1. It remembers its value even when the component re-renders
    2. updating its value does not trigger re render */}
import {useRef} from 'react';
import {useState} from 'react';
import {useEffect} from 'react';
//const myRef=useRef(initialvalue);//it return an object{current: initialValue}
function UseRefExamples(){
    const firstRef=useRef(32);
    const numberRef=useRef(10);
    const stringRef=useRef("String ref");
    const booleanRef=useRef(false);
    const arrayRef=useRef(["ram","sita"])
    const objectRef=useRef({name1:"lakshman",age:3402})
    {/*to update refs */}
    firstRef.current=20;
    numberRef.current=42;
    stringRef.current="updated ref";
    booleanRef.current=true;
    arrayRef.current=["updated","updates"];
    objectRef.current={"name1":"updated",age:56}
    {/*we can also update one property */}
    objectRef.current.name1="single property update in object"
    {/*Accessing DOM elements */}
    const dom1=useRef(null);
    const[displaydom1,setDisplaydom1]=useState("");
    {/*focus and blur using DOM element methods, we can access by using useRef */}
    const focusRef=useRef(null);
    const scrollToView=useRef(null); //suppose you have a long web page and an element at the bottom, you want to scroll automatically to that element.
    {/*updating DOM properties */}
    const changeColor=useRef(null);
    const previousValue=useRef(null);
    const[previousValueState,setPreviousValue]=useState(10);
    {/*useRef with useEffect */}
    const InputRef1=useRef(null);
    {/*setTimeout */}
    const TimerRef1=useRef(null);
    const[Timermsg1,setTimermsg1]=useState("Timer not started");
    {/*setInterval */}
    const TimerRef2=useRef(null);
    const[Timermsg2,setTimermsg2]=useState("this is timer 2 (set interval)")
    const TimerRef3=useRef(null);
    const[Timermsg3,setTimermsg3]=useState(0);
    const forwardRef1=useRef(null);
    {/*useRef with conditional Rendering */}
    const inputRef2=useRef("this is conditional rendering input");
    const[show,setShow]=useState(false);
    function updatedom1(){
        // return dom1.current.value; console.log(dom1.current.value)
        setDisplaydom1(dom1.current.value) 
        //dom1.current refers to the HTML element, .value accesses its current text.
    }
    function focusReff(){
        focusRef.current.focus(); {/*cursor automatically moves into the input box*/}
    }
    function blurRef(){
        focusRef.current.blur(); {/*curoser is removed from the input */}
    }
    function clickRef(){
        focusRef.current.click(); //click an element
    }
    function selectRef(){
        focusRef.current.select(); //selects text inside input element
    }
    function scrollRef(){
        scrollToView.current.scrollIntoView({behavior:"smooth"});
    }
    function updateColor(){
        changeColor.current.style.backgroundColor="blue";
        changeColor.current.placeholder="enter text";
        changeColor.current.disabled=true;
        changeColor.current.style.borderRadius="10px";
        changeColor.current.style.border="20px solid red";
    }
    {/* point: we can use multiple refs in one component */}
    function updatingMultipleRefs(){
        stringRef.current="updating multiple refs";
        numberRef.current=11;
        arrayRef.current=["multiple1","multiple2"];
    }
    function startTimer1(){
        TimerRef1.current=setTimeout(()=>{setTimermsg1("timer started")},3000);
    }
    function clearTimer1(){
        clearTimeout(TimerRef1.current);    
    }
    function startInterval1(){
        TimerRef2.current=setInterval(()=>{setTimermsg2("set interval is executing")},2000)
    }
    function clearInterval1(){
        clearInterval(TimerRef2.current);
    }
    function callbackreff1(element){
        if(element){
            element.focus()
        }
    }
    function forwardReff1(){
        forwardRef1.current.focus();
    }
    useEffect(()=>{previousValue.current=previousValueState},[previousValueState]);
    useEffect(()=>InputRef1.current.focus(),[]);
    useEffect(()=>{TimerRef3.current=setInterval(()=>setTimermsg3(prev=>prev+2),3000)
        return ()=>{clearInterval(TimerRef3.current)}
    },[]);
    //cleanup function will execute when the component is unmounted. 
    //In useEffect, the function returned by the effect callback is called the cleanup function
    return(
        <div>
            <p>first ref is {firstRef.current}</p>
            {firstRef.current} {/*use .current to access or update the value stored in ref. */}
            <p>number is {numberRef.current}</p>
            <p>string ref is {stringRef.current}</p>
            {booleanRef.current && <p>booleanRef</p>}
            {/* {arrayRef.map((index,item)=><p>{item.current}</p>)} */} {/*arrayRef is an ref object. not an array use array.current */}
            {arrayRef.current.map((index,item)=><p key={index}>{item}</p>)} {/*0,1*/}
            {arrayRef.current.map((item,index)=><p key={index}>{item}</p>)}
            {/*object Ref */}
            <p>from object ref {objectRef.current.name1}</p>
            <p>from object ref {objectRef.current.age}</p>
            {/*normal variable does not preserve its value between renders, useRef.current preserves its value  */}
            {/*use useState when the UI should update after a value changes. use useRef when you need to remember a value without triggering a re-render.  */}
            {/*access DOM elements */}
            <input type="text" ref={dom1}></input>{/*ref={dom1} connects your ref object to the HTML input element*/}
            <p>DOM Ref value is {displaydom1}</p>
            <button onClick={updatedom1}>see dom1</button>
            {/*by using only useRef, we can print the value in console, to print in document, we need useState because useRef alone does not trigger a re-render, but useState does. */}

            {/*uncontrolled input := when the input's value is managed by the DOM (browser) rather than being controlled by react state*/}
            {/*focus and blur */}
            <input type="text" ref={focusRef}></input>
            <button onClick={focusReff}>focus Ref</button>
            <button onClick={blurRef}>blur ref</button>
            <button onClick={clickRef}>click ref</button>
            <button onClick={selectRef}>select Ref</button>
            {/*scroll into view */}
            <button onClick={scrollRef}>scroll Ref</button>
            <h3 ref={scrollToView}>Scroll into view</h3>
            {/*updating DOM properties */}
            <input type="text" ref={changeColor}></input>
            <button onClick={updateColor}>Update DOM Property</button>
            {/*updating and accessing multiple refs at a time */}
            <button onClick={updatingMultipleRefs}>update multiple refs</button> {/*this will not change in UI becuase updating these values will not trigger re-render */}
            {/*storing previous values using useRef */}
            <p>previousvalue is {previousValueState}</p>
            <button onClick={()=>setPreviousValue(previousValueState+20)}>increse previous value</button>
            {/*useRef has 2 common purposes: 1.access DOM elements, 2.store values between renders */}
            <p>Previous value is {previousValue.current}</p>
            {/*useRef with useEffect */}
            <input type="text" ref={InputRef1} />
            {/*set Time out */}
            <button onClick={startTimer1}>Start timer 1</button>
            <button onClick={clearTimer1}>stop timer 1</button> {/*message is not displaying because updating a value cannot trigger re-render */}
            <p>{Timermsg1}</p>
            {/*setTimeout executes a function only once after the specified delay. setInterval() executes a function repeatedly after every specified interval until we stop it. */}
            {/*set interval */}
            <p>{Timermsg2}</p>
            <button onClick={startInterval1}>start set interval</button>
            <button onClick={clearInterval1}>stop set interval 1</button>
            {/*cleanup functions */}
            <p>Clean up Intervals {Timermsg3}</p>
            {/*callback refs */}
            {/* <input type="text" ref={callbackreff1} /> */}{/*commented because focus coming again and again */}
            {/*forward Ref */}
            <Child ref={forwardRef1}></Child>
            <button onClick={forwardReff1}>Forward Ref</button>
            {/*useRef with conditional rendering */}
            <button onClick={()=>setShow(!show)}>Show component(conditional Rendering)</button>
            {show && <p>{inputRef2.current}</p>}
        </div>
    )
}
export default UseRefExamples;

function Child({ref}){
    return(
        <div>
            <input type="text" ref={ref} placeholder="Forward Ref"/>
        </div>
    )
}