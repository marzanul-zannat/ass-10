import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Header from './component/Header/Header.jsx';
import Root from './layouts/Root.jsx';
import Home from './component/Home/Home.jsx';
import Listing from './component/Listing/Listing.jsx';
import Roommat from './component/Roommat/Roommat.jsx';

const router = createBrowserRouter([
  {
    path: "/",
   Component:Root,
   children:[
    {
      path:'true',
        Component:Home
    },
    {
      path:'roommet',
      Component:Roommat
    },
    {
      path:'listing',
      Component:Listing
    },
   ],
  //  path:'footer',
  //  Component:Footer
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} />,
  </StrictMode>,
)
