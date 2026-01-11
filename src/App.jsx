import './App.css'
import Header from './components/Header.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home.jsx'
import Cart from './components/Cart.jsx'
import { useState } from 'react'

function App() {

  const [cart, setCart] = useState([]);
  return (
    <BrowserRouter>
      <Header />
      <div className='App'>
        <Routes>
          <Route path='/' element={<Home  cart={cart} setCart={setCart}/>} />
          <Route path='/cart' element={<Cart  cart={cart} setCart={setCart}/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
