import React from 'react'
import Container from './Container'
import C from "../assets/c.png"
import Nt from "../assets/nt.png"
import Hp from "../assets/hp.png"
import Sg from "../assets/sg.png"

const SpecialOffer = () => {
  return (
   <div className="py-8">
        <Container>
                        <h1 className=' font-bold text-[30px] pb-3'>SpecialOffer</h1>
                <div className="flex justify-between">
                        <div className="w-[24%]">
                                <img src={C} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Nt} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Hp} alt="" />
                        </div>
                        <div className="w-[24%]">
                                <img src={Sg} alt="" />
                        </div>
                </div>
        </Container>
   </div>
  )
}

export default SpecialOffer
