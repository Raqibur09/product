import React from 'react'
import Top from './Top'
import Bottom from './Bottom'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

const RootLayout = () => {
  return (
    <>
      <Top/>
      <Bottom/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default RootLayout
