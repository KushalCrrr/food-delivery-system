import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import LoginPopup from './Components/LoginPopup/LoginPopup'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import PlaceOrder from './Pages/PlaceOrder/PlaceOrder'
import Cart from './Pages/Cart/Cart'

// Import the admin dashboard components (make sure these paths match your folder name: Pages)
import AdminRoute from './Components/AdminRoute' // correct folder, Capitalized folder
import AdminDashboard from './Pages/AdminDashboard'
import AdminFoodManager from './Pages/AdminFoodManager'
import AdminUsers from './Pages/AdminUsers'
import AdminOrders from './Pages/AdminOrders'

const App = () => {
  const [showLogin, setShowLogin] = useState(false)
  
  return (
    <>
      {showLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className='app'>
        <Navbar setShowLogin={setShowLogin}/>
        <Routes>
          {/* User routes */}
          <Route path='/' element={<Home/>}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='/order' element={<PlaceOrder/>}/>
          {/* Admin routes (Protected) */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          >
            <Route path="food" element={<AdminFoodManager />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="orders" element={<AdminOrders />} />
          </Route>
        </Routes>
      </div>
      <Footer/>
    </>
  )
}

export default App