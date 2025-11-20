import React from 'react'
// import { Outlet }from react-router;
import Header from '../component/Header/Header';
import { Outlet } from 'react-router';
// import Footer from '../component/Footer'
const Root = () => {
  return (
    <div>
        <Header></Header>
        <Outlet></Outlet>
  
    </div>
  )
}

export default Root