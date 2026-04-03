import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router";
import { FaBars } from "react-icons/fa";

function ColorSchemesExample() {
  return (
    <>
      <Navbar className="Navbar">
        <Container>
          <Navbar.Brand>Mimi's Boutique</Navbar.Brand>
          <Nav className="links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </Nav>
          <FaBars className="Bars"/>
        </Container>
      </Navbar>
    </>
  );
}

export default ColorSchemesExample;
