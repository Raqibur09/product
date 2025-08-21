import React from 'react'
import { Link } from 'react-router-dom'
import Api from "../assets/sg.png"
import { FaCartArrowDown, FaHeart } from 'react-icons/fa'
import { IoGitCompare } from 'react-icons/io5'

const Post = ({allPage, filterSow}) => {
        console.log(filterSow)

        return (
                <>
                <div className="flex flex-wrap justify-between">
                        {filterSow.length > 0 ?  filterSow.map((item)=>(
                <div className="w-[32%]" key={item.id}>
                        <div className="relative group" >

                                <div className="">
                                        <Link>
                                                <img className='' src={item.thumbnail} alt="" />
                                        </Link>
                                        <div className=" absolute left-0 hover:duration-300  py-5 bottom-0 w-full bg-white opacity-0 group-hover:opacity-100">
                                                <ul className='pr-3 '>
                                                        <li className='  gap-3 flex items-center justify-end'><span>Add To Wish List</span><FaHeart /></li>
                                                        <li className='  gap-3 flex items-center justify-end py-2'><span>Compare</span><IoGitCompare /></li>
                                                        <li className='  gap-3 flex items-center justify-end'><span>Add To Cart</span><FaCartArrowDown /></li>
                                                </ul>
                                        </div>
                                </div>
                        </div>
                        <div className=" flex justify-between  pt-3">
                                <div className=" z-[2]">
                                        <h2 className='font-bold pb-3'>{item.title}</h2>
                                        {/* <p className='w-[300px] text-justify'>{item.description}</p> */}
                                </div>
                                <p className=' font-bold w-[24%] text-[20px]'>${item.price}</p>
                        </div>
                </div>
                )) : allPage.map((item)=>(
                <div className="w-[32%]" key={item.id}>
                        <div className="relative group" >

                                <div className="">
                                        <Link>
                                                <img className='' src={item.thumbnail} alt="" />
                                        </Link>
                                        <div className=" absolute left-0 hover:duration-300  py-5 bottom-0 w-full bg-white opacity-0 group-hover:opacity-100">
                                                <ul className='pr-3 '>
                                                        <li className='  gap-3 flex items-center justify-end'><span>Add To Wish List</span><FaHeart /></li>
                                                        <li className='  gap-3 flex items-center justify-end py-2'><span>Compare</span><IoGitCompare /></li>
                                                        <li className='  gap-3 flex items-center justify-end'><span>Add To Cart</span><FaCartArrowDown /></li>
                                                </ul>
                                        </div>
                                </div>
                        </div>
                        <div className=" flex justify-between  pt-3">
                                <div className=" z-[2]">
                                        <h2 className='font-bold pb-3'>{item.title}</h2>
                                        {/* <p className='w-[300px] text-justify'>{item.description}</p> */}
                                </div>
                                <p className=' font-bold w-[24%] text-[20px]'>${item.price}</p>
                        </div>
                </div>
                ))}}
                
                </div>
                </>
        )
}

export default Post
