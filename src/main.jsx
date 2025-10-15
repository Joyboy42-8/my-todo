import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TaskApp from './App.jsx'
import { ToastContainer } from 'react-toastify'
import { BrowserRouter } from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <TaskApp />
      <ToastContainer theme='dark' closeOnClick={true} position='top-center' />
    </BrowserRouter>
  </StrictMode>
)
