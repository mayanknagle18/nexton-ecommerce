import React from 'react';
import Carousel from 'react-bootstrap/Carousel'; 
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; 
import bannerImage1 from "../../assets/images/background/ne_banner_bg_1.jpg";
import bannerImage2 from "../../assets/images/background/ne_banner_bg_2.jpg";
import bannerImage3 from "../../assets/images/background/ne_banner_bg_3.jpg";
import searchWhiteIcon from "../../assets/images/icons/ne_search_white_icon.svg";
import freeShippingIcon from "../../assets/images/icons/ne_free_shipping_icon.svg";
import easyToReturnIcon from "../../assets/images/icons/ne_easy_to_return_icon.svg";
import worldwideDeliveryIcon from "../../assets/images/icons/ne_worldwide_delivery_icon.svg";
import refundPolicyIcon from "../../assets/images/icons/ne_refund_policy_icon.svg";
import rightGrayArrowIcon from "../../assets/images/icons/ne_right_gray_arrow.svg";
import recommendCartIcon from "../../assets/images/icons/ne_recommend_cart_icon.svg";
import recommendItemImg from "../../assets/images/thumbnails/ne_recommend_item_img.jpg";
import starRatingIcon from "../../assets/images/icons/ne_star_yellow_icon.svg";
import { Link } from 'react-router';

const Home = () => {
  return (
    <>
      {/* banner */}
      <section className="ne_banner"> 
        <Carousel>
          <Carousel.Item> 
            <div className="ne_banner_img">
              <img src={bannerImage1} alt="banner img 1" />
            </div> 
              <Carousel.Caption>
                <div className="ne_container">
                  <h3>Starting from: $49.99</h3>
                  <h1>Exclusive collection for everyone</h1>
                  <button className="ne_button" onClick={() => window.location.href = "/shop"}>Explore now
                    <img src={searchWhiteIcon} alt="search white icon" className="ne_search_white_icon"/>
                  </button>
                </div>
              </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item> 
            <div className="ne_banner_img">
              <img src={bannerImage2} alt="banner img 2" />
            </div>
            <Carousel.Caption>
              <div className="ne_container">
                <h3>Up to 40% Off on New Arrivals</h3>
                <h1>Upgrade your style with latest trends</h1>
                <button className="ne_button" onClick={() => window.location.href = "/shop"}>Explore now
                  <img src={searchWhiteIcon} alt="search white icon" className="ne_search_white_icon"/>
                </button>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item> 
            <div className="ne_banner_img">
              <img src={bannerImage3} alt="banner img 3" />
            </div>
            <Carousel.Caption>
              <div className="ne_container">
                <h3>Special Offers Just for You</h3>
                <h1>
                  Discover something special every day
                </h1>
                <button className="ne_button" onClick={() => window.location.href = "/shop"}>Explore now
                  <img src={searchWhiteIcon} alt="search white icon" className="ne_search_white_icon"/>
                </button>
              </div>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel> 
      </section>
      {/* shipping home detail section */}
      <section className="ne_home_ship_detail">
        <div className="ne_container">
          <div className="ne_home_ship_detail_wrap">
            <div className="ne_home_ship_detail_card">
              <div className="ne_home_ship_detail_img">
                <img src={freeShippingIcon} alt="home ship detail img 1" />
              </div>
              <div className="ne_home_ship_detail_cont">
                <h4>Free shipping</h4>
                <h6>On orders over $50.00</h6>
              </div>
            </div>
            <div className="ne_home_ship_detail_card">
              <div className="ne_home_ship_detail_img">
                <img src={easyToReturnIcon} alt="home ship detail img 2" />
              </div>
              <div className="ne_home_ship_detail_cont">
                <h4>Very easy to return</h4>
                <h6>Just phone number</h6>
              </div>
            </div>
            <div className="ne_home_ship_detail_card">
              <div className="ne_home_ship_detail_img">
                <img src={worldwideDeliveryIcon} alt="home ship detail img 3" />
              </div>
              <div className="ne_home_ship_detail_cont">
                <h4>Worldwide delivery</h4>
                <h6>Fast delivery worldwide</h6>
              </div>
            </div>
            <div className="ne_home_ship_detail_card">
              <div className="ne_home_ship_detail_img">
                <img src={refundPolicyIcon} alt="home ship detail img 4" />
              </div>
              <div className="ne_home_ship_detail_cont">
                <h4>Refunds policy</h4>
                <h6>60 days return for any reason</h6>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* start exploring section */}
      <section className="ne_section ne_home_start_exploring">
        <div className="ne_container">
          <h2>Start exploring. <span className="ne_section_high">Good things are waiting for you</span></h2>
          <div className="ne_swiper_slide ne_home_start_explore_slide">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={3}
              spaceBetween={20}
              loop={true}
              navigation={false}
              pagination={{ clickable: true }}
              autoplay={false} 
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 3,
                },
              }}
            >
              <SwiperSlide>
                <div className="ne_home_explore_card">  
                  <div className="ne_home_explore_left_cont">
                    <h3>For Men's</h3>
                    <h6>Starting at $24</h6>
                  </div>
                  <button type="button" className="ne_home_explore_btn">
                    shop now
                    <img src={rightGrayArrowIcon} alt="right gray arrow icon" className="ne_home_explore_btn_img"/>
                  </button>
                </div>
              </SwiperSlide> 
              <SwiperSlide>
                <div className="ne_home_explore_card">  
                  <div className="ne_home_explore_left_cont">
                    <h3>For Women's</h3>
                    <h6>Starting at $19</h6>
                  </div>
                  <button type="button" className="ne_home_explore_btn">
                    shop now
                    <img src={rightGrayArrowIcon} alt="right gray arrow icon" className="ne_home_explore_btn_img"/>
                  </button>
                </div>
              </SwiperSlide> 
              <SwiperSlide>
                <div className="ne_home_explore_card">  
                  <div className="ne_home_explore_left_cont">
                    <h3>Accessories</h3>
                    <h6>Explore accessories</h6>
                  </div>
                  <button type="button" className="ne_home_explore_btn">
                    shop now
                    <img src={rightGrayArrowIcon} alt="right gray arrow icon" className="ne_home_explore_btn_img"/>
                  </button>
                </div>
              </SwiperSlide> 
              <SwiperSlide>
                <div className="ne_home_explore_card">  
                  <div className="ne_home_explore_left_cont">
                    <h3>For Kids</h3>
                    <h6>Starting at $15</h6>
                  </div>
                  <button type="button" className="ne_home_explore_btn">
                    shop now
                    <img src={rightGrayArrowIcon} alt="right gray arrow icon" className="ne_home_explore_btn_img"/>
                  </button>
                </div>
              </SwiperSlide> 
            </Swiper>
          </div>
        </div>
      </section>
      {/* recommendations home section */}
      <section className="ne_section ne_home_recommendations">
        <div className="ne_container">
          <h2>Recommendations. <span className="ne_section_high">Best matching products for you</span></h2>
          <div className="ne_swiper_slide ne_home_recommendation_slide">
              <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={4}
              spaceBetween={20}
              loop={true}
              navigation={false}
              pagination={{ clickable: true }}
              autoplay={false} 
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 4,
                },
              }}
            >
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
            </Swiper>
          </div>
        </div>
      </section>
      {/* best seller home section */}
      <section className="ne_section ne_home_bestseller">
        <div className="ne_container">
          <h2>Best Sellers. <span className="ne_section_high">Best selling of the month</span></h2>
          <div className="ne_swiper_slide ne_home_bestseller_slide">
              <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={4}
              spaceBetween={20}
              loop={true}
              navigation={false}
              pagination={{ clickable: true }}
              autoplay={false} 
              breakpoints={{
                0: {
                  slidesPerView: 1,
                },
                768: {
                  slidesPerView: 2,
                },
                1200: {
                  slidesPerView: 4,
                },
              }}
            >
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
              <SwiperSlide>
                <div className="ne_recommend_card_block">  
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
              </SwiperSlide>  
            </Swiper>
          </div>
        </div>
      </section>
      {/* new collection section */}
      <section className="ne_home_new_collection">
        <div className="ne_container">
          <div className="ne_new_collection_wrap">
            <div className="ne_new_collection_cont">
              <h4>100% Original Products</h4>
              <h2>The All New Fashion Collection Items</h2>
              <h5>Starting from: $59.99</h5>
              <button type="button" className="ne_button" onClick={() => window.location.href = "/shop"}>Shop now</button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home;