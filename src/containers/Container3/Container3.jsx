// /src/containers/Container3/Container3.jsx (Interactive Slider)
import React from 'react';
import Slider from 'react-slick';
import './Container3.scss';

const Container3 = ({ data }) => {
    const settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true
      };

  return (
    <div className="container-3 container-card">
      <h3>{data.title}</h3>
      <Slider {...settings}>
        {data.slides.map((slide, index) => (
            <div key={index} className="slide-content">
                <img src={slide.image} alt={slide.caption} className="slide-image"/>
                <p className="slide-caption">{slide.caption}</p>
            </div>
        ))}
      </Slider>
    </div>
  );
};

export default Container3;