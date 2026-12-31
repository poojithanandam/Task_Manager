{/*Axios is a JavaScript library used to send HTTP requests from react to backend server. Axios automatically gives you parsed response data through response.data*/}
{/*post syntax:- axios.post(url,data,config) */}
{/* Axios returns a response object with these properties:-- response.data, response.status HTTP status code, response.statusText HTTP status message, response.headers, response.config, response.request  */}
{/*when request fails:-- error.response, error.request, error.message, error.config, error.code, error.status, error.name */}
{/*when the server responds with an error, you can access, error.response.data, error.response.status, error.response.statusText, error.response.headers, error.response.config, error.response.request  */}
{/*Axios Configuration:- Axios Configuration means providing settings that control how Axios sends HTTP requests and communicates with the backend.  */}
{/*axios.get(url,config)
    axios.post(url,data,config) 
    axios.put(url,data,config) 
    axios.patch(url,data,config)
    axios.delete(url,config)  */}
import axios from 'axios';
import {useState,useEffect} from 'react';
import api from './api/api.js';
function AxiosExamples(){
    const[users,setusers]=useState([]);
    const[userById, setUsersById]=useState(null);
    const[error1,setError1]=useState(null);
    const[name1,setName1]=useState("");
    const[email,setEmail]=useState("");
    const[error2,setError2]=useState(null);
    const[response1,setResponse1]=useState(null);
    const[name2,setName2]=useState("");
    const[email2,setEmail2]=useState("");
    const[response3,setResponse3]=useState(null);
    const[error3,setError3]=useState(null);
    const[updateStatus, setUpdateStatus]=useState("");
    const[updateStatustext, setUpdateStatusText]=useState("");
    const[updateConfig,setUpdateConfig]=useState("");
    const[updateRequest,setUpdateRequest]=useState("");
    const[updateHeaders,setUpdateHeaders]=useState("");
    const[errorStatus,setErrorStatus]=useState("");
    const[errorStatusText,setErrorStatusText]=useState("");
    const[errorHeaders, setErrorHeaders]=useState("");
    const[deleteId,setDeleteId]=useState(1);
    const[response4,setResponse4]=useState(null);//"" is wrong, because we are storing objects not strings
    const[error4,setError4]=useState(null);
    const[patchEmail,setPatchEmail]=useState("");
    const[patchResponse,setPatchResponse]=useState(null);
    const[patchError,setPatchError]=useState(null);
    const[axiosConfigResponse, setAxiosConfigResponse]=useState([]);
    const[getAxiosConfigUsers, setGetAxiosConfigUsers]=useState([]);
    useEffect(()=>{
        async function fetchUsers(){
            const response= await axios.get("https://jsonplaceholder.typicode.com/users");
            const data=await response.data;
            setusers(data);
        }
        fetchUsers();
    },[]);
    useEffect(()=>{
        async function fetchUsersById(){
            try{
                const response=await axios.get("https://jsonplaceholder.typicode.com/users/1");
                const data=await response.data;
                setUsersById(data);
            }
            catch(error){
                setError1(error.message);
            }
        }
        fetchUsersById();
    },[]);
    // useEffect(()=>{
    //     async function addUser(e){
    //         e.preventDefault();
    //         try{
    //             const response=await axios.post("https://jsonplaceholder.typicode.com/posts",{name:name1,email:email},{headers:{"Content-type":"application/json"}});
    //             setResponse1(response.data);
    //         }
    //         catch(error){
    //             setError2(error.message);
    //         }
    //     }
    //     addUser();
    // },[]);don't write post method inside useEffect, useEffect executes when component mounts., onSubmit(e) calls the function immediately during rendering. onSubmit={addUser} passes the function to react. react calls it when the form is submitted and automatically passes the event object.
    async function addUser(e){
        e.preventDefault();
        try{
            const response=await axios.post("https://jsonplaceholder.typicode.com/users",{name1:name1,email:email},{headers:{"Content-type":"application/json"}});
            setResponse1(response.data);
        }
        catch(error){
            setError2(error.message);
        }
    }
    async function updateUser(e){
        e.preventDefault();
        try{
            const response=await axios.put("https://jsonplaceholder.typicode.com/users/1",{name2:name2,email2:email2},{headers:{"Content-type":"application/json"}});
            setResponse3(response.data);
            setUpdateStatus(response.status);
            setUpdateStatusText(response.statusText);
            setUpdateHeaders(response.headers);
            setUpdateConfig(response.config);
            setUpdateRequest(response.request);
        }
        catch(error){
            setError3(error);
            setErrorStatus(error.response?.status);//?. Optional chaining operator. It allows you to access an object's property without causing an error if the object is null or undefined. 
            setErrorStatusText(error.response?.statusText);
            setErrorHeaders(error.response?.headers);
        }
        finally{
            console.log("request completed");
        }
    }
    async function deleteUser(e){
        e.preventDefault();
        try{
            const response=await axios.delete(`https://jsonplaceholder.typicode.com/users/${deleteId}`);
            setResponse4(response.data);
        }
        catch(error){
            setError4(error.message);
        }
    }
    async function patchUser(e){
        e.preventDefault();
        try{
            const response=await axios.patch("https://jsonplaceholder.typicode.com/users/1",{patchEmaill:patchEmail},{headers:{"Content-type":"application/json"}});
            setPatchResponse(response.data);
        }
        catch(error){
            setPatchError(error.message)
        }
    }
{/*axios configuration */}
//baseURL, headers, params, timeout, responseType, withCredentials
{/*params sends query parameters to the backend through URL, http://jsonplaceholder.typicode.com/users?id=1   ? starts the query parameters. & separates parameters ?id=1&name=john */}
{/*timeout defines the maximum time axios waits for a request before rejecting it. if a request takes longer than the configured timeout, axios rejects the request*/}
{/*It tells axios what format you expect the response data to have. json, text, blob */}
{/*withCredentials controls whether browser requests include credentials such as cookies in cross-origin requests  ,withCredentials:true  */}
async function AxiosConfiguration(){
    const response=await axios.get("/users",{baseURL: "https://jsonplaceholder.typicode.com",headers:{"Content-type":"application/json"},params:{id:1},timeout:5000,responseType:"json"});// /users is URL, baseURL axios configuration, final URL:- http://jsonplaceholder.typicode.com/users
    setAxiosConfigResponse(response.data);
}
{/*axios.create() we are repeatedly writing urls, common headers, timeout settings.. duplicate settings.
    axios.create() creates a new axios instance with its own default configuration.  */}
async function getUsersconfig(){
    const response=await api.get("/users");
    setGetAxiosConfigUsers(response.data);
}
    return(
        <div>
            {users.map((item,index)=><p key={index}>{item.name}-{item.email}</p>)}
            <p>Users By Id</p>
            {userById && (<div> {userById.name} - {userById.email} </div>)}
            {error1 && <p>{error1}</p>}
            <form onSubmit={addUser}>
                <input type="text" placeholder="enter user name" value={name1} onChange={(e)=>setName1(e.target.value)}/>
                <input type="text" placeholder="enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <button type="submit">submit</button>
            </form>
            <p>added user:-</p>
            {response1 && (<div>{response1.name1} - {response1.email}</div>)}
            {error2 && <p>{error2}</p> }
            <p>Updated User:-</p>
            <form onSubmit={updateUser}>
                <input type="text" placeholder="update name" value={name2} onChange={(e)=>setName2(e.target.value)} />
                <input type="text" placeholder="update email" value={email2} onChange={(e)=>{setEmail2(e.target.value)}}/>
                <button type="submit">Submit</button>
            </form>
            <p>Updated user:-</p>
            {response3 && (<div> {response3.name2} - {response3.email2} </div>)}
            <p>update status is {JSON.stringify(updateStatus)}</p>
            <p>update Status text is {JSON.stringify(updateStatustext)}</p>
            <p>update headers are {JSON.stringify(updateHeaders)}</p>
            <p>update config is {JSON.stringify(updateConfig)}</p>
            <p>update request is {JSON.stringify(updateRequest)}</p>
            {error3 && (<div> <p>Update Error properties are:-</p>
            <p>Error name:- {error3.name}</p>
            <p>Error message:- {error3.message}</p>
            <p>Error Code:- {error3.code}</p>
            <p>Error Status:-{error3.status}</p>
            <p>Error status is {JSON.stringify(errorStatus)}</p>
            <p>Error status text is {JSON.stringify(errorStatusText)}</p>
            <p>Error headers is {JSON.stringify(errorHeaders)}</p> </div>) }
            <p>delete user:-</p>
            <form onSubmit={deleteUser}>
                <input type="text" placeholder="enter Id to delete" value={deleteId} onChange={(e)=>{setDeleteId(e.target.value)}} />
                <button type="submit">Submit</button>
            </form>
            {response4 && (<p>user deleted successfully!!</p>)}
            {error4 && <p>{error4}</p> }
            {/*patch user */}
            <p>Patch user</p>
            <form onSubmit={patchUser}>
                <input type="text" placeholder="enter email" value={patchEmail} onChange={(e)=>setPatchEmail(e.target.value)}/>
                <button type="submit">Patch User</button>
            </form>
            <p>patch user response:-</p>
            {patchResponse && (<div> <p>{patchResponse.name}- {patchResponse.patchEmaill} </p> </div>)}
            {patchError && <p>{patchError}</p> }

            <p>Axios configuration Response:--</p>
            <button onClick={AxiosConfiguration}>Axios Config Object</button>
            {axiosConfigResponse.map((item)=><p>{item.id}-{item.name}</p>)}
            {/*axios configuration get method */}
            <button onClick={getUsersconfig}>Axios configuration get call</button>
            {getAxiosConfigUsers.map((item)=><p>{item.id}-{item.name}</p>)}
        </div>
    )
}
export default AxiosExamples;