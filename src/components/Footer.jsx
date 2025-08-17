import React from 'react'
import Container from './Container'
import O from "../assets/OR.png"
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className="bg-[#F5F5F3]">
        <Container>
            <div className="flex pt-5 pb-5">
                <div className="w-1/7 pt-5">
                    <h3 className='font-bold pb-3 '>Menu</h3>
                    <ul className='text-[#6D6D6D]'>
                        <li className="py-1" ><a href="#">Home</a></li>
                        <li className="py-1" ><a href="#">Shop</a></li>
                        <li className="py-1" ><a href="#">About</a></li>
                        <li className="py-1" ><a href="#">Contact</a></li>
                        <li className="py-1" ><a href="#">Journal</a></li>
                    </ul>
                    <div className="flex pt-5 gap-x-3">
                        <FaFacebookF />
                        <FaLinkedinIn />
                        <FaInstagram />
                    </div>
                </div>
                <div className="w-1/7 pt-5">
                    <h3 className='font-bold pb-3 ' >SHOP</h3>
                    <ul className='text-[#6D6D6D]'>
                        <li className="py-1" ><a href="#">Category 1</a></li>
                        <li className="py-1" ><a href="#">Category 2</a></li>
                        <li className="py-1" ><a href="#">Category 3</a></li>
                        <li className="py-1" ><a href="#">Category 4</a></li>
                        <li className="py-1" ><a href="#">Category 5</a></li>
                    </ul>
                </div>
                <div className="w-1/7 pt-5">
                    <h3 className='font-bold pb-3 '>HELP</h3>
                    <ul className='text-[#6D6D6D]'>
                        <li className="py-1" ><a href="#">Privacy Policy</a></li>
                        <li className="py-1" ><a href="#">Terms & Conditions</a></li>
                        <li className="py-1" ><a href="#">Special E-shop</a></li>
                        <li className="py-1" ><a href="#">Shipping</a></li>
                        <li className="py-1" ><a href="#">Secure Payments</a></li>
                    </ul>
                </div>
                <div className="w-1/7 pt-5 font-bold text-[#262626]">
                    <p className='py-1'>01303152832</p>
                    <p>mdraqiburrahman09@gmail.com</p>
                </div>
                <div className="w-1/7"></div>
                <div className="w-2/7">
                    <div className="pt-5 relative">
                        <img src={O} alt="" />
                        <p className=' absolute text-[#6D6D6D] left-0 top-[150px]'>2020 Orebi Minimal eCommerce Figma Template by Adveits</p>
                    </div>
                </div>
            </div>
        </Container>
    </div>
  )
}

export default Footer