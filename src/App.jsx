import React from 'react'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import { Route, Routes, Router } from 'react-router-dom'
import ForgotPasswordPage from './pages/ForgotPasswordPage'
import VerifyCodePage from './pages/VerifyCodePage'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Menu from './pages/Menu'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LoginPage /> } />
      <Route path='/signup' element={<SignupPage /> } />
      <Route path='/forgotpassword' element={<ForgotPasswordPage /> } />
      <Route path='/verifycode' element={<VerifyCodePage /> } />
      <Route path='/dashboard' element={<Dashboard /> } />
      <Route path='/orders' element={<Orders />} />
      <Route path='/menu' element={<Menu />} />
      <Route path='/notifications' element={<Notifications />} />
      <Route path='/settings' element={<Settings />} />
    </Routes>
  )
}

export default App
