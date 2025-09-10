import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<h1 className='text-3xl font-bold underline'>Home Page</h1>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}
