// /src/containers/Container5/Container5.jsx (Two Buttons)
import React from 'react';
import './Container5.scss';

const Container5 = ({ data }) => {
  return (
    <div className="container-5 container-card">
      <h3>{data.title}</h3>
      <div className="button-group">
        {data.buttons.map(button => (
            <button key={button.id} className={`btn ${button.id}`}>
                {button.text}
            </button>
        ))}
      </div>
    </div>
  );
};

export default Container5;