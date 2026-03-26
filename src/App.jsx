import React from 'react'
import Book from './components/Book'

export default function App() {
  return (
    <div
      className="w-full h-screen flex items-center justify-center"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <Book />
    </div>
  )
}
