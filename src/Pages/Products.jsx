import React, { useContext, useState } from 'react'
import Container from '../components/Container'
import { Link } from 'react-router-dom'
import Post from '../components/Post'
import { FaListOl } from 'react-icons/fa'
import { FiGrid } from 'react-icons/fi'
import { ApiData } from '../components/ContextApi'
import Pagination from '../components/Pagination'



const Products = () => {
  let info = useContext(ApiData)

  let [perPage, setperPage] = useState(6)
  let [currentPage, setcurrentPage] = useState(1)

  let lastPage = perPage * currentPage
  let firstPage = lastPage - perPage
  let allPage = info.slice(firstPage, lastPage)


  let pageNumber = []
  for (let i = 0; i < Math.ceil(info.length / perPage); i++) {
    pageNumber.push(i)
  }


  return (
    <>
      <div className="py-8">
        <Container>
          <div className="">
            <h1 className=' font-bold text-[30px]'>Products</h1>
            <p className='pb-10'><Link to="/">Home</Link> > <Link to="/product">Products</Link></p>
          </div>

          <div className="flex">
            <div className="w-1/4">
              <h3 className=' font-bold text-[30px]'>Shop by Category</h3>
            </div>

            <div className="w-3/4">
              <div className="">
                <div className="flex gap-4">
                  <FaListOl />
                  <FiGrid />
                </div>
              </div>
              <div className="text-end">
                <label className='pr-3 font-bold' htmlFor="">Show:</label>
                <select name="" id="" className='py-1 px-2 border-2 border-[black]'>
                  <option value="">06</option>
                  <option value="">12</option>
                  <option value="">18</option>
                  <option value="">24</option>
                  <option value="">30</option>
                </select>
              </div>
              <Post allPage={allPage} />
              <Pagination pageNumber={pageNumber} />
            </div>
          </div>

        </Container>
      </div>
    </>
  )
}

export default Products
