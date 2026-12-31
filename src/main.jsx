//StrictMode is a development tool that helps identify potential problems in React application, deprecated APIs, unexpected side effects, incorrect usage of React features.
//createRoot is a React DOM function that creates a React root inside an HTML Element
import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>
)