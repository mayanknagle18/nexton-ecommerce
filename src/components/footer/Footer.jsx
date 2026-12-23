import React from 'react';
import logoImage from "../../assets/images/thumbnails/ne_logo.svg";
import facebookIcon from "../../assets/images/icons/ne_facebook_icon.svg";
import youtubeIcon from "../../assets/images/icons/ne_youtube_icon.svg";
import telegramIcon from "../../assets/images/icons/ne_telegram_icon.svg";
import twitterIcon from "../../assets/images/icons/ne_twitter_icon.svg";
import visaIcon from "../../assets/images/icons/ne_visa_icon.svg";
import paypalIcon from "../../assets/images/icons/ne_paypal_icon.svg";
import stripeIcon from "../../assets/images/icons/ne_stripe_icon.svg";
import verisignIcon from "../../assets/images/icons/ne_verisign_icon.svg";

const Footer = () => {
  return (
    <footer className="ne_footer">
        <div className="ne_footer_top">
            <div className="ne_container">
                <div className="ne_footer_top_wrap">
                    <div className="ne_footer_top_side">
                        <a href={"/"} className="ne_footer_logo">
                            <img src={logoImage} alt="footer logo"/>
                        </a>
                        <div className="ne_footer_social_links">
                            <a href={"/"} className="ne_footer_social_link_wrap">
                                <div className="ne_footer_so_imgwrap">
                                    <img src={facebookIcon} alt="facebook icon" className="ne_footer_so_img"/>
                                </div>
                                <h5>Facebook</h5>
                            </a>
                            <a href={"/"} className="ne_footer_social_link_wrap">
                                <div className="ne_footer_so_imgwrap">
                                    <img src={youtubeIcon} alt="youtube icon" className="ne_footer_so_img"/>
                                </div>
                                <h5>Youtube</h5>
                            </a>
                            <a href={"/"} className="ne_footer_social_link_wrap">
                                <div className="ne_footer_so_imgwrap">
                                    <img src={telegramIcon} alt="telegram icon" className="ne_footer_so_img"/>
                                </div>
                                <h5>Telegram</h5>
                            </a>
                            <a href={"/"} className="ne_footer_social_link_wrap">
                                <div className="ne_footer_so_imgwrap">
                                    <img src={twitterIcon} alt="twitter icon" className="ne_footer_so_img"/>
                                </div>
                                <h5>Twitter</h5>
                            </a>
                        </div>
                    </div>
                    <div className="ne_footer_top_block">
                        <h5>Getting started</h5>
                        <div className="ne_footer_link_wrap">
                            <a href={"/"} className="ne_footer_link">Release Notes</a>
                            <a href={"/"} className="ne_footer_link">Upgrade Guide</a>
                            <a href={"/"} className="ne_footer_link">Browser Support</a>
                            <a href={"/"} className="ne_footer_link">Dark Mode</a>
                        </div>
                    </div>
                    <div className="ne_footer_top_block">
                        <h5>Explore</h5>
                        <div className="ne_footer_link_wrap">
                            <a href={"/"} className="ne_footer_link">Prototyping</a>
                            <a href={"/"} className="ne_footer_link">Design systems</a>
                            <a href={"/"} className="ne_footer_link">Pricing</a>
                            <a href={"/"} className="ne_footer_link">Security</a>
                        </div>
                    </div>
                    <div className="ne_footer_top_block">
                        <h5>Community</h5>
                        <div className="ne_footer_link_wrap">
                            <a href={"/"} className="ne_footer_link">Discussion Forums</a>
                            <a href={"/"} className="ne_footer_link">Code of Conduct</a>
                            <a href={"/"} className="ne_footer_link">Contributing</a>
                            <a href={"/"} className="ne_footer_link">API Reference</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="ne_footer_bottom">
            <div className="ne_container">
                <div className="ne_footer_bottom_wrap">
                    <p>Nexton eCommerce. © 2026</p>
                    <div className="ne_footer_bot_linkwrap">
                        <a href={"/"} className="ne_footer_bot_link">
                            <img src={visaIcon} alt="visa icon" className="ne_footer_bot_img"/>
                        </a>
                        <a href={"/"} className="ne_footer_bot_link">
                            <img src={paypalIcon} alt="paypal icon" className="ne_footer_bot_img"/>
                        </a>
                        <a href={"/"} className="ne_footer_bot_link">
                            <img src={stripeIcon} alt="stripe icon" className="ne_footer_bot_img"/>
                        </a>
                        <a href={"/"} className="ne_footer_bot_link">
                            <img src={verisignIcon} alt="verisign" className="ne_footer_bot_img"/>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </footer>
  )
}

export default Footer