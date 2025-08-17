import React from 'react'
import Ban from "../assets/Group 10.png"
import Slider from 'react-slick';
import Container from './Container';
import One from "../assets/one.png"
import Two from "../assets/two.png"
import Three from "../assets/three.png"




function SampleNextArrow(props) {
        const { style, onClick } = props;
        return (
                <div
                        className=' absolute right-0 top-[50%] translate-y-[-50%]'
                        onClick={onClick}
                >Next</div>
        );
}

function SamplePrevArrow(props) {
        const { style, onClick } = props;
        return (
                <div
                        className=' absolute left-0 top-[50%] translate-y-[-50%] z-[2]'
                        onClick={onClick}
                >Prev</div>
        );
}

const settings = {
        dots: true,
        // arrows: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
        appendDots: dots => (
      <div
        style={{
          backgroundColor: "#ddd",
          borderRadius: "10px",
          padding: "10px"
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div
        style={{
          width: "30px",
          color: "blue",
          border: "1px blue solid"
        }}
      >
        {i + 1}
      </div>
    )
};

const Banner = () => {
        return (
                <section className='pt-8'>

                        <Slider {...settings}>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                                <div className="">
                                        <img src={Ban} alt="" />
                                </div>
                        </Slider>

                <div className="pt-7">
                        <Container>
                                <div className="flex justify-between">
                                        <div className="w-[49%]">
                                                <img className='h-full w-full' src={One} alt="" />
                                        </div>
                                        <div className="w-[49%]">
                                                <img className='' src={Two} alt="" />
                                                <img className=' pt-8' src={Three} alt="" />
                                        </div>
                                </div>
                        </Container>
                </div>
                </section>

        )
}

export default Banner
