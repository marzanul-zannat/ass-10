import React from 'react'
import { Link } from 'react-router'
import './Header.css'
const Header = () => {
  return (
    <div className='activ'>
        <Link to='/home'>Home</Link>
        <Link to='/roommat'>Roommat</Link>
        <Link to='/listing'>Listing</Link>
        <Link to='/login'>Login</Link>
        <Link to='signup'>Sign Up</Link>
    </div>
  )
}

export default Header