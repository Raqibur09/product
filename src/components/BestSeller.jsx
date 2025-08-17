import React from 'react'
import Container from './Container'
import Po from "../assets/po.png"
import Pt from "../assets/pt.png"
import Pth from "../assets/pth.png"
import Pf from "../assets/pf.png"

const BestSeller = () => {
  return (
    <div className="py-8">
        <Container>
                <div className="flex justify-between">
                        <div className="w-[24%]">
                        <img src={Po} alt="" />
                        </div>
                        <div className="w-[24%]">
                        <img src={Pt} alt="" />
                        </div>
                        <div className="w-[24%]">
                        <img src={Pth} alt="" />
                        </div>
                        <div className="w-[24%]">
                        <img src={Pf} alt="" />
                        </div>
                </div>
        </Container>
    </div>
  )
}

export default BestSeller
