import React, { useEffect, useRef, useState } from 'react'
import Container from './Container'
import { FaArrowAltCircleDown, FaBars, FaCartPlus, FaUser } from 'react-icons/fa'
import { GrSearch } from 'react-icons/gr'
import One from "../assets/image.png"
import { RxCross2 } from 'react-icons/rx'

const Bottom = () => {
        let [category, setCategory] =useState(false)
        let [accShow, setaccShow] =useState(false)
        let [cartShow, setcartShow] =useState(false)
        let cateRef =useRef()
        let accRef =useRef()
        let cartRef =useRef()

        useEffect(()=>{

                document.addEventListener("click",(e)=>{
                        if(cateRef.current.contains(e.target)){
                                setCategory(!category)
                        }else{
                                setCategory(false)
                        }
                        if(accRef.current.contains(e.target)){
                                setaccShow(!accShow)
                        }else{
                                setaccShow(false)
                        }
                        if(cartRef.current.contains(e.target)){
                                setcartShow(!cartShow)
                        }else{
                                setcartShow(false)
                        }
                })
        },[category, accShow, cartShow])

        return (
                <div className="py-4 bg-[#F5F5F3]">
                        <Container>
                                <div className="flex" >
                                        <div className="w-1/4 flex items-center text-[20px] relative" ref={cateRef}>
                                                <FaBars />
                                                <h2 className='pl-2'>Shop By Category</h2>
                                        </div>
                                        {category &&
                                        <div className=" absolute left-[5%] top-[20%] pl-3 text-[rgba(255,255,255,0.7)]  bg-black w-[300px] z-[2]">
                                                <ul>
                                                        <li className=' hover:text-[#fff] hover:pl-5 py-2 duration-300 ease-in-out'><a href="#">Accesories</a></li>
                                                        <li className=' hover:text-[#fff] hover:pl-5 py-2 duration-300 ease-in-out'><a href="#">Furniture</a></li>
                                                        <li className=' hover:text-[#fff] hover:pl-5 py-2 duration-300 ease-in-out'><a href="#">Electronics</a></li>
                                                        <li className=' hover:text-[#fff] hover:pl-5 py-2 duration-300 ease-in-out'><a href="#">Bag</a></li>
                                                        <li className=' hover:text-[#fff] hover:pl-5 py-2 duration-300 ease-in-out'><a href="#">Home Appliance</a></li>
                                                </ul>
                                        </div>
                                        }

                                        <div className="w-2/4 relative">
                                                <input className='w-full pl-5 font-bold text-[20px] bg-[#fff] py-3' type="search" placeholder='Search....' />
                                                <GrSearch className=' absolute right-5 text-[20px] top-[50%] translate-y-[-50%] z-[2]' />
                                        </div>
                                        <div className="w-1/4 flex justify-end gap-5 items-center text-[20px]">
                                                <div className="flex gap-2 relative" ref={accRef}>
                                                        <FaUser />
                                                        <FaArrowAltCircleDown />
                                                </div>
                                                {accShow &&
                                                <div className=" absolute right-[5%] w-[200px] text-center top-[20%] z-[2] bg-black text-[rgba(255,255,255,0.69)]">
                                                        <ul>
                                                                <li className=' hover:text-black hover:bg-white duration-300'><a href="#">My Account</a></li>
                                                                <li className=' hover:text-black hover:bg-white duration-300'><a href="#">Log Out</a></li>
                                                        </ul>
                                                </div>
                                                }
                                                <div className=" relative z-[2]" ref={cartRef}>
                                                        <FaCartPlus />
                                                </div>
                                                {cartShow &&
                                                <div className=" items-center  absolute right-[6%] z-[2] top-[20%] w-[250px]">
                                                        <div className="flex items-center h-[50%] bg-[#F5F5F3]">
                                                                <div className="">
                                                                <img src={One} alt="" />
                                                        </div>
                                                        <div className="pl-3">
                                                                <p>Black Smart Watch</p>
                                                        </div>
                                                        <div className="">
                                                                <RxCross2 className='pr-2'/>
                                                        </div>
                                                        </div>
                                                        <div className="h-[50%] bg-[#FFFFFF] pt-3">
                                                                <h4>Subtotal: $44.00</h4>
                                                                <button className=' hover:bg-black hover:text-white font-semibold py-2 px-3 mt-3 border-2 border-black mr-3'>View Cart</button>
                                                                <button className=' hover:bg-black hover:text-white font-semibold py-2 px-3 border-2 b'>Checkout</button>
                                                        </div>
                                                </div>
                                                }
                                        </div>
                                </div>
                        </Container>
                </div>
        )
}

export default Bottom
