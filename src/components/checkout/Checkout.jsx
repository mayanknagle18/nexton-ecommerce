import React from 'react';
import contactInfoImage from "../../assets/images/icons/en_contact_info_icon.svg";
import shippingAddressImage from "../../assets/images/icons/en_shipping_add_icon.svg";
import paymentImage from "../../assets/images/icons/ne_payment_icon.svg";
import productImage from "../../assets/images/thumbnails/ne_product_gallery_img1.jpg";
import resizeIcon from "../../assets/images/icons/ne_resize_icon.svg";

const Checkout = () => {
  return (
    <section className="ne_checkout_sec">
        <div className="ne_container">
            <h2>Checkout</h2>
            <div className="ne_checkout_step">
                <h5>Homepage</h5>
                <h5>/</h5>
                <h5>Checkout</h5>
            </div>
            <div className="ne_checkout_main">
              <div className="ne_checkout_form_wrap">
                <form action="">
                  <div className="ne_checkout_checkwrap">
                    <div className="ne_checkout_checkhead">
                      <img src={contactInfoImage} alt="contact info image"/>
                      <h5>CONTACT INFO</h5>
                    </div>
                    <div className="ne_checkout_checkbody">
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Your phone number</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Email address</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ne_checkout_checkwrap">
                    <div className="ne_checkout_checkhead">
                      <img src={shippingAddressImage} alt="shipping address image"/>
                      <h5>SHIPPING ADDRESS</h5>
                    </div>
                    <div className="ne_checkout_checkbody">
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">First name</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Last name</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Address line 1</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Apt, Suite</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Address line 2</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div> 
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">City</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Country</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">State/Province</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Postal code</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ne_checkout_checkwrap">
                    <div className="ne_checkout_checkhead">
                      <img src={paymentImage} alt="payment image"/>
                      <h5>PAYMENT</h5>
                    </div>
                    <div className="ne_checkout_checkbody">
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Card number</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div> 
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Name on the card</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div> 
                      </div>
                      <div className="ne_label_input_main">
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">Expiration date</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div> 
                        <div className="ne_label_input_wrap">
                          <label htmlFor="" className="ne_label">CVC</label>
                          <input type="text" name="" id="" className="ne_input"/>
                        </div> 
                      </div>
                    </div>
                  </div>
                </form>
              </div>
              <div className="ne_checkout_order_summary">
                <h3>Order summary</h3>
                <div className="ne_checkout_order_main">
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
              </div>
            </div>
        </div>
    </section>
  )
}

export default Checkout;