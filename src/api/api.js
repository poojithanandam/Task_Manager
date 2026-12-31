import axios from 'axios';
const api=axios.create({baseURL:"https://jsonplaceholder.typicode.com",timeout:5000,headers:{"Content-type":"application/json"}});
export default api;
//request interceptor
api.interceptors.request.use((config)=>{console.log(config);
    config.params={...config.params,id:1}
    config.timeout=10000;
    return config;
});
{/*request interceptor:-- Executes before sending a request
    Response interceptor:-- Executes after receiving a response from backend.  */}
api.interceptors.response.use((response)=>{console.log(response.data)
    return response;
},(error)=>{return Promise.reject(error)})//this line forwards the error to the next error handler.

{/*axios.create() tells axios what its default configuration should be. Interceptors tell axios what additional operations it should perform automatically for requests and responses. */}
{/*Axios Interceptors are functions that allow us to execute common logic automatically before an HTTP request is sent or after an HTTP request is received. */}
{/*Request Interceptor:-- a Request interceptor executes before axios sends an HTTP request to the backend. It allows us to inspect or modify the request configuration. */}
{/*Response Interceptors:-- a Response Interceptor executes when axios receives a response from the backend. It allows us to process successful responses and handle errors before they reach the calling component. */}