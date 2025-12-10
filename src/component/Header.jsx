import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

function Header() {
  return (
    <div className='header-menu'>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/catalog">Catalog</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/team">Team</Link>
      <Link to="/news">News</Link>
      <Link to="/contact">Contact</Link>
    </div>
  )
}

export default Header