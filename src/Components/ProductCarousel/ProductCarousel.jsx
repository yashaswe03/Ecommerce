
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function ProductCarousel({ images }) {
  const settings = {
    dots: true,
    lazyLoad: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 2
  };

  return (
    <div className="slider-container w-50">
      <Slider {...settings}>
        {images && images.length > 0 && images.map((img, index) => (
          <div
            key={index}
            className="p-2 d-flex justify-content-center align-items-center"
          >
            <img src={img} width="500px" alt={`Product ${index}`} />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default ProductCarousel;
