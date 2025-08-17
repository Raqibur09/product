import React from 'react'
import Container from './Container'
import Logo from "../assets/logo.png"

const Top = () => {
  return (
    <div className="py-4">
        <Container>
                <div className="flex">
                        <div className="">
                                <img src={Logo} alt="" />
                        </div>
                        <div className="mx-auto">
                                <ul className='flex gap-5 font-bold'>
                                        <li><a href="#">Home</a></li>
                                        <li><a href="#">Shop</a></li>
                                        <li><a href="#">About</a></li>
                                        <li><a href="#">Contacts</a></li>
                                        <li><a href="#">Blog</a></li>
                                        <li><a href="#">Journal</a></li>
                                </ul>
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default Top
