import React from 'react'
import SingleProduct from './SingleProduct';

const Cart = ({cart, setCart}) => {
  return (
    <div>
      <span style={{fontSize: 30}}>
        My Cart
        <br />
      </span>
      <span>Total: Rs 100</span>
      <div className='productContainer'>
       {cart.map((prod) => (
        <SingleProduct
          key={prod.id}
          prod={prod}
          cart={cart}
          setCart={setCart} 
        />
       ))}
      </div>
    </div>
  );
};

export default Cart
