import React from 'react';
import './styles.css';

const ImageCard = ({ src, alt , hasBorder}) => {
  
  return (
    <div className={`image-card ${hasBorder && 'image-card-border'}`}>
      <img src={src} alt={alt} />
    </div>
  );
};

export default ImageCard;
