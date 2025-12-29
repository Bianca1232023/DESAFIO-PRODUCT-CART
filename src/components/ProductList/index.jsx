import React from 'react'
import Card from '../Card'
import './styles.css'
import { useData } from '../../hooks/useData'

const ProductList = () => {
  const { products } = useData();
  return (
    <section className="product-list">
      <div className="products-grid">
        {products.map((item, idx) => (
          <Card
            key={idx}
            image={item.image.desktop}
            name={item.name}
            description={item.category}
            price={`$${item.price.toFixed(2)}`}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductList
