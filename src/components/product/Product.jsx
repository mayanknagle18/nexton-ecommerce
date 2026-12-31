import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { Thumbs } from "swiper/modules";
import neProductGalleryImg1 from "../../assets/images/thumbnails/ne_product_gallery_img1.jpg";
import neProductGalleryImg2 from "../../assets/images/thumbnails/ne_product_gallery_img2.jpg";
import neProductGalleryImg3 from "../../assets/images/thumbnails/ne_product_gallery_img3.jpg";
import neProductGalleryImg4 from "../../assets/images/thumbnails/ne_product_gallery_img4.jpg";
import starGrayIcon from "../../assets/images/icons/ne_star_gray_icon.svg";
import recommendCartIcon from "../../assets/images/icons/ne_recommend_cart_icon.svg";
import whiteCartIcon from "../../assets/images/icons/ne_white_cart_icon.svg";
import yellowStarRatingIcon from "../../assets/images/icons/ne_yellow_star_rating_icon.svg"; 
import recommendItemImg from "../../assets/images/thumbnails/ne_recommend_item_img.jpg";
import starRatingIcon from "../../assets/images/icons/ne_star_yellow_icon.svg";
import { Link } from "react-router";

const defaultImages = [neProductGalleryImg1, neProductGalleryImg2, neProductGalleryImg3, neProductGalleryImg4];

const ProductGallery = ({ images = defaultImages }) => {
    const [thumbs, setThumbs] = useState(null);
    return (
        <>  
            {/* product section */}
            <section className="ne_product_sec">
                <div className="ne_container">
                    <div className="ne_product_main">
                        <div className="ne_product_left">
                            <div className="ne_product_gallery_wrap">
                                <Swiper
                                className="ne_product_thumbs"
                                onSwiper={setThumbs}
                                direction="vertical"
                                slidesPerView={4}
                                spaceBetween={16}
                                watchSlidesProgress
                                modules={[Thumbs]}
                                style={{ height: 670 }}
                                >
                                    {images.map((src, i) => (
                                        <SwiperSlide key={i}>
                                            <img src={src} alt={`Thumbnail ${i + 1}`} />
                                        </SwiperSlide>
                                    ))}
                                </Swiper>
                                <div className="ne_product_main_img">
                                    <span className="ne_product_badge">
                                        <img src={starGrayIcon} alt="star gray icon" className="ne_prod_star_icon"/>
                                        New in
                                    </span>
                                    <button className="ne_product_bag_btn" type="button" aria-label="Add to bag">
                                        <img src={recommendCartIcon} alt="recommend cart icon" className="ne_recommend_cart_icon"/>
                                    </button>
                                    <Swiper
                                    modules={[Thumbs]}
                                    thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
                                    spaceBetween={10}
                                    >
                                        {images.map((src, i) => (
                                            <SwiperSlide key={i}>
                                                <img src={src} alt={`Product ${i + 1}`} />
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                </div>
                            </div>
                            <div className="ne_product_galley_cont_wrap">
                                <div className="ne_product_galley_cont">
                                    <h2>Black Automatic Watch</h2>
                                    <h5>The St. Louis Meramec Canoe Company was founded by Alfred Wickett in 1922. Wickett had previously worked for the Old Town Canoe Co from 1900 to 1914. Manufacturing of the classic wooden canoes in Valley Park, Missouri ceased in 1978.</h5>
                                </div>
                                <div className="ne_product_galley_cont">
                                    <h3>Fabric + Care</h3>
                                    <h5>Material: Soft wool blend</h5>
                                    <h5>Color: Various</h5>
                                </div>
                                <div className="ne_product_galley_cont">
                                    <h3>Sale performance</h3>
                                    <h5>Sales: 0</h5>
                                    <h5>Review Count: -</h5>
                                    <h5>Review Average: -</h5>
                                </div>
                                <div className="ne_product_galley_cont">
                                    <h3>Keywords</h3>
                                    <div className="ne_product_galley_badge_wrap">
                                        <span className="ne_key_badge ne_key_badge_white">
                                            <img src={starGrayIcon} alt="star gray icon" className="ne_prod_star_icon"/>
                                            men's fashion
                                        </span>
                                        <span className="ne_key_badge ne_key_badge_white">
                                            <img src={starGrayIcon} alt="star gray icon" className="ne_prod_star_icon"/>
                                            winter hat
                                        </span>
                                        <span className="ne_key_badge ne_key_badge_white">
                                            <img src={starGrayIcon} alt="star gray icon" className="ne_prod_star_icon"/>
                                            colorful accessory
                                        </span>
                                        <span className="ne_key_badge ne_key_badge_white">
                                            <img src={starGrayIcon} alt="star gray icon" className="ne_prod_star_icon"/>
                                            warm headwear
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="ne_product_right">
                            <div className="ne_product_card">
                                <div className="ne_product_card_top">
                                    <div className="ne_product_card_ratings">
                                        <div className="ne_product_card_rate">
                                            <img src={yellowStarRatingIcon} alt="yellow star icon" />
                                        </div>
                                        <span className="ne_product_card_rate_text">4.9</span>
                                        <span className="ne_product_card_dot">·</span>
                                        <span className="ne_product_card_review">142 reviews</span>
                                    </div>
                                    <div className="ne_product_card_price">
                                        <h3>$169.99</h3>
                                        <h6>$199.99</h6>
                                    </div>
                                </div>
                                <div className="ne_product_card_center">
                                    <h5>Size: S</h5>
                                    <div className="ne_product_size_wrap">
                                        <button type="button" className="ne_product_size_btn ne_product_size_btn_active">S</button>
                                        <button type="button" className="ne_product_size_btn">M</button>
                                        <button type="button" className="ne_product_size_btn">L</button>
                                        <button type="button" className="ne_product_size_btn">XL</button>
                                        <button type="button" className="ne_product_size_btn ne_product_size_btn_disable">2XL</button>
                                    </div>
                                    <div className="ne_product_count_btn_cart">
                                        <div className="ne_product_count_btn_wrap">
                                            <button type="button" className="ne_product_count_btn ne_product_count_btn_disable">-</button>
                                            <span className="ne_product_count_value">1</span>
                                            <button type="button" className="ne_product_count_btn">+</button>
                                        </div>
                                        <button type="button" className="ne_button ne_product_btn_cart">
                                            <img src={whiteCartIcon} alt="white cart icon" />
                                            Add to cart
                                        </button>
                                    </div>
                                </div>
                                <div className="ne_product_card_bottom">
                                    <div className="ne_product_card_prod_wrap">
                                        <h5>$169.99 x 1</h5>
                                        <h5>$169.99</h5>
                                    </div>
                                    <div className="ne_product_card_tax_est">
                                        <h5>Tax estimate</h5>
                                        <h5>$0</h5>
                                    </div>
                                    <div className="ne_product_card_total">
                                        <h5>Total</h5>
                                        <h5>$169.99</h5>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 
            {/* recommendation section */}
            <section className="ne_section ne_product_recommendations">
                <div className="ne_container">
                    <h2>Recommended products</h2>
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
        </>
    );
};

export default ProductGallery;