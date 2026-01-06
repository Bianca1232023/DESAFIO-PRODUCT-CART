import React, { useState } from 'react';
import './styles.css';
import { NoItems } from '../Icons/NoItems';
import { OrderItems } from '../Icons';
import { useData } from '../../hooks/useData';
import { useEffect } from 'react';

const Cart = () => {
  const { products, setProducts, cart, setCart } = useData();
  const [showConfirmation, setShowConfirmation] = useState(false);

  useEffect(() => {
    const updatedCart = products.filter(
      product => product.quantity >= 1
    );

    setCart(updatedCart);

    console.group('DEBUG CARRINHO');
    console.log('Products (estado global):', products);
    console.log('Carrinho atualizado:', updatedCart);
    console.log(
      'Total de itens:',
      updatedCart.reduce((acc, p) => acc + p.quantity, 0)
    );
    console.groupEnd();
  }, [products]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleRemove = (productName) => {
    setProducts(products.map(product =>
      product.name === productName
        ? { ...product, quantity: 0 }
        : product
    ));
  };

  const handleConfirmOrder = () => {
    console.log('Pedido confirmado!', {
      items: cart,
      total: totalPrice,
      timestamp: new Date()
    });
    setShowConfirmation(true);
  };

  const handleStartNewOrder = () => {
    setProducts(products.map(product => ({ ...product, quantity: 0 })));
    setShowConfirmation(false);
  };

  return (
    <>
      {/* Modal de Confirmação */}
      {showConfirmation && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="confirmation-icon">
              <OrderItems />
            </div>
            <h2 className="confirmation-title">Order Confirmed</h2>
            <p className="confirmation-text">
              We hope you enjoy your food!
            </p>

            <div className="confirmation-items">
              {cart.map((item) => (
                <div key={item.name} className="confirmation-item">
                  <div className="confirmation-item-left">
                    <img 
                      src={item.image.thumbnail} 
                      alt={item.name}
                      className="confirmation-item-image"
                    />
                    <div className="confirmation-item-info">
                      <p className="confirmation-item-name">{item.name}</p>
                      <p className="confirmation-item-qty">
                        <span className="qty-number">{item.quantity}x</span>
                        <span className="qty-price">@ ${item.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </div>
                  <p className="confirmation-item-total">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="confirmation-total">
              <span>Order Total</span>
              <span className="confirmation-total-price">${totalPrice.toFixed(2)}</span>
            </div>

            <button 
              className="confirmation-btn"
              onClick={handleStartNewOrder}
            >
              Start New Order
            </button>
          </div>
        </div>
      )}

      <div className="cart-container">
        <div className="cart-header">Your Cart ({totalItems})</div>

        <div className="cart-body">
          {cart.length === 0 ? (
            <NoItems />
          ) : (
            <ul className="cart-list">
              {cart.map((item) => (
                <li key={item.name} className="cart-item">
                  <div className="cart-item-content">
                    <div className="cart-item-info">
                      <h4 className="cart-item-name">{item.name}</h4>
                      <div className="cart-item-details">
                        <span className="cart-item-quantity">{item.quantity}x</span>
                        <span className="cart-item-price">
                          @ ${item.price.toFixed(2)}
                        </span>
                        <span className="cart-item-total">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    <button
                      className="cart-item-remove"
                      onClick={() => handleRemove(item.name)}
                      aria-label={`Remover ${item.name}`}
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Order Total</span>
              <span className="cart-total-price">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <p className="cart-delivery-info">
               This is a <strong>carbon-neutral</strong> delivery
            </p>

            <button 
              className="cart-confirm-btn"
              onClick={handleConfirmOrder}
            >
              Confirm Order
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;