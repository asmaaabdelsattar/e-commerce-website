import { BrowserRouter, Routes, Route, useParams, Navigate } from 'react-router-dom'

import './App.css'
import {Home} from './pages/home/home'
import {Categories} from './pages/categories/categories'
import {Products} from './pages/products/products'
import {Profile} from './pages/profile/profile'
import { Header } from './components/header'
import { LoginForm } from './pages/login/login'
import { Register } from './pages/register/register'
import { Footer } from './components/footer'
import { ProductDetails } from './pages/productdetails/productdetails'
import { ProductsPage } from './pages/products/productspage'




function App() {
  

  return (
    <>

      <Routes>
        <Route path='/' element={<Navigate to={'/'} replace/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/categories' element={<Categories/>}/>
        <Route path='/productspage' element={<ProductsPage/>}/>
        <Route path='/products/:id' element={<ProductDetails/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/login' element={<LoginForm/>}/>
        <Route path='/register' element={<Register/>}/>

      </Routes>
    </>
  )
}

export default App
