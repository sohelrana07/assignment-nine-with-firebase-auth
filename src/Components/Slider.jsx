import React from "react";
import { Navigation, Autoplay } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import useProducts from "../Hooks/useProducts";

const Slider = () => {
  const { products } = useProducts();

  return (
    <Swiper
      navigation={true}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      modules={[Navigation, Autoplay]}
      className="mySwiper rounded-lg overflow-hidden"
    >
      {products.map((product) => (
        <SwiperSlide key={product.toyId}>
          <div className="relative">
            <img
              src={product?.pictureURL}
              alt=""
              className="w-full h-60 lg:h-96 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-black/35 blur-3xl"></div>
            <div className="absolute top-[50%] translate-y-[-50%] left-1/2 -translate-x-1/2 font-bold text-center">
              <h1 className="text-base-100 text-xl lg:text-3xl">
                {product?.toyName}
              </h1>
              <h3 className="text-orange-600 text-lg md:text-2xl drop-shadow-lg mt-1.5">
                {product?.subCategory}
              </h3>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default Slider;
