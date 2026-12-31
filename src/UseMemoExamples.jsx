{/*useMemo() is a performance Optimization */}
{/*useMemo() is a React Hook that lets us cache the result of a calculation between renders. It remebers a calculated value and reuses that value when its dependencies havae not changed. */}
{/*syntax: const memoizedValue=useMemo(()=>{},[]); */}
{/*useMemo() is useful for expensive calculations. */}
{/*why do we pass a function inside useMemo()? because React needs a function that it can call to calculate the value when necessary. That function returns the value that react will cache. also useMemo() does not remember the function for later execution like useCallback() It remembers the value returned by the function. dependency array:- which values the calculations depends on */}
{/*empty dependency:- calculates during initial rendering. reuses the cached result during subsequent renders.  */}
{/*single dependency:- [count]; calculates during initial rendering. recalculates when count changes. reuses the cached value when count remains the same. */}
{/*Multiple dependencies:- [count, price, tax];  If any dependency changes, React calculates the value.  */}
{/*react compares the dependencies using Object.is()  */}
import {useState, useMemo, memo,createContext,useContext} from 'react';
const context1=createContext();
function UseMemoExamples(){
    const[count1,setCount1]=useState(0);
    {/*useMemo with arrays */}
    const employees=[{id:1,name1:"raj",salary:2567},{id:2,name1:"taj",salary:89000}];
    {/*useMemo with Objects */}
    const[employees2,setEmployees2]=useState({name1:"Sheela",age:34});
    const[count2,setCount2]=useState(0);
    const employee=useMemo(()=>{return {name1:"prabhudeva",age:45}},[]);
    {/*useMemo with useContext */}
    const[array1,setArray1]=useState([10,20,30]);
    function IncreaseCount1(){
        setCount1(count1+2000);
    }
    const Count1Memo=useMemo(()=>{return count1*2},[count1]);
    const employeesMemo1=useMemo(()=>{return employees.filter(e=>e.salary>3000)},[employees]);
    const employees2Memo=useMemo(()=>{return employees2.age*2},[employees2.age]);
    const array1Memo=useMemo(()=>{return array1.map(item=>item*2)},[array1]);
    const array1Memoall=useMemo(()=>{return {array1,setArray1,array1Memo}},[array1,array1Memo]);
    return(
        <div>
            <p>{count1}</p>
            <p>Memo value {Count1Memo}</p>
            <button onClick={IncreaseCount1}>Increase count 1</button>
            {/*useMemo with arrays */}
            {employees.map((item,index)=><p key={index}>{item.id}-{item.name1}-{item.salary}</p>)}
            <p>Employees with useMemo</p>
            {employeesMemo1.map((item,index)=><p key={index}>{item.id}-{item.name1}-{item.salary}</p>)}
            {/*useMemo with Objects */}
            {employees2.name1}
            {employees2.age}
            <p>Use memo value is</p>
            {employees2Memo}
            <button onClick={()=>{setEmployees2(prev=>({...prev,age:56}))}}>Increase age</button>
            {/*React uses Object.is() to compare dependencies in useMemo(). Primitive values are compared by their values. Objects and arrays are compared by their references. */}
            {/*React.Memo() is a higher-order component that can skip re-rendering a component when its props have not changed. */}
            {/*React.Memo() is a React API used to prevent a child component from rendering again when its props have not changed. Normally when a parent component re-renders, its child components may also re-render. */}
            {/*React Memo */}
            <p>React Memo exmaple count {count2}</p>
            <button onClick={()=>setCount2(count2+1)}>Increase memo count</button>
            <Child1 employee={employee}/>
            {/*useMemo with useContext */}
            {/* <context1.Provider value={{array1,array1Memo,setArray1}}>//this object is created everytime the parent renders
                <Child3/>
            </context1.Provider> */}
            <context1.Provider value={array1Memoall}>
                <Child3/>
            </context1.Provider>
        </div>
    )
}
export default UseMemoExamples; 
{/*React.Memo() */}
const Child1=memo(function Child2({employee}){
    return(
        <div>
            {employee.name1}
            {employee.age}
        </div>
    )
})
{/*useMemo with useContext */}
function Child3(){
    const{array1,array1Memo,setArray1}=useContext(context1);
    return(
        <div>
            {array1.map((item,index)=><p key={index}>{item}</p>)}
            <button onClick={()=>setArray1(prev=>([...prev,50]))}>Change array1</button>
            {array1Memo.map((item,index)=><p key={index}>{item}</p>)}
        </div>
    )
}