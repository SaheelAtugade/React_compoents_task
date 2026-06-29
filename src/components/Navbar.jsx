import React from 'react'
import Capsule from './Capsule'
import Button from './Button'

const Navbar = () => {
  return (
    <div className='navbar'>
        <div className="logo">Horizon Courts</div>
        <ul className="links">
            <Capsule content="About Us" />
            <Capsule content="Services" />
            <Capsule content="Coaches" />
            <Capsule content="Events" />
            <Capsule content="Contacts" />
        </ul>
        <Button>Book now</Button>
    </div>
  )
}

export default Navbar