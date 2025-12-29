import React, { useState, useEffect } from 'react';
import './styles.css';
import Button from '../Button';
import QuantityButton from '../QuantityButton';
import ImageCard from '../Image';
import { useData } from '../../hooks/useData';

const Card = (props) => {
  const { image, name, description, price } = props;
  const { products, setProducts } = useData();

  const [typeButton, setTypeButton] = useState('add-button');
  const [hasBorder, setHasBorder] = useState(false);

  const quantityArray = products
    .filter(product => product.name === name)
    .map(product => product.quantity);

  const quantity = quantityArray[0] || 0;

  useEffect(() => {
    console.log('Products atualizados:', products);
  }, [products]);

  const onClickAddButton = () => {
    setTypeButton('quantity-button');
    setHasBorder(true);

    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.name === name
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const onClickIncrement = () => {
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.name === name
          ? { ...product, quantity: product.quantity + 1 }
          : product
      )
    );
  };

  const onClickDecrement = () => {
    if (quantity > 1) {
      setProducts(prevProducts =>
        prevProducts.map(product =>
          product.name === name
            ? { ...product, quantity: product.quantity - 1 }
            : product
        )
      );
    } else {
      setTypeButton('add-button');
      setHasBorder(false);

      setProducts(prevProducts =>
        prevProducts.map(product =>
          product.name === name
            ? { ...product, quantity: 0 }
            : product
        )
      );
    }
  };

  return (
    <div className="Product-container">
      <div className="Product-image-wrapper">
        <ImageCard src={image} alt={name} hasBorder={hasBorder} />

        {typeButton === 'add-button' ? (
          <Button onclick={onClickAddButton} text="Add to Cart" />
        ) : (
          <QuantityButton
            quantity={quantityArray}
            onClickIncrement={onClickIncrement}
            onClickDecrement={onClickDecrement}
          />
        )}
      </div>

      <div className="Text-content">
        <span className="subtitles">{name}</span>
        <span className="description">{description}</span>
        <span className="price">{price}</span>
      </div>
    </div>
  );
};

export default Card;
