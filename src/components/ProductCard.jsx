import React from 'react'
import { Link } from 'react-router-dom'
import './ProductCard.css'

function ProductCard({ id, name, maral, price, image, addToBasket, addToFavorite }) {
  return (
    <div className="card">
      <img src={image} alt={name} />
      <h1>{name}</h1>
      <p>{maral}</p>
      <div>
        <span>{price} сом</span>
        <button onClick={addToBasket}>В корзину</button>
        <button onClick={addToFavorite}>В избранное</button>
      </div>
      <Link to={`/flower/${id}`}>Подробнее</Link>
    </div>
  )
}

export default ProductCard
