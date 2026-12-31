{/*React Router is a library used to navigate between different pages or views in a React application without reloading the entire browser page. */}
{/*Routing means deciding which component should be displayed based on the current url */}
{/*Normally when you navigate to another page using traditional HTML link, the browser requests a new document from the server. */}
{/*React Router manages Client side navigation */}
{/*npm install react-router */}
{/*BrowserRouter:- BrowserRouter provides routing functionality to your React application using the browser's History API. BrowserRouter provides the routing context to the components inside it. BrowserRouter as the main container that enables routing.*/}
{/*Routes is a container that looks at the current url and selects the best matching route */}
{/*Route defines URL pattern and the React component that should appear when that pattern matches. */}
{/*Link=where do you want to go? 
    Route=what should be displayed when you reach there. Link allows users to navigate from one URL to another without reloading the entire browser page.*/}
{/*Query parameters are additional values included in a URL after a question mark. Route parameters:- /employees/01 . Query parameters:- /employees?department=IT. 
    useSearchParams() is a React Router Hook that lets you read and update URL query parameters. searchParams and setSearchParams are two values returned by the useSearchParams() hook.*/}
    {/*Navigate is a React router component that automatically redirects the user from one route to another route when the component is rendered. Navigate redirects the user to another url without requiring them to click a button or link. <Navigate to="/home"> when react renders this component, it navigates to /home. if a user is already loggedin, we automatically redirect them to home page. */}

    {/*Navigate is a component, useNavigate is a hook. navigate: redirects when rendered, useNavigate:- navigates when called */}
{/*redirect() is a utility function provided by React Router that tells the router to redirect the user from one URL to another. redirect() is used to return a redirect response from a route loader or action */}
import {BrowserRouter, Routes, Route, Link, NavLink, useNavigate,useParams, Outlet, useSearchParams, Navigate, redirect, useLocation, useNavigation} from 'react-router';
import {createBrowserRouter, RouterProvider, useLoaderData,useActionData, Form, useRouteError, isRouteErrorResponse} from 'react-router-dom';
import {useState, Suspense, lazy} from 'react';
import './App.css';
const Suspense2=lazy(()=>import("./UseCallBackExamples"));
function Hello(){
    return(
        <div>
            Hello!!!!
            <Outlet/>
            {/*Outlet is a React Router Component that displays the matching child route inside its parent component. */}
        </div>
    )
}
function GoodMorning(){
    return(
        <div>
            <p>Good Morning!!!</p>
        </div>
    )
}
function GoodAfternoon(){
    const location=useLocation();
    return( 
        <div>
            <p>Good afternoon!</p>
            {location.pathname} {/*returns the path of the url */}
            {location.search} {/*returns the query string from the url, it starts with ? */}
            {location.hash}  {/*returns the hash fragments of the url, it starts with # */}
            {location.key} {/**returns a unique key associated with the current location entry in browser's history */}
        </div>
    )
}
function Navigation(){
    const navigate=useNavigate();
    function handleClick(){
        navigate("/good");
    }
    return(
        <div>
            <button onClick={handleClick}>UseNavigate</button>
        </div>
    )
}
function NavigationForwardBackward(){
    const navigate=useNavigate();
    return(
        <div>
            <button onClick={()=>navigate(-1)}>Navigate Backward</button>
            <button onClick={()=>navigate(1)}>Navigate Forward</button>
        </div>
    )
}
function NavigateForward(){
    return(
        <div>
            <p>Forward Navigation</p>
        </div>
    )
}
function NavigateBackward(){
    return(
        <div>
            Backward Navigation
        </div>
    )
}
function ReplaceNavigation(){
    const navigate=useNavigate();
    function handleClick(){
        navigate("/good",{replace:true})
        {/*replace:true replaces the current entry in browser history with the destination URL instead of adding a new history entry */}
    }
    return(
        <div>
            <button onClick={handleClick}>Replace Navigation</button>
        </div>
    )
}
function EmployeeDetails(){
    const{id}=useParams();
    {/*useParams() is a React Router Hook that reads the dynamic values from current url . URL parameters are strings so convert them if you need a number. multiple dynamic parameters <Route path="/employees/:id/:department element={<employeeDetails/>}/> */}
    const employees=[{id:1,name1:"pooja"},{id:2,name1:"Uday"},{id:3,name1:"Raj"}];
    const employee=employees.find((emp)=>emp.id===Number(id));
    // if(Number(id)!==1){
    //     return redirect("/afternoon");
    // }//wrong
    return(
        <div>
            {employee.id}
            {employee.name1}
        </div>
    )
}
function Employee2Details(){
    const employees2=[{id:1, name1:"rakesh"},{id:2, name1:"suresh"}];
    const[searchParams,setSearchparams]=useSearchParams();
    const name1=searchParams.get("name1");
    const employee=employees2.find((emp)=>emp.name1===name1);
    return(
        <div>
            {employee.id}
            {employee.name1}
            {/*setSearchParams() expects object  */}
            {/*http://localhost:5173/emp/?name1=suresh */}
            <button onClick={()=>setSearchparams({name1:"suresh"})}>Set search params</button>
        </div>
    )
}
{/*Wildcard Routes */}
function NotFound(){
    return(
        <div>
            <p>Not found this route, unamtched route</p>
        </div>
    )
}
{/*protected Routes:- a Protectod route is a route that only authorized or authenticated users should access. */}
function ProtectodRoute({loggedin,children}){
    if(!loggedin){
        return <Navigate to="/login" replace/>
    }
    return children;
}
function Login({setLoggedin}){
    const navigate=useNavigate();
    function handleLogin(){
        setLoggedin(true);
        navigate("/afternoon",{replace:true})
    }
    return(
        <div>
            <button onClick={handleLogin}>Login</button>
        </div>
    )
}
{/*lazy Loading:-Lazy loading means loading a component only when it is needed instead of loading all components immediately.
    React.lazy() allows you to load a component dynamically.*/}
    {/*suspense displays fallback content while the lazy component is loading */}
{/*Loaders and actions
    Loaders:-fetches data before displaying a route. a loader is a function that fetches data before React router renders the route component. action handles data-changing operations when a form is submitted, such as creating, updating or deleting. without loader, we might fetch data inside useEffect(). with loader, react router fetches data before rendering the route component.*/}
{/*createBrowserRouter() is part of the React router Data APIs */}
{/*createBrowserRouter() creates a browser-based router configuration. */}
{/*createBrowserRouter() creates the router. RouterProvider provides the router to the application. */}
const router=createBrowserRouter([{path:"/employees",element:<Employeess/>,loader:employeeLoader,action:employeeAction,errorElement:<EmployeeError/>}])
{/*loader */}
async function employeeLoader(){
    const response =await fetch("https://jsonplaceholder.typicode.com/users");
    const data=await response.json();
    return data;
}
function Employeess(){
    const employees=useLoaderData();//get the data returned by the loader
    const actionData=useActionData();//get response returned by action
    // const navigation=useNavigation();
    return(
        <div>
            {/* {navigation.state==="loading" && <p>loading..</p>} */}
            {employees.map((item,index)=><p key={index}>{item.id} -{item.email}</p>)}
            {/*employee form */}
            <Form method="POST">
                <label>Employee name:</label>
                <input type="text" name="name" required />
                <label>Employee email:</label>
                <input type="text" name="email" required />
                <button type="submit">Add employee</button>
            </Form>
            {/*display newly added employee */}
            {actionData && (<div> <p>{actionData.name} and email is {actionData.email}</p> </div>)}
        </div>
    )
}
{/*action */}
{/*an action is a function provided to a react router route to handle data changing operations */}
async function employeeAction({request}){
    const employeeData=await request.formData();
    const name=employeeData.get("name");
    const email=employeeData.get("email");
    const response=await fetch("https://jsonplaceholder.typicode.com/users",{method:"POST",headers:{"Content-type":"application/json"},body:JSON.stringify({name:name,email:email})});
    const data=await response.json();
    return data;
}
{/* error handling  */}
function EmployeeError(){
    const error=useRouteError();//get the error thrown by the loader, action or component, It reads the error associated with the current route error boundary.
            {/* {error} , wrong. error is generally an object. React cannot directly render an object inside JSX.*/}
    if(isRouteErrorResponse(error)){
        {/*isRouteErrorResponse Checks whether it is a route error response */}
        return(
            <div>
                {error.status}{/*HTTP status code */}
                <p>{error.statusText}</p> {/*status description */}
            </div>
        )
    }
}
{/*Declarative routing:- We define routes using JSX components like BrowserRouter, Routes, Route It is mainly used for navigation between different components based on URLs.
    Data Routing:- We define routes using JavaScript Objects with createBrowserRouter and RouterProvider. along with navigation, it provides features like loaders and fetching data actions for handling form submissions and error elements for handling errores */}
{/*Absolute path always starts with /, It starts from the root URL of your application,It does not depend on the current route */}
{/*relative path does not start with /, It depends on current route */}
{/*static routing:- /employees
    dynamic routing:- /employees/:id 
    splat routing:- matches remaining URL
    optional segment:- URL segment may be absent*/}
{/*splat routing */}
function Files(){
    const{"*":filepath}=useParams();
    {/* "*" original property name, filepath new variable name, useParams() is a reacta router hook that returns an object containing the dynamic parameters from the current URL*/}
    return(
        <div>
            {filepath}
            {/*files/images/const:--   images/const */}
        </div>
    )
}
{/*optional segment:- an optional segment is a part of a URL that may or may not be present.we use ? to make a route segment optional  */}
function Products(){
    const {lang}=useParams();
    return(
        <div>
            <p>lang parameter in optional segment is {lang}</p>
            {/* /en/products:-- en */}
        </div>
    )
}
{/*useLocation() is a react router hook that gives information about the current url */}
{/*useNavigation() is a react router hook that tells us the current navigation. usenavigate() used to navigate to another route, useNavigation() used to track navigation status */}
function ReactRouterExamples(){
    const[loggedin,setLoggedin]=useState(false);
    return(
        <div>
            <BrowserRouter>
            <Routes>
                <Route path="/home" element={<Hello/>}/>
                <Route path="/good" element={<GoodMorning/>}/>
                <Route path="/forward" element={<NavigateForward/>}/>
                <Route path="/backward" element={<NavigateBackward/>}/>
                {/*dynamic routing */}
                <Route path="/employees/:id" element={<EmployeeDetails/>}/>
                <Route path="/emp" element={<Employee2Details/>}/>
                {/*redirect function */}
                <Route path="*" element={<NotFound/>}/>
                {/* *matches unmatched paths */}
                {/*It prevents users from seeing a blank page when they enter an invalid URL */}
                {/*splat routing */}
                <Route path="/files/*" element={<Files/>}/>
                {/*/files/ is the fixed part, * matches everything that comes after /files/  */}
                {/*optional segment */}
                <Route path="/:lang?/products" element={<Products/>}/>
                {/*:lang is a dynamic url parameter, ? makes the lang parameter optional, /products fixed URL segment */}
            </Routes>
            <Link to="/home" className="ReactRouterLink">React Router Link</Link>
            {/*Link is used to change the browser URL without changing the entire page. */}
            {/*Browser URL changes to /home, React Router checks the matching route, the matching component is displayed. */}
            {/*NavLink:- navigates to another URL and automatically identifies whether that link is currently active. */}
            <NavLink to="/good" className="ReactRouterNavLink">React Router NavLink</NavLink>
            {/*useNavigate() is a react router hook that allows us to navigate programmatically. It means navigating through JavaScript function instead of requiring the user to click a Link. scenarios: after successful login, after saving an employee, deleting employee..*/}
            {/*useNavigate */}
            <Navigation/>
            {/*Navigation backward:-navigate(-1); it tells react router to go back by one entry in browser history, navigate(-2) this goes back by two history entries.  */}
            {/*Navigate forward:- navigate(1); it tell react router to move forward by one entry in the browser history. navigate(2) this moves forward by two history entries */}
            {/*Forward and Backward Navigations */}
            <Link to="/backward">Backward</Link>
            <Link to="/forward">Forward</Link> {/*this is absolute path */}
            <NavigationForwardBackward/>
            <ReplaceNavigation/>
            {/*nested routing */}
            <Routes>
                <Route path="/he" element={<Hello/>}>
                <Route index element={<GoodMorning/>}/>
                {/*index route is the default child route displayed when the parent URL matched. */}
                <Route path="forward" element={<NavigateForward/>}/> {/*this is relative path */}
                </Route>
            </Routes>
            {/*Protectod routes */}
            <Routes>
                <Route path="/login" element={<Login setLoggedin={setLoggedin}/>}/>
                <Route path="/afternoon" element={<ProtectodRoute loggedin={loggedin}> <GoodAfternoon/> </ProtectodRoute>}/>
            </Routes>
            {/* <Navigate to="/home"/> */}
            </BrowserRouter>
            {/*replace is an option in navigate() that tells React router to replace the current browser history entry instead of adding a new entry. */}
            {/*lazy loading */}
            <Suspense fallback={<p>loading...</p>}>
            <Suspense2/>
            </Suspense>
            <RouterProvider router={router}/>
        </div>
    )
}
export default ReactRouterExamples;