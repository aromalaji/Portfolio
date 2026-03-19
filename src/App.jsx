import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Portfolio from './Portfolio'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
    </Routes>
  )
}