import React, { useState } from 'react';
import recommendCartIcon from "../../assets/images/icons/ne_recommend_cart_icon.svg";
import recommendItemImg from "../../assets/images/thumbnails/ne_recommend_item_img.jpg";
import starRatingIcon from "../../assets/images/icons/ne_star_yellow_icon.svg";
import leftArrowIcon from "../../assets/images/icons/ne_left_arrow_icon.svg";
import rightArrowIcon from "../../assets/images/icons/ne_right_arrow_icon.svg";
import filterIcon from "../../assets/images/icons/ne_filter_icon.svg";
import { Link } from 'react-router';

const Shop = () => {
    const [shopFilterState, setShopFilterState] = useState(false);
    const shopFilterOpen = () => {
        setShopFilterState(prev => !prev);
    };
    return ( 
        <section className="ne_shop_sec">
            <div className="ne_container">
                <div className="ne_shop_wrap">
                    <div className="ne_shop_mob_filter">
                        <button type="button" className="ne_input ne_mob_filter_btn" onClick={shopFilterOpen}>
                            <img src={filterIcon} alt="filter icon" className="ne_mob_filter_img"/>
                            Filters
                        </button> 
                    </div> 
                    <div className={shopFilterState ? "ne_shop_left ne_shop_mob_left" : "ne_shop_left"}>
                        <div className="ne_shop_category">
                            <h4>Categories</h4>
                            <div className="ne_shop_categ_wrap">
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Men's fashion
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Women's fashion
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Kids & Toys
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Accessories
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Cosmetics
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont">Shoes
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                                <div className="ne_checkbox_wrap">
                                    <label className="ne_checkbox_cont ne_checkbox_cont_bot">Sports
                                        <input type="checkbox"/>
                                        <span className="ne_checkbox_mark"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="ne_shop_price_range">
                            <h4>Price range</h4>
                            <div className="ne_shop_min_max_range">
                                <div className="ne_range_track"></div>
                                <div className="ne_range_selected"></div>
                                <span className="ne_range_thumb ne_range_min"></span>
                                <span className="ne_range_thumb ne_range_max"></span>
                            </div>
                            <div className="ne_shop_min_max_price">
                                <div className="ne_shop_min_price">
                                    <h5>Min price</h5>
                                    <div className="ne_shop_price_wrap">
                                        <input type="text" name="" id="" className="ne_input" placeholder="0"/>
                                        <span>$</span>
                                    </div>
                                </div>
                                <div className="ne_shop_max_price">
                                    <h5>Max price</h5>
                                    <div className="ne_shop_price_wrap">
                                        <input type="text" name="" id="" className="ne_input" placeholder="0"/>
                                        <span>$</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="ne_shop_order">
                            <h4>Sort order</h4>
                            <div className="ne_shop_order_wrap">
                                <div className="ne_radio_wrap">
                                    <label className="ne_radio_cont">Most Popular
                                        <input type="radio" name="radio"/>
                                        <span className="ne_radio_mark"></span>
                                    </label>
                                </div> 
                                <div className="ne_radio_wrap">
                                    <label className="ne_radio_cont">Best Rating
                                        <input type="radio" name="radio"/>
                                        <span className="ne_radio_mark"></span>
                                    </label>
                                </div> 
                                <div className="ne_radio_wrap">
                                    <label className="ne_radio_cont">Newest
                                        <input type="radio" name="radio"/>
                                        <span className="ne_radio_mark"></span>
                                    </label>
                                </div> 
                                <div className="ne_radio_wrap">
                                    <label className="ne_radio_cont">Price Low - Hight
                                        <input type="radio" name="radio"/>
                                        <span className="ne_radio_mark"></span>
                                    </label>
                                </div> 
                                <div className="ne_radio_wrap">
                                    <label className="ne_radio_cont">Price Hight - Low
                                        <input type="radio" name="radio"/>
                                        <span className="ne_radio_mark"></span>
                                    </label>
                                </div> 
                            </div>
                        </div>
                    </div>
                    <div className="ne_shop_right">
                        <div className="ne_shop_cont_wrap">
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                            <div className="ne_recommend_card_block ne_recommend_shop_card">  
                                <div className="ne_recommend_card_top">
                                    <Link onClick={()=> window.location.href="/product"}>
                                        <div className="ne_recommend_card_img">
                                            <img src={recommendItemImg} alt="recommend item img" />
                                        </div>
                                    </Link>
                                    <button type="button" className="ne_recommend_card_cart">
                                        <img src={recommendCartIcon} alt="recommend cart icon" />
                                    </button>
                                </div>
                                <div className="ne_recommend_card_cont">
                                    <div className="ne_recommend_card_left">
                                        <h5>Black Automatic Watch</h5>
                                        <h6>Accessories</h6>
                                        <div className="ne_recommend_card_rating">
                                        <img src={starRatingIcon} alt="recommend rating icon" />
                                        <span className="ne_recommend_card_rate">4.9 (98)</span>
                                        </div>
                                    </div>
                                    <div className="ne_recommend_card_right">
                                        <h5>$169.99</h5>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="ne_pagination">
                            <button type="button" className="ne_pagination_btn">
                                <img src={leftArrowIcon} alt="left arrow icon" className="ne_pagination_img"/>
                            </button>
                            <button type="button" className="ne_pagination_btn ne_pagi_btn_active">
                                <span className="ne_pagination_text">
                                    1
                                </span>
                            </button>
                            <button type="button" className="ne_pagination_btn">
                                <span className="ne_pagination_text">
                                    2
                                </span>
                            </button>
                            <button type="button" className="ne_pagination_btn">
                                <span className="ne_pagination_text">
                                    3
                                </span>
                            </button>
                            <button type="button" className="ne_pagination_btn">
                                <span className="ne_pagination_text">
                                    4
                                </span>
                            </button>
                            <button type="button" className="ne_pagination_btn">
                                <span className="ne_pagination_text">
                                    5
                                </span>
                            </button>
                            <button type="button" className="ne_pagination_btn">
                                <img src={rightArrowIcon} alt="right arrow icon" className="ne_pagination_img"/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section> 
    )
}

export default Shop