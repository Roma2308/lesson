import React from 'react'
import { products } from '../data/product'
import ProductCard from '../components/ProductCard'
import './Catalog.css'
import { useOutletContext } from 'react-router-dom'

function Catalog() {
  const { addToBasket, addToFavorite } = useOutletContext()

  return (
    <div className='catalog'>
      <h1>Каталог товаров</h1>
      <div className="container">
        {products.map(product => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            maral={product.description}
            price={product.price}
            image={product.image}
            addToBasket={addToBasket}
            addToFavorite={addToFavorite}
          />
        ))}
      </div>
    </div>
  )
}

export default Catalog
