import React from 'react'

export default function Header({ name }) {
  return (
    <header>
      <h1>{name}</h1>
    </header>
  )
}


// A <header> element with the following elements inside:
// An <h1> with the name of the blog
// Passed as a prop called name