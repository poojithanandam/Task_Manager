import {useState} from 'react';
//State is data that a React component remembers. When State changes, React re-renders the component to display the updated information
//const[age,setAge]=useState(22); the value is inside useState() is initial state. 
//initial value can be string, number, boolean, array, object, function
//const[student,setStudent]=useState([]);
//const[studentsetStudent]=useState({});
//never directly modify an object or array stored in state, student.name="priya"(wrong)
//string state
function UseStateExamples(){
    const[StringState,setStringState]=useState("String state");
    //call hooks at the top level of your component
    const[NumberState,setNumberState]=useState(0);
    const[booleanState,setBooleanState]=useState(false);
    const[inputState,setInputState]=useState("");
    const[objectState,setObjectState]=useState({
        name1:"Sujith",
        age:45,
        movie:"saho"
    })
    const[arrayState,setArrayState]=useState(["Roshan","Roshini"]);
    const[arrayOfObjects,setArrayOfObjects]=useState([{name1:"first",age:21},{name1:"second",age:22}]);
    const[arrayOfObjectsname1, setArrayOfObjectsname1]=useState("");
    const[functionalStateUpdate,setFunctionalStateUpdate]=useState(12);
    const[nestedObjects,setNestedObjects]=useState({name1:"raghu",age:23,classes:{first:1,second:2}});
    const initialState=0;
    const[initial,setInitial]=useState(initialState);
    const[lazyInitialization,setLazyInitialization]=useState(lazy);
    //you pass a function itself to react. react calls it to calculate the initial state, react does not call it again on subsequent renders. lazy initialization is about avoiding unnecessary repeated initial state calculations
    const[price, setPrice]=useState(10);
    const DerivedState=price*NumberState;
    function addArrayState(){
        setArrayState([...arrayState,"Simran"])
    }
    function deleteArrayState(name1){
        setArrayState(arrayState.filter(a=>a!==name1))
    }
    function updateArrayState(){
        setArrayState(arrayState.map(a=>a==="Roshini"?"updated":a))
    }
    function addArrayOfObjects(){
        setArrayOfObjects([...arrayOfObjects,{name1:"third",age:24}])
    }
    function deleteArrayOfObjects(value){
        setArrayOfObjects(arrayOfObjects.filter(a=>a.name1!==value))
    }
    function updateArrayOfObject(){
        setArrayOfObjects(arrayOfObjects.map(a=>a.name1==="first"?{...a,name1:"bhoom"}:a))
    }
    function updateNestedObjects(){
        setNestedObjects({...nestedObjects,classes:{...nestedObjects.classes,first:67}})
    }
    function reset(){
        setInitial(initialState);
    }
    function updateStateBatching(){
        setStringState("state batching")
        setNumberState(99)
    }
    function lazy(){
        return 34;
    }
    return(
        <div>
            {StringState}
            {/*String state*/}
            <button onClick={()=>setStringState("String state changed")}>StringState</button> 
            {/* number state */}
            {NumberState}
            <button onClick={()=>setNumberState(NumberState+1)}>Number State</button>
            {/* boolean state */}
            {booleanState && <p>this is true</p>} {/*conditional rendering */}
            <button onClick={()=>setBooleanState(!booleanState)}>Toggle to change boolean state</button>
            {/* input state, onChange runs when user types */}
            <p>hello, {inputState}</p>
            <input type="text" value={inputState} onChange={(e)=>setInputState(e.target.value)}></input>
            {/* object state */}
            {objectState.name1}
            {objectState.age}
            {objectState.movie}
            <button onClick={()=>setObjectState({...objectState,name1:"director"})}>Change object state</button>
            {/* Array state */}
            <div>
                {arrayState.map((index,item)=><p key={index}>{item}</p>)} {/*0 and 1 are printing*/}
                {arrayState.map((item,index)=><p key={index}>{item}</p>)} {/* Roshan and Roshini are printing */} 
                <button onClick={()=>setArrayState([...arrayState,"Ro"])}>Change array state</button> {/*the spread operator creates a new array with old values and the new value */}
                <button onClick={()=>addArrayState()}>Add Array State</button>
                <button onClick={()=>deleteArrayState("Roshini")}>delete Array State</button>
                <button onClick={()=>updateArrayState()}>update array state</button>
            </div>
            {/*array of objects */}
            {arrayOfObjects.map(a=><p>{a.name1}-{a.age}</p>)}
            <button onClick={()=>addArrayOfObjects()}>add array of objects</button>
            <input type="text" value={arrayOfObjectsname1} onChange={(e)=>setArrayOfObjectsname1(e.target.value)} /> 
            <button onClick={()=>deleteArrayOfObjects(arrayOfObjectsname1)}>delete array of objects</button>
            <button onClick={()=>updateArrayOfObject()}>update array of objects</button>
            {/*functional state updates , the functional update calculates the new value using the previous state value*/}
            {functionalStateUpdate}
            <button onClick={()=>setFunctionalStateUpdate(previousfunctionalStateUpdate=>previousfunctionalStateUpdate+1)}>functional state updates</button>
            {/*updating nested objects */}
            {/* {nestedObjects.map(nest=><p>{nest.name1}-{nest.age}-{nest.classes.first}-{nest.classes.second}</p>)} */}
            {/*map() method can be used with arrays */}
            <p>{nestedObjects.name1}-{nestedObjects.age}-{nestedObjects.classes.first}-{nestedObjects.classes.second}</p>
            <button onClick={()=>updateNestedObjects()}>update nested objects</button>
            {/*reset state */}
            {initial}
            <button onClick={()=>reset()}>Reset</button>
            <button onClick={()=>setInitial(initial+45)}>change initial state</button>
            {/*state batching: React can group multiple state updates into one render. React generally batches these updates when they happen in the same event handler, to avoid unnecessary renders*/}
            <button onClick={()=>updateStateBatching()}>State Batching</button>
            {/*lazy Initialization */}
            {lazyInitialization}
            <button onClick={()=>setLazyInitialization(prev=>prev+1)}>Lazy initialization</button>
            {/*derived State: Derived state means calculating a value from existing state instead of storing another state variable */}
            <p>derived state is {DerivedState}</p>
        </div>
    )
}
export default UseStateExamples;