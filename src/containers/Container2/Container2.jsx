// /src/containers/Container2/Container2.jsx (Text Block)
import React from 'react';
import './Container2.scss';

const Container2 = ({ data }) => {
  return (
    <div className="container-2 container-card">
      <h3>{data.title}</h3>
      <h4>{data.heading}</h4>
      {data.paragraphs.map((p, index) => (
        <p key={index}>{p}</p>
      ))}
    </div>
  );
};

export default Container2;