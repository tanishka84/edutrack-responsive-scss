// /src/containers/Container6/Container6.jsx (Interactive Elements)
import React from 'react';
import './Container6.scss';

const Container6 = ({ data }) => {
  return (
    <div className="container-6 container-card">
      <h3>{data.title}</h3>
      <h4>{data.heading}</h4>
      <div className="sliders-wrapper">
        {data.sliders.map((slider, index) => (
            <div className="progress-bar-container" key={index}>
                <label>{slider.label}</label>
                <div className="progress-bar">
                    <div className="progress-bar-fill" style={{width: `${slider.value}%`}}>
                        {slider.value}%
                    </div>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default Container6;