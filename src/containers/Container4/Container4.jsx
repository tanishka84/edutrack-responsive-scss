// /src/containers/Container4/Container4.jsx
import React from 'react';
import './Container4.scss';

const Container4 = ({ data }) => {
  return (
    <div className="container-4 container-card">
      <h3>{data.title}</h3>
      <h4>{data.heading}</h4>
      <img src={data.image} alt={data.heading} className="static-image"/>
      <p>{data.text}</p>
    </div>
  );
};

export default Container4;