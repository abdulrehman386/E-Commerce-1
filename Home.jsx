









import React from 'react'
import Men from './Men'
import Women from './Women'
import Mobile from './Mobile'
import Laptop from './Laptop'

const Home = ({addToCart}) => {
  return (
    <div>
      <Men addToCart={addToCart}/>
      <Women addToCart={addToCart}/> 
      <Mobile addToCart={addToCart}/>
      <Laptop addToCart={addToCart}/>  
    </div>
  )
}

export default Home