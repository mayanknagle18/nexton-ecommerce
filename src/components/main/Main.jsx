import React from 'react';  
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from '../home/Home';
import Shop from '../shop/Shop';
import ProductGallery from '../product/Product';
import Checkout from '../checkout/Checkout';
import About from '../about/About';
import Login from '../auth/Login';
import Register from '../auth/Register';

const Main = () => {
  return (
    <main className='ne_main'>
      <BrowserRouter>
        <Routes>
          <Route element={<Home/>} path="/"/>
          <Route element={<Shop/>} path="/shop"/>
          <Route element={<ProductGallery/>} path="/product"/>
          <Route element={<Checkout/>} path="/checkout"/>
          <Route element={<About/>} path="/about"/>
          <Route element={<Login/>} path="/login"/>
          <Route element={<Register/>} path="/register"/>
        </Routes>
      </BrowserRouter> 
    </main>
  )
}

export default Main;