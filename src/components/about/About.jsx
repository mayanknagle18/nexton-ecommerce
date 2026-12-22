import React from 'react';
import aboutImage1 from "../../assets/images/thumbnails/ne_about_img1.jpg";
import aboutImage2 from "../../assets/images/thumbnails/ne_about_img2.jpg";
import facebookIcon from "../../assets/images/icons/ne_facebook_icon.svg";
import youtubeIcon from "../../assets/images/icons/ne_youtube_icon.svg";
import telegramIcon from "../../assets/images/icons/ne_telegram_icon.svg";
import twitterIcon from "../../assets/images/icons/ne_twitter_icon.svg";

const About = () => {
  return (
    <div className="ne_about_sec">
        <div className="ne_container">
            <div className="ne_about_cont">
                <h2>About us</h2>
                <p>At Nexton, we believe a watch is more than just a way to keep track of time - it's a reflection of your personality, style, and individuality.</p>
            </div>
            <div className="ne_about_wrap">
                <div className="ne_about_imgwrap">
                    <img src={aboutImage1} alt="about image 1"/>
                </div>
                <div className="ne_about_detail">
                    <h3>Our Passion for Watches</h3>
                    <p>Inspired by a passion for timeless fashion and quality craftsmanship, Nexton was created to bring style and functionality together. We believe everyone deserves a watch that makes them feel confident and unique. With a focus on elegant designs, attention to detail, and customer satisfaction, we aim to make every second more special.</p>
                </div>
            </div>
            <div className="ne_about_wrap ne_about_wrap_reverse">
                <div className="ne_about_detail">
                    <h3>Quality You Can Trust</h3>
                    <p>We are committed to providing thoughtfully selected timepieces that combine comfort, style, and everyday practicality. Customer satisfaction is at the heart of everything we do, and we continuously aim to make your experience with Nexton exceptional.</p>
                </div>
                <div className="ne_about_imgwrap">
                    <img src={aboutImage2} alt="about image 2"/>
                </div>
            </div>
            <div className="ne_about_get_in_touch">
                <h3>Get in touch with us</h3>
                <div className="ne_about_get_touch_wrap">
                    <div className="ne_about_get_touch_det">
                        <div className="ne_about_get_touch_detail">
                            <h4>Address</h4>
                            <h6>Nexton, 123 Fashion Avenue, New York, NY 10001, United States</h6>
                        </div>
                        <div className="ne_about_get_touch_detail">
                            <h4>Email</h4>
                            <a href="mailto:contact@nexton.com">contact@nexton.com</a>
                        </div>
                        <div className="ne_about_get_touch_detail">
                            <h4>Phone</h4>
                            <a href="tel:+12125550123">+1 (212) 555-0123</a>
                        </div>
                        <div className="ne_about_get_touch_detail">
                            <h4>Socials</h4>
                            <div className="ne_about_socials">
                                <a href="#">
                                    <img src={facebookIcon} alt="facebook icon"/>
                                </a>
                                <a href="#">
                                    <img src={youtubeIcon} alt="youtube icon"/>
                                </a>
                                <a href="#">
                                    <img src={telegramIcon} alt="telegram icon"/>
                                </a>
                                <a href="#">
                                    <img src={twitterIcon} alt="twitter icon"/>
                                </a>
                            </div>
                        </div>
                    </div>
                    <form action="" className="ne_about_us_form">
                        <div className="ne_label_input_main">
                            <div className="ne_label_input_wrap">
                                <label htmlFor="" className="ne_label">Full name</label>
                                <input type="text" name="" id="" className="ne_input"/>
                            </div>
                        </div>
                        <div className="ne_label_input_main">
                            <div className="ne_label_input_wrap">
                                <label htmlFor="" className="ne_label">Email address</label>
                                <input type="email" name="" id="" className="ne_input"/>
                            </div>
                        </div>
                        <div className="ne_label_input_main">
                            <div className="ne_label_input_wrap">
                                <label htmlFor="" className="ne_label">Message</label>
                                <textarea name="" id="" className="ne_input ne_textarea" rows={4}></textarea>
                            </div>
                        </div>
                        <div className="ne_about_us_btn_wrap">
                            <button type="button" className="ne_button">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default About;