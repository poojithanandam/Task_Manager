{/*useEffect is a React Hook used to perform side effects in a component. 
    1. fetching data from an API
    2. setting a timer, setting an interval, Subscribing to external services
    useEffect(()=>{
    return()=>{}},[dependecies])  
    Effect callback: the function containing your side-effect logic. return code cleanup logic. dependency array: controls when React runs the effect again*/}
import {useState,useEffect, useRef} from 'react';
import axios from 'axios';
function UseEffectExamples(){
    const[useEffect1,setuseEffect1]=useState(0);
    const[msg1,setmsg1]=useState("first message");
    const[useEffect2, setuseEffect2]=useState(0);
    const[msg2,setmsg2]=useState("empty dependency array");
    {/*useEffect with dependency */}
    const[useEffect3,setuseEffect3]=useState(20);
    const[msg3,setmsg3]=useState(0);
    {/*multiple dependencies */}
    const[multiple1, setMultiple1]=useState(100);
    const[multiple2,setMultiple2]=useState(100);
    const[msg4,setmsg4]=useState("message4");
    const[timer1msg,settimermsg1]=useState("timer 1 not started");
    const[timer2msg,settimermsg2]=useState("timer 2 not started");
    {/*useEffect with event handlers */}
    const[event1,setevent1]=useState(200);
    const[event2,setEvent2]=useState(window.innerWidth);
    const[event3,setEvent3]=useState("press enter");
    {/*fetching data from APIs */}
    const[users1,setUsers1]=useState([]);
    const[loading1,setLoading1]=useState(true);
    const[error1,setError1]=useState("");
    {/*search with useEffect */}
    const[search1,setSearch1]=useState("");
    const[users2,setUsers2]=useState([]);
    const[loading2,setloading2]=useState(true);
    const[error2,setError2]=useState("");
    {/*debouncing */}
    const[users3, setUsers3]=useState([]);
    const[error3, setError3]=useState("");
    const[loading3,setLoading3]=useState(true);
    const[search2,setSearch2]=useState("");
    {/*useEffect with useRef */}
    const inputRef1=useRef(null);
    const[number1,setNumber1]=useState(0);
    {/*useEffect with abortcontroller */}
    const[users4,setUsers4]=useState([]);
    const[loading4,setLoading4]=useState(true);
    const[error4,setError4]=useState("");
    const[search4,setSearch4]=useState("");
    {/*useEffect with arrays */}
    const[number, setNumbers]=useState([10,20,30]);
    const[msg5,setMsg5]=useState([]);
    {/*useEffect with objects */}
    const[msg6, setMsg6]=useState({});
    const[object1,setObject1]=useState({name1:"ramu",age:45});
    {/*infinite loops */}
    const[infinite1, setInfinite1]=useState(0);
    {/*useEffect with no dependency array */}
    useEffect(()=>{setmsg1("useEffect is executing")});//this useEffect has no dependency array. so it executes after every committed render, including the initial render when you reload the page.
    {/*useEffect with an empty dependency array */}
    useEffect(()=>{setmsg2("2nd useEffect is running")},[])//in case of empty dependency array, the effect runs after the component's initial mount
    useEffect(()=>{setmsg3(useEffect3)},[useEffect3]);//after initial mount, again whenever the depenedency changes
    {/* useEffect with multiple dependencies */}
    useEffect(()=>{setmsg4(`multiple 1 is ${multiple1} and multiple2 is ${multiple2} inside useEffect`)},[multiple1,multiple2])//this effect executes when either multiple1 or multiple2 changes
    {/*cleanup with setTimeout */}
    useEffect(()=>{const timer1=setTimeout(()=>{settimermsg1("timer1 is started")},3000)
    return()=>clearTimeout(timer1)},[]);
    {/*cleanup with set Interval */}
    useEffect(()=>{const timer2=setInterval(()=>settimermsg2("timer 2 is running"),3000)
        return()=>clearInterval(timer2)
    },[]);
    {/*useEffect with event handlers */}
    useEffect(()=>{
        function handleClick1(){
            setevent1(event1+4)
        }
        window.addEventListener("click",handleClick1);
        return()=>{window.removeEventListener("click",handleClick1)}
    },[]);
    {/*resize */}
    useEffect(()=>{
        function handleResize(){
            setEvent2(window.innerWidth)
        }
        window.addEventListener("resize",handleResize);
        return()=>{window.removeEventListener("resize",handleResize)}
    },[]);
    useEffect(()=>{
        function handleKeyEvents(event){
            if(event.key==="Enter"){
                setEvent3("You pressed Enter!");
            }
        }
        window.addEventListener("keydown",handleKeyEvents)
        return()=>{window.removeEventListener("keydown",handleKeyEvents)}
    },[]);
    {/*fetching data from APIs */}
    useEffect(()=>{
        async function getUsers(){
            try{
                const response=await axios.get("https://jsonplaceholder.typicode.com/users");
                setUsers1(response.data);
            }
            catch(error){
                setError1(error.message);
            }
            finally{
                setLoading1(false);
            }
        }
        getUsers();
    },[]);
    {/*useEffect with search */}
    useEffect(()=>{
        async function searchUsers(){
            if(search1.trim()===""){
                setUsers2([]);
                return;
            }
            try{
                const response=await axios.get(`https://jsonplaceholder.typicode.com/users?name=${encodeURIComponent(search1)}`);
                setUsers2(response.data);
            }
            catch(error){
                setError2(error.message);
            }
            finally{
                setloading2(false);
            }
        }
        searchUsers();
    },[search1]);
    {/*debouncing with useEffect */}
    useEffect(()=>{
        const timer=setTimeout(async()=>{
            if(search2.trim()===""){
                setUsers3([]);
                return;
            }
            try{
                const response=await axios.get(`https://jsonplaceholder.typicode.com/users?name=${encodeURIComponent(search2)}`);
                setUsers3(response.data);
            }
            catch(error){
                setError3(error.message)
            }
            finally{
                setLoading3(false);
            }
        },500)
        return()=>clearTimeout(timer);
    },[search2]);
    {/*useEffect with useRef */}
    useEffect(()=>{inputRef1.current.focus()},[]);
    useEffect(()=>{
        const timer=setInterval(()=>setNumber1(prev=>prev+1),2000);
        return()=>clearInterval(timer);
    },[]);//avoiding stale closures using functional state updates
    {/*Abort Controller */}
    useEffect(()=>{
        const controller=new AbortController();//creates a controller
        async function fetchUsers(){
            if(search4.trim()===""){
                setUsers4([]);
                setLoading4(false);
                return;
            }
            try{
                const response=await axios.get(`https://jsonplaceholder.typicode.com/users?name=${encodeURIComponent(search4)}`,{signal:controller.signal});//passes the cancellation signal to the API request
                setUsers4(response.data);
            }catch(error){
                setError4(error.message);
            }
            finally{
                setLoading4(false);
            }
        }
        fetchUsers();
        return()=>{controller.abort()}//cancels the request
    },[search4]);
    {/*useEffect with arrays */}
    useEffect(()=>{setMsg5(number)},[number])
    {/*useEffect with objects */}
    useEffect(()=>{setMsg6(object1)},[object1]);
    // useEffect(()=>{setInfinite1(infinite1+1)});//infinite loops
    function addNumber1(){
        setNumbers(prev=>[...prev,40])
    }
    function addObject1(){
        setObject1(prev=>({...prev,age:prev.age+1}));
    }
    return(
        <div>
            <p>First UseEffect {useEffect1}</p>
            <p>UseEffect first message is {msg1}</p>
            <button onClick={()=>setuseEffect1(useEffect1+3)}>Increse useEffect1</button>
            {/*useEffet with empty dependency array */}
            <p>{useEffect2}</p>
            <p>{msg1}</p>
            <button onClick={()=>setuseEffect2(useEffect2+2)}>Increase useEffect2</button>
            {/*useEffect with dependency */}
            {useEffect3}
            <p>Third useEffect is {msg3}</p>
            <button onClick={()=>setuseEffect3(useEffect3+1)}>increase useEffect3</button>
            {/*multiple dependencies */}
            <p>multiple 1 is {multiple1} and mutiple 2 is{multiple2}</p>
            {msg4}
            <button onClick={()=>setMultiple1(multiple1+1)}>increase multiple 1</button>
            <button onClick={()=>setMultiple2(multiple2+1)}>increase multiple2</button>
            {/*3 lifecycle terms: 1. mount: component is added to the screen for the first time, 2. update: component renders again because state or props changed, 3. unmount: component is removed from the screen
            A cleanup function is a function that is returned from useEffect, react executes cleanup function when component unmounts. and 2nd case where cleanup function executes, react executes the cleanup function before running the effect again with the new dependency values */}
            {timer1msg}
            {timer2msg}
            {/*useEffect with event handlers */}
            <p>useEffect with event handlers {event1}</p>
            <p>window inner width is {event2}</p>
            <p>keyboard events {event3}</p>
            {/*fetching data from users */}
            {loading1 && <p>loading users</p>}
            {error1 && <p>error1</p>}
            {users1.map((user)=>
            <div key={user.id}>
                <p>{user.name}</p>
                <p>{user.email} - {user.address.city}</p>
            </div>)}
            {/*search with useEffect */}
            <input type="text" placeholder="Enter search term" value={search1} onChange={(e)=>setSearch1(e.target.value)}></input>
            {loading2 && <p>loading...</p>}
            {error2 && <p>{error2}</p>}
            {/* {users2.map((user)=>{<p>{user.name}</p>})}, When we are using curly braces {} inside arrow function, you need explicit return */}
            {users2.map((user)=>(<p>{user.name}</p>))}
            {/*Debouncing: Debouncing means delaying a function until user stops performing an action for a specified amount of time.
            Imagine you type Leanne into a search input. without debouncing your useEffect runs after every character, type L-api reaquest, type le-api request, type lea-api request, type lean-api request, type leann-api request, type leanne-api request , total 6 api requests in one search. with debouncing, we wait until the user stops typing for, say 500 milliseconds, then we send one api request, we can achieve debouncing with setTimeout */}
            {/*debouncing */}
            <input type="text" placeholder="debouncing" value={search2} onChange={(e)=>setSearch2(e.target.value)}></input>
            {users3.map((user)=>(<p>{user.name}-{user.address.city}</p>))}
            {/*we cannot make the effect callback itself async */}
            {/*useRef with useEffect */}
            <input type="text" ref={inputRef1}/>
            {number1}
            {/*Abort Controller: AbortController is a JavaScript feature used to cancel an ongoing operaion, such as API request. you type leanne an API request starts, before that request finishes, you change the search to ervin. a second API request starts. the second request finishes first and displayes ervin, the first request finishes later, and displays leanne, now your screen displays outdated search results.(example of race condition) */}
            {/*abort controller */}
            <input type="text" value={search4} onChange={(e)=>setSearch4(e.target.value)}></input>
            {users4.map((user)=>(<p>{user.name}</p>))}
            {/*useEffect with arrays */}
            {msg5.map((item,index)=>(<p key={index}>{item}</p>))}
            <button onClick={addNumber1}>add number to array</button>
            {/*useEffect with objects */}
            {object1.name1}
            {object1.age}
            {msg6.name1}
            {msg6.age}
            <button onClick={addObject1}>add value to object</button>
            {/*useEffect for calculations don't use */}
            {/*infinite loops */}
            {infinite1}
        </div>
    )
}
export default UseEffectExamples;