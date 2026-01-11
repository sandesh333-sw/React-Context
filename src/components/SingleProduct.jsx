import React from 'react'

const SingleProduct = ({ prod, cart, setCart }) => {

  const inCart = cart.some((c) => c.id === prod.id)

  return (
    <div className='products'>
      <img src={prod.image} alt={prod.name} />
      <div className='productDesc'>
        <span style={{ fontWeight: 700 }}>{prod.name}</span>
        <span>${Number(prod.price).toFixed(2)}</span>
      </div>

      {inCart ? (
        <button
          className='add'
          onClick={() => setCart(cart.filter((c) => c.id !== prod.id))}
        >
          Remove from cart
        </button>
      ) : (
        <button
          className='add'
          onClick={() => setCart([...cart, prod])}
        >
          Add to cart
        </button>
      )}
    </div>
  )
}

export default SingleProduct
