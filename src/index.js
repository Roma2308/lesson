import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { myRouter } from './router';
import {RouterProvider} from "react-router-dom"
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <RouterProvider router={myRouter}>
    {/* <App/> */}
  </RouterProvider>
  </React.StrictMode>
);


