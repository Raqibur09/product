import React, { useContext, useEffect, useState } from 'react'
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
  let [categoryp, setCategoryp] = useState([])

  let lastPage = perPage * currentPage
  let firstPage = lastPage - perPage
  let allPage = info.slice(firstPage, lastPage)


  let pageNumber = []
  for (let i = 0; i < Math.ceil(info.length / perPage); i++) {
    pageNumber.push(i)
  }

  let Paginate = (index) => {
    setcurrentPage(index + 1)
  }

  let Next = () => {
    if (currentPage < pageNumber.length) {
      setcurrentPage((state) => state + 1)
    }
  }

  let Prev = () => {
    if (currentPage > 1) {
      setcurrentPage((state) => state - 1)
    }
  }

  let perpageChange = (e) => {
    setperPage(e.target.value)
  }



  useEffect(() => {
    setCategoryp([...new Set(info.map((item) => item.category))])
  }, [info])

  let [filterSow, setfilterShow] = useState([])

  let handleCategory = (citem) => {
    let cateFilter = info.filter((item) => item.category == citem)

    setfilterShow(cateFilter)
  }

  return (
    <>
      <div className="py-8">
        <Container>
          <div className="">
            <h1 className=' font-bold text-[30px]'>Products</h1>
            <p className='pb-10'><Link to="/">Home</Link> / <Link to="/product">Products</Link></p>
          </div>

          <div className="flex">
            <div className="w-1/4">
              <h3 className=' font-bold text-[30px]'>Shop by Category</h3>
              <ul>
                {categoryp.map((item) => {
                  return <li onClick={() => handleCategory(item)} key={item} className=' uppercase text-[20px]'>{item}</li>
                })}
              </ul>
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
                <select onChange={perpageChange} name="" id="" className='py-1 px-2 border-2 border-[black]'>
                  {/* <option value={06}>06</option> */}
                  <option value={6}>06</option>
                  <option value={12}>12</option>
                  <option value={18}>18</option>
                  <option value={24}>24</option>
                  <option value={30}>30</option>
                </select>
              </div>
              <Post allPage={allPage} filterSow={filterSow} />
              <Pagination pageNumber={pageNumber}  Paginate={Paginate} Next={Next} Prev={Prev} currentPage={currentPage} />
            </div>
          </div>

        </Container>
      </div>
    </>
  )
}

export default Products
