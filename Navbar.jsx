import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = ({ cartCount}) => {
  return (
    <div className='navbar'className='sticky top-0 z-50 bg-white flex justify-around items-center border-b-4'  >
        <div>
            <img src="/images/myntra.jpg" alt="" className='h-30 w-30' />
        </div>
        <ul className='flex gap-10'>
           <li className='cursor-pointer'>
             <Link to='/home'>Home</Link>
            </li>


            <li className='cursor-pointer'>
             <Link to='/men'>Men</Link>
            </li>

            <li className='cursor-pointer'>
              <Link to='/women'>women</Link>  
                </li>
            <li className='cursor-pointer'>
              <Link to='/Mobile'>Mobile</Link>
              </li>
            <li className='cursor-pointer'>
              <Link to='/Laptop'>Laptop</Link>
            </li>
        </ul>
        <div className="carticon" className='flex '   >
            <img src="/images/logincart.jpg" alt="" className='h-20 w-20' />
            <Link to="/cart">
  <button className='bg-red-600 rounded-full h-5 w-5 items-center text-white cursor-pointer'>
    {cartCount}
  </button>
</Link>
        </div>
    </div>
  )
}

export default Navbar