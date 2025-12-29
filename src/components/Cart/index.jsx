import React, { useEffect } from 'react';
import './styles.css';
import { useData } from '../../hooks/useData';
import ProductList from '../ProductList';
import { NoItems } from '../Icons/NoItems';
import { DecrementIcon, IncrementIcon } from '../Icons';

const Cart = () => {
  const { products, setProducts, cart, setCart } = useData();

  useEffect(() => {
    const updatedCart = products.filter(
      product => product.quantity >= 1
    );

    setCart(updatedCart);

    console.group('🛒 DEBUG CARRINHO');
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

  console.log('Cart state:', cart);

  const handleRemove = (productName) => {
    setProducts(products.map(product =>
      product.name === productName
        ? { ...product, quantity: 0 }
        : product
    ));
  };

return (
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
          This is a carbon-neutral delivery
        </p>

        <button className="cart-confirm-btn">
          Confirm Order
        </button>
      </div>
    )}
  </div>
);
};

export default Cart;
