import React from "react";
import Nav from "../../components/Nav";
import heroImage from "../../assets/rev_home3_01.png"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from "swiper/modules";
import sliderImage01 from "../../assets/h3_cat-4.jpg";
import sliderImage02 from "../../assets/h3_cat-5.jpg";
import sliderImage03 from "../../assets/h3_cat-7.jpg";
import slideImage06 from "../../assets/product_18_1-600x600.jpg";
import slideImage07 from "../../assets/product_3_1-600x600.jpg";
import slideImage08 from "../../assets/product_5_1-600x600.jpg";
import slideImage09 from "../../assets/product_5_2-600x600.jpg";
import slideImage10 from "../../assets/product_19_1-600x600.jpg";
import avtar01 from "../../assets/avatar-1.jpg";
import avtar02 from "../../assets/avatar-2.jpg";
import avtar03 from "../../assets/avatar-4.jpg";
import avtar04 from "../../assets/avatar-6.jpg";





function Index() {
    return (
        <>
            <div className="flex flex-col gap-[20px] relative min-h-[90vh] bg-[#ffded1]" id="home">
                <Nav />

                <div className="w-full px-[12%] mt-[80px] flex gap-[20px] flex-col lg:flex-row">
                    <div className="flex flex-col lg:w-[50%] w-full items-start gap-4 justify-center">
                        <small className="text-4xl font-dancing">Premium Handcrafted</small>
                        <h2 className="text-7xl 2xl:text-8xl font-medium text-red-600 font-kalnia">Ice Cream <br />Novelties</h2>
                        <p className="text-lg ">Indulge in our artisanal ice creams made with the finest ingredients. Each scoop is a journey of flavor crafted to perfection just for you.</p>
                        <button className="btn header-btn">Shop Now <i className="ri-arrow-right-line"></i></button>
                    </div>
                    <div className="lg:w-[50%] w-full flex items-center justify-center z-[10] relative lg:absolute right-0 bottom-0">
                        <img src={heroImage} alt="header-image" className="w-[100%] max-w-[600px] sm:max-w-[400px]" />
                    </div>
                </div>
            </div>

            {/*Category Section */}
            <section id="category">
                <h3 className="section-heading">Shop by Category</h3>

                <Swiper
                    className="w-full mt-[80px]"
                    slidesPerView={5}
                    spaceBetween={10}
                    autoplay={{
                        delay: 2500
                    }}
                    modules={[Autoplay]}
                    loop={true}
                    breakpoints={{
                        0: {
                            slidesPerView: 1.5,
                        },
                        768: {
                            slidesPerView: 2.5,
                        },
                        1024: {
                            slidesPerView: 4.5,
                        }
                    }}
                >
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage01} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Classic Ice Cream Cups</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage02} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Ice Cream Bars & Sticks</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage03} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Gourmet Scoops</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage02} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Gourmet Scoops</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage03} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Gourmet Scoops</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage01} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Gourmet Scoops</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="w-[180px] card group relative flex flex-col items-center">
                            <img src={sliderImage03} alt="slider-image" className="w-full rounded-full mb-4 transition-all duration-300" />


                            <span className="text-lg font-semibold transition-all duration-300 group-hover:opacity-0">Gourmet Scoops</span>


                            <span className="absolute bottom-4 bg-white px-3 py-1 rounded-md text-sm font-medium text-gray-700 
                        opacity-0 group-hover:opacity-100 transition-all duration-300">2 Products</span>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </section>

            <section>
                <div className=" flex gap-[10px] flex-wrap lg:flex-nowrap">
                    <div className="w-full sm:w-[46%] lg:w-[33%] h-[550px] bg-[url(assets/h3_bn-2.jpg)] bg-cover p-6 flex flex-col items-center pt-15 gap-2 text-white">
                        <small className="text-2xl"> Save 20% off</small>
                        <h3>Summer Specials</h3>
                        <p className="text-center">Refreshing flavors for the season. Made with natural ingredients and no artificial additives.</p>
                        <button className="btn headerbtn"> Shop Now <i className="ri-arrow-right-line"></i></button>
                    </div>
                    <div className="w-full sm:w-[46%] lg:w-[33%] h-[550px] bg-[url(assets/h3_bn-1.jpg)] bg-cover p-6 flex flex-col items-center pt-15 gap-2 text-white">
                        <small className="text-2xl"> New Arrivals</small>
                        <h3>Seasonal Flavors</h3>
                        <p className="text-center">Experience our limited edition seasonal flavors crafted exclusively for summer.</p>
                        <button className="btn headerbtn"> Shop Now <i className="ri-arrow-right-line"></i></button>
                    </div>
                    <div className="w-full lg:w-[33%] h-[550px] flex flex-col gap-10">
                        <div className=" h-[250px] w-full bg-[url(assets/h3_bn-4.jpg)] bg-cover p-6 flex flex-col pt-4 gap-2 text-white">
                            <h3 className="text-3xl">Best Selling</h3>
                            <p className="pt-20">Our signature gelato collection<br /> loved by ice cream enthusiasts.</p>
                        </div>
                        <div className="h-[250px] w-full bg-[url(assets/h3_bn-3.jpg)] bg-cover p-6 flex flex-col pt-4 gap-2 text-white">
                            <h3 className="text-3xl">Low Calorie</h3>
                            <p className="pt-20">Delicious treats with <br /> reduced calories and guilt-free indulgence.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Popular flavor Section */}
            <section id="popular">
                <h3 className="section-heading">Popular Flavor</h3>

                <Swiper
                    className="mt-20 w-full"
                    slidesPerView={3}
                    spaceBetween={30}
                    autoplay={
                        {
                            delay: 1500
                        }
                    }
                    loop={true}
                    breakpoints={{
                        0: {
                            slidesPerView: 1.5,
                        },
                        768: {
                            slidesPerView: 2.5
                        },
                        1024: {
                            slidesPerView: 3.5
                        }
                    }}
                    modules={[Autoplay]}


                >
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage06} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Chocolate Fudge Brownie</h2>
                                <span>$7.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage07} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Boom Battle Ice Cream</h2>
                                <span>$5.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage08} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Peekaboo Delight</h2>
                                <span>$17.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage10} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Chocolate Dream</h2>
                                <span>$9.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage06} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Beckon Berry Blast</h2>
                                <span>$7.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="relative flex flex-col gap-[10px] card">
                            <div className="w-full">
                                <img src={slideImage06} alt="slide-image" className="w-full" />

                                <div className="absolute top-5 flex flex-col right-5 gap-2 icons-card hidden">
                                    <i className="ri-heart-line icon-card"></i>
                                    <i className="ri-shuffle-line icon-card"></i>
                                    <i className="ri-eye-line icon-card"></i>
                                </div>
                            </div>
                            <div className="flex flex-col items-center gap-2">
                                <div className="">
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-fill"></i>
                                    <i className="ri-star-line"></i>
                                </div>

                                <h2 className="text-lg font-bold text-rose-400 text-center">Vanilla Bean Supreme</h2>
                                <span>$7.50</span>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>

            </section>

            {/* shopping section */}

            <section id="shop">
                <h3 className="section-heading">Eat Ice Cream , Be Happy!</h3>
                {/* Grid wrapper */}
                <div className="mt-30 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                    {/* Grid-card */}
                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage06} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Chocolate Fudge Browing</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage07} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Booms Battles Ice Cream</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage08} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Peekaboo Ice Cream</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage09} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Chocolate Fudge Browing</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage10} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Beckon Ice Cream</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage06} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Chocolate Fudge Browing</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage06} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Chocolate Fudge Browing</h2>
                            <span>$7.5</span>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-2 relative card">
                        {/* grid-images */}
                        <div className="w-full  ">
                            <img src={slideImage06} alt="slider-image" />

                            <div className=" absolute top-5 flex flex-col gap-2 right-5 hidden icons-card">
                                <i className="ri-heart-line icon-card"></i>
                                <i className="ri-shuffle-line icon-card"></i>
                                <i className="ri-eye-line icon-card"></i>
                            </div>
                        </div>
                        {/* grid-card-content */}
                        <div className=" flex flex-col gap-2 items-center">
                            <div className="">
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-fill"></i>
                                <i className="ri-star-line"></i>
                            </div>
                            <h2 className="text-lg font-bold text-rose-400 text-center"> Chocolate Fudge Browing</h2>
                            <span>$7.5</span>
                        </div>
                    </div>
                </div>



            </section>

            <section>
                <div className="flex justify-between flex-wrap gap-5">
                    <div className=" flex items-center gap-4">
                        <h3 className="text-6xl font-bold text-rose-500">1.5</h3>
                        <p className="text-gray-400">Million Liters <br /> <span className="text-2xl text-black font-semibold">Produced Over</span></p>
                    </div>
                    <div className=" flex items-center gap-4">
                        <h3 className="text-6xl font-bold text-rose-500">29</h3>
                        <p className="text-gray-400">Million <br /> <span className="text-2xl text-black font-semibold">Scoops Sold </span></p>
                    </div>
                    <div className="flex items-center gap-4">
                        <h3 className="text-6xl font-bold text-rose-500">20</h3>
                        <p className="text-gray-400"> Years of <br /> <span className="text-2xl text-black font-semibold"> Our Experience</span></p>
                    </div>
                </div>
            </section>

            <section className="bg-orange-100" id="testimonials">


                <h3 className="section-heading">Happt Clients say</h3>


                <Swiper
                    className="w-full mt-[100px] mb-[100px]"
                    slidesPerView={3}
                    spaceBetween={20}
                    autoplay={
                        {
                            delay: 1500
                        }
                    }
                    loop={true}
                    breakpoints={{
                        0: {
                            slidesPerView: 1.5
                        },
                        768: {
                            slidesPerView: 2.5
                        },
                        1024: {
                            slidesPerView: 3
                        }
                    }}
                    modules={[Autoplay]}
                >

                    <SwiperSlide>
                        <div className="w-full card group p-8 bg-white">
                            <div className="flex items-start gap-3">
                                <img src={avtar01} alt="avtar" className="w-[50px] rounded-full mb-4" />
                                <div className="flex flex-col">
                                    <div className="">
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-line"></i>
                                    </div>
                                    <span className="text-sm">Sandra Farmar</span>
                                </div>
                            </div>

                            <p>"The salted caramel swirl is absolutely divine! I've never tasted anything like it. The perfect balance of sweet and salty."</p>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="w-full card group p-8 bg-white">
                            <div className="flex items-start gap-3">
                                <img src={avtar02} alt="avtar" className="w-[50px] rounded-full mb-4" />
                                <div className="flex flex-col">
                                    <div className="">
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-line"></i>
                                    </div>
                                    <span className="text-sm"> Samantha</span>
                                </div>
                            </div>

                            <p>"I'm obsessed with their vegan options. As a dairy-free customer, I finally found ice cream that doesn't compromise on taste!"</p>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="w-full card group p-8 bg-white">
                            <div className="flex items-start gap-3">
                                <img src={avtar03} alt="avtar" className="w-[50px] rounded-full mb-4" />
                                <div className="flex flex-col">
                                    <div className="">
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-line"></i>
                                    </div>
                                    <span className="text-sm"> kajol singh</span>
                                </div>
                            </div>

                            <p>"Their seasonal flavors are always a surprise. The pumpkin spice in fall and strawberry basil in summer are my favorites!"</p>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <div className="w-full card group p-8 bg-white">
                            <div className="flex items-start gap-3">
                                <img src={avtar04} alt="avtar" className="w-[50px] rounded-full mb-4" />
                                <div className="flex flex-col">
                                    <div className="">
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-fill"></i>
                                        <i className="ri-star-line"></i>
                                    </div>
                                    <span className="text-sm"> santhan</span>
                                </div>
                            </div>

                            <p>"The kids love their colorful ice cream bars. It's a healthy treat that they actually enjoy eating. Win-win!"</p>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </section>

            <section className="bg-black text-white flex flex-col gap-5">
                <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full gap-5 pb-9">
                    <div className="flex flex-col gap-2">
                        <span className=" text-2xl text-red-600 font-bold cursor-pointer">Ice Parlor</span>
                        <div className="flex flex-col mt-4">
                            <span>Follow Us</span>
                            <p className="text-gray-500 hover:text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                            <div className=" flex gap-4 mt-4">
                                <i className="ri-facebook-line text-gray-500 hover:text-white cursor-pointer text-2xl"></i>
                                <i className="ri-twitter-line text-gray-500 hover:text-white cursor-pointer text-2xl"></i>
                                <i className="ri-youtube-line text-gray-500 hover:text-white cursor-pointer text-2xl"></i>
                                <i className="ri-instagram-line text-gray-500 hover:text-white cursor-pointer text-2xl"></i>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl mb-5">Quick Links</h2>
                        <p className="text-gray-500 hover:text-white cursor-pointer">About Us</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Our Flavors</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Nutrition Info</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Blog & Recipes</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Online Shop</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Seasonal Menu</p>
                        <p className="text-gray-500 hover:text-white cursor-pointer">Special Offers</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl">Find a Store</h2>
                        <p className="text-gray-500 hover:text-white"> 1st Line , Rajendra Nagar  </p>
                        <p className="text-gray-500 hover:text-white"> 522006 Guntur , AP , India</p>
                        <h2 className="text-2xl">Contact Us</h2>
                        <p className="text-gray-500 hover:text-white">+91 1234567895</p>
                        <p className="text-gray-500 hover:text-white">support@iceparlor.com</p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-2xl">Store Hours</h2>
                        <p className="text-gray-500 hover:text-white">Monday - Sunday</p>
                        <p className="text-gray-500 hover:text-white">9:00 AM - 11:30 PM</p>
                        <h2 className="text-2xl mt-5">Delivery Hours</h2>
                        <p className="text-gray-500 hover:text-white">Monday - Sunday</p>
                        <p className="text-gray-500 hover:text-white">10:00 AM - 10:00 PM</p>
                    </div>
                </div>

                <p className="text-center pt-8 border-t-1 border-gray-500">@2025 IceParlor. All Rights Reserved</p>
            </section>

        </>

    )

}

export default Index