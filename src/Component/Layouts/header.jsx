import React,{use, useState} from "react";
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link } from "react-router-dom";
import Logo from "../../assets/logo/logo.png";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../Style/header.css";

function Header() {
  const [nav ,setnav]=useState(false);

  const changeNav=()=>{
   let scrollValue=document.documentElement.scrollTop;
    scrollValue>100?setnav(true):setnav(false);
  }

  window.addEventListener('scroll',changeNav);
  return (
    <header>
      <Navbar bg="light" expand="lg" data-bs-theme="light" className={`${nav==true ? 'sticky':''}`}>
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img className="logo" src={Logo} alt="" />
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="responsive-navbar-nav" />

          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
              <Nav.Link as={Link} to="/ourmenu">Our Menu</Nav.Link>
              <Nav.Link as={Link} to="/shop">Shop</Nav.Link>
              <Nav.Link as={Link} to="/blog">Blog</Nav.Link>
              <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
              <Nav.Link as={Link} to="/">
                <div className="card">
                  <i className="bi bi-bag fs-5"></i>
                  <em className="roundpoint">2</em>
                </div>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;
