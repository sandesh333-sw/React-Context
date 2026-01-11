import React, { useState } from 'react'
import { faker } from '@faker-js/faker'
import SingleProduct from './SingleProduct'
import './styles.css'

faker.seed(100);
const Home = ({cart, setCart}) => {

  const productArray = [...Array(20)].map(() => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    price: faker.commerce.price(),
    image: faker.image.url(),
  }));

  const [products] = useState(productArray)

  console.log(cart);

  return (
    <div className='productContainer'>
      {products.map((prod) => (
        <SingleProduct 
        key={prod.id} 
        prod={prod} 
        cart={cart} 
        setCart={setCart} />
      ))}
    </div>
  )
}

export default Home
