//1. String props
//2. Number props
//3. Boolean props
//4. Multiple props
//5. props destructuring
//6. Array props
//7. object props
//8. function props
//9. props with arrow functions
//10. default props values
//11. spread props
//12. children props
//props is an object
function Student(props){
    return(
        <div>
            <p>Hi, {props.name}</p>
            <p>age is {props.age}</p>
            {/* <p>he is {props.isActive}</p> boolean values true and false are not displayed as visible text when placed directly inside JSX. boolean values are treated as non-rendering children. we have to use ternary operator. */}
            <p>He is {props.isActive? "active" : "Inactive"}</p>
        </div>
    )
}
export default Student; //default export: import without curly braces

//props destructuring
function Destructuring({name,email}){
    return(
        <div>
            {name} <br/>
            {email}
        </div>
    )
}
export {Destructuring};//Named Export: import curly braces

//Array props
function ArrayProps(props){
    return(
        <div>
            {props.skills.map((skill,index)=><p key={index}>{skill}</p>)}
        </div>
    )
}
export {ArrayProps};

//object props
function ObjectProps({props}){
    return(
        <div>
        <p>{props.name}</p>
        <p>{props.age}</p>
    </div>
    )
}
export {ObjectProps};

//function props
function FunctionProps({onGreet}){
    return(
        <button onClick={onGreet}>Greet</button>
    )
}
export {FunctionProps}

//Arrow function props
function ArrowFunctionProps({onGreet}){
    return(
        <div>
            <button onClick={onGreet}>Greet2</button>
        </div>
    )
}
export {ArrowFunctionProps}


//Default props values

function DefaultPropsValues({name="Samantha"}){
    return(
        <div>my name is{name}</div>
    )
}
export {DefaultPropsValues}

//Spread props
function SpreadProps({name,studentClass,marks}){
    return(
        <div>
            <p>name is {name}</p>
            <p>class is {studentClass}</p>
            <p>marks is {marks}</p>
        </div>
    )
}
export {SpreadProps}

//Children props

function ChildrenProps({children}){
    return(
        <div>{children}</div>
    )
}
export {ChildrenProps}