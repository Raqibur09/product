import React, { useContext } from 'react'
import Container from './Container'
import Api from "../assets/sg.png"
import { FaCartArrowDown, FaHeart } from 'react-icons/fa'
import { IoGitCompare } from 'react-icons/io5'
import { ApiData } from './ContextApi'
import Slider from 'react-slick'
import { HiArrowLongLeft, HiArrowLongRight } from 'react-icons/hi2'
import { Link } from 'react-router-dom'



function SampleNextArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                    className=' absolute right-0 top-[50%] translate-[-50%] z-[2]'    
                        onClick={onClick}
                ><HiArrowLongRight className='text-[30px]'/></div>
        );
}

function SamplePrevArrow(props) {
        const {  style, onClick } = props;
        return (
                <div
                        className=' absolute left-0 top-[50%] translate-[-50%] z-[2]'
                        onClick={onClick}
                ><HiArrowLongLeft className='text-[30px]'/></div>
        );
}


const Newarrivals = () => {
        let data = useContext(ApiData)
        console.log(data)


        const settings = {
                // dots: true,
                infinite: true,
                slidesToShow: 4,
                slidesToScroll: 1,
                nextArrow: <SampleNextArrow />,
                prevArrow: <SamplePrevArrow />
        };
        return (
                <div className="py-8">
                        <Container>
                                <div className="">
                                        <h2 className=' font-bold text-[30px]'>New Ariivals</h2>
                                        <Slider {...settings}>

                                                {data.map((item) => (
                                                        <div className="w-[24%]">
                                                                <div className="relative group" key={item.id}>

                                                                        <div className="">
                                                                                <Link to="/products">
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
                                                ))}
                                        </Slider>
                                </div>
                        </Container>
                </div>
        )
}

export default Newarrivals
