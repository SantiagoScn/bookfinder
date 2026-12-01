// import { useState } from 'react'
import { Routes, Route } from 'react-router'

import Home from './pages/Home'
import BookDetails from './pages/BookDetails'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='book/:id' element={<BookDetails />}/>
    </Routes>
  )
}

export default App