import React from 'react'
import products from '../../data/products'

const Laptop = ({ addToCart }) => {

  const laptopProducts = products.filter(
    item => item.category === "laptop"
  )

  return (
    <div className="flex gap-5 px-10 mt-10 w-full justify-around">
      {laptopProducts.map((item) => (
        <div key={item.id}
        className="bg-amber-300 p-4  rounded shadow text-center">
          <img src={item.image} alt={item.name}
           className='h-70 w-100' />
          <h2>{item.name}</h2>
          <p>{item.price}</p>

          <button onClick={() => addToCart(item)}
            className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded w-full">
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  )
}

export default Laptop
