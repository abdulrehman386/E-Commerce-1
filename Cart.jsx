import React from 'react'

const Cart = ({ cart, removeFromCart }) => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        My Cart ({cart.length} items)
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-xl">Cart </p>
      ) : (
        cart.map((item, index) => (
          <div key={index}
            className="flex gap-4 p-4 border mb-3 rounded shadow">
            <img
              src={item.image}
              alt={item.name}
              className="h-24 w-24 object-cover"
            />
            <div className="flex flex-col justify-between">
              <h2 className="text-xl font-semibold">{item.name}</h2>
              <p className="text-gray-600">Price: {item.price}</p>
              <button
                onClick={() => removeFromCart(index)}
                className="bg-red-500 text-white px-4 py-1 rounded mt-2 w-24">
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default Cart