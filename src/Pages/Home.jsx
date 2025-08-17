import React from 'react'
import Banner from '../components/Banner'
import Newarrivals from '../components/Newarrivals'
import { ContextApi } from '../components/ContextApi'
import BestSeller from '../components/BestSeller'
import Ad from '../components/Ad'
import SpecialOffer from '../components/SpecialOffer'


const Home = () => {
  return (
    <>
      <Banner />
      <Newarrivals />
      <ContextApi />
      <BestSeller />
      <Ad />
      <SpecialOffer/>
    </>
  )
}

export default Home
