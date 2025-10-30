import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
function Header() {
  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">ShopShop</Navbar.Brand>
          <Nav className="me-auto">
            <Link to={'/home'} style={{ marginRight: '50px', textDecoration: 'none', color: 'white' }}> <h3> Home</h3></Link>
            <Link to={'/products'} style={{ marginRight: '50px', textDecoration: 'none', color: 'white' }}> <h3> Products</h3></Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header