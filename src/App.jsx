import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { MovieProvider } from './contexts/MovieContext'
import Admin from './components/Admin.jsx'
import UserHome from './components/UserHome'
import CartPage from './components/CartPage'
import Register from './components/Register.jsx'
import Login from './components/Login.jsx'
import './styles.css'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <MovieProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="admin" element={<Admin />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/signup" element={<Register />} />
            <Route path="/" element={<UserHome />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            

          </Routes>
        </MovieProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

