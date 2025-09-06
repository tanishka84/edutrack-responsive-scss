// /src/containers/Container1/Container1.jsx (Image Carousel)
import React from 'react';
import Slider from 'react-slick';
import './Container1.scss';

const Container1 = ({ data }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div className="container-1 container-card">
      <h3>{data.title}</h3>
      <Slider {...settings}>
        {data.images.map((image, index) => (
          <div key={index}>
            <img src={image} alt={`Slide ${index + 1}`} className="carousel-image" />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Container1;