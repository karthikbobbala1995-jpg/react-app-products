import React from 'react'

const Header = () => {

  const headerStyle = {
    backgroundColor: '#1e293b',
    color: 'white',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }

  const logoStyle = {
    fontSize: '22px',
    fontWeight: 'bold',
    margin: 0
  }

  return (
    <header style={headerStyle}>
      <h3 style={logoStyle}>Products</h3>
    </header>
  )
}

export default Header