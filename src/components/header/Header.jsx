import React from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar'; 
import userIcon from "../../assets/images/icons/ne_user_icon.svg";
import cartIcon from "../../assets/images/icons/ne_cart_icon.svg";
import desktopLogo from "../../assets/images/thumbnails/ne_logo.svg";
import mobileLogo from "../../assets/images/thumbnails/ne_mob_logo.svg";
import searchIcon from "../../assets/images/icons/ne_search_icon.svg";

const Header = () => {
  return (
    <header className="ne_header">
        <Navbar expand="lg" className="ne_navbar">
            <Container className="ne_container gap-2">
                <Navbar.Brand href={"/"} className="ne_navbar_brand">
                    <img src={desktopLogo} alt="desktop logo" className="ne_desktop_logo"/>
                    <img src={mobileLogo} alt="mobile logo" className="ne_mobile_logo"/>
                </Navbar.Brand>
                <Nav className="navbarScroll ne_header_nav"> 
                    <Form className="ne_header_search">
                        <div className="ne_search_img">
                            <img src={searchIcon} alt="search icon" className="ne_search_icon"/>
                        </div>
                        <input type="text" className="ne_input ne_search_input" placeholder="Search in products..."/>
                    </Form>
                </Nav>
                <Navbar.Toggle aria-controls="navbarScroll" className="ne_header_toggle"/> 
                <Navbar.Collapse id="navbarScroll" className="ne_navbar_collapse">
                    <div className="ne_header_right">
                        <button className="ne_user_btn">
                            <img src={userIcon} alt="user icon" className="ne_user_icon"/>
                        </button>
                        <div className="ne_header_cart">
                            <button className="ne_cart_btn">
                                <img src={cartIcon} alt="cart icon" className="ne_cart_icon"/>
                            </button>
                            <div className="ne_cart_count">
                                <span>2</span>
                            </div>
                        </div>
                    </div>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </header>
  )
}

export default Header;