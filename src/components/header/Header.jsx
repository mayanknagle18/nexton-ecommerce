import React, { useState } from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar'; 
import Offcanvas from 'react-bootstrap/Offcanvas';
import userIcon from "../../assets/images/icons/ne_user_icon.svg";
import cartIcon from "../../assets/images/icons/ne_cart_icon.svg";
import desktopLogo from "../../assets/images/thumbnails/ne_logo.svg";
import mobileLogo from "../../assets/images/thumbnails/ne_mob_logo.svg";
import searchIcon from "../../assets/images/icons/ne_search_icon.svg";
import productImage from "../../assets/images/thumbnails/ne_product_gallery_img1.jpg";
import resizeIcon from "../../assets/images/icons/ne_resize_icon.svg";
import { useNavigate } from 'react-router';

const Header = () => {
    const [cartSidebar, setCartSidebar] = useState(false);
    const navigateLogin = useNavigate();
    const showSidebar = () => {
        setCartSidebar(true);
    };
    const hideSidebar = () => {
        setCartSidebar(false);
    };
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
                            <button className="ne_user_btn" onClick={() => navigateLogin("/login")}>
                                <img src={userIcon} alt="user icon" className="ne_user_icon"/>
                            </button>
                            <div className="ne_header_cart">
                                <button className="ne_cart_btn" onClick={showSidebar}>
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
            {/* cart sidebar */}
            <Offcanvas show={cartSidebar} onHide={hideSidebar} placement="end" className="ne_sidebar">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Order Summary</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <div className="ne_check_sidebar_wrap">
                        <div className="ne_checkout_order_wrap">
                            <div className="ne_checkout_order_img">
                                <img src={productImage} alt="product image"/>
                            </div>
                            <div className="ne_checkout_order_cont">
                                <h5>Black Automatic Watch</h5>
                                <h6>
                                    <img src={resizeIcon} alt="resize icon"/>
                                    One size
                                </h6>
                                <div className="ne_checkout_quant_price">
                                    <div className="ne_product_count_btn_wrap">
                                        <button type="button" className="ne_product_count_btn ne_product_count_btn_disable">-</button>
                                        <span className="ne_product_count_value">1</span>
                                        <button type="button" className="ne_product_count_btn">+</button>
                                    </div>
                                    <div className="ne_checkout_price_wrap">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="ne_checkout_order_wrap">
                            <div className="ne_checkout_order_img">
                                <img src={productImage} alt="product image"/>
                            </div>
                            <div className="ne_checkout_order_cont">
                                <h5>Black Automatic Watch</h5>
                                <h6>
                                    <img src={resizeIcon} alt="resize icon"/>
                                    One size
                                </h6>
                                <div className="ne_checkout_quant_price">
                                    <div className="ne_product_count_btn_wrap">
                                        <button type="button" className="ne_product_count_btn ne_product_count_btn_disable">-</button>
                                        <span className="ne_product_count_value">1</span>
                                        <button type="button" className="ne_product_count_btn">+</button>
                                    </div>
                                    <div className="ne_checkout_price_wrap">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="ne_checkout_confirm_order">
                        <div className="ne_check_conf_wrap">
                            <h5>Subtotal</h5>
                            <h5>$169.99</h5>
                        </div>
                        <div className="ne_check_conf_wrap">
                            <h5>Shipping estimate</h5>
                            <h5>$5.00</h5>
                        </div>
                        <div className="ne_check_conf_wrap">
                            <h5>Tax estimate</h5>
                            <h5>$24.90</h5>
                        </div>
                        <div className="ne_check_order_wrap">
                            <h5>Order total</h5>
                            <h5>$199.89</h5>
                        </div>
                        <div className="ne_check_btn_wrap">
                            <button type="button" className="ne_button">Confirm order</button>
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </header>
    )
}

export default Header;