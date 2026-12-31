import Student from './props.jsx';
import {Destructuring} from './props.jsx';
import {ArrayProps} from './props.jsx';
import {ObjectProps} from './props.jsx';
import { FunctionProps } from './props.jsx';
import {ArrowFunctionProps} from './props.jsx';
import {DefaultPropsValues} from './props.jsx';
import {SpreadProps} from './props.jsx';
import {ChildrenProps} from './props.jsx';
import UseStateExamples from './UseState.jsx';
import UseRefExamples from './UseRefExamples.jsx'
import UseEffectExamples from './UseEffectExamples.jsx';
import UseContextExamples from './UseContextExamples.jsx';
import UseReducerExamples from './UseReducerExamples.jsx';
import UseMemoExamples from './UseMemoExamples.jsx';
import UseCallBackExamples from './UseCallBackExamples.jsx';
import ReactRouterExamples from './ReactRouterExamples.jsx';
import CustomHooksExamples from './CustomHooksExamples.jsx';
import AxiosExamples from './AxiosExamples.jsx';
function App(){
  function Hello(){
    alert("Hello");
  }
  const StudentObject={
    name:"Priya",
    studentClass:5,
    marks:90
  };
  return(
    <div>
      <pre>{`HI,          Poojitha`}</pre>
      <Student name="raju" age={23} isActive={true}/>
      <Destructuring name="gajini" email="gajini@gmail.com"/>
      <ArrayProps skills={["java","spring"]}/>
      <ObjectProps props={{name:"King",age:23}}/>
      <FunctionProps onGreet={Hello}/>
      <ArrowFunctionProps onGreet={()=>alert("Hello")}/>
      <DefaultPropsValues/>
      <SpreadProps {...StudentObject}/>
      <ChildrenProps>
        <p>this is children prop 1</p>
        <p>this is children prop 2</p>
      </ChildrenProps>
      <UseStateExamples/>
      <UseRefExamples/>
      {/*React components names must start with a capital letter */}
      <UseEffectExamples/>
      <UseContextExamples/>
      <UseReducerExamples/>
      <UseMemoExamples/>
      <UseCallBackExamples/>
      <ReactRouterExamples/>
      <CustomHooksExamples/>
      <AxiosExamples/>
    </div>
  )
}
export default App;