import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/product'
import './Flower.css'

function Flower() {
    const {id} = useParams()
    const product = products.find((f) => f.id === Number(id))

    if (!product) {
        return <h2>Товар не найден</h2>
    }

  return (
    <div className='flower-container'>
        <div className="flower-card">
            <img src={product.image} alt="" />
            <div className="flower-info">
                <h1>{product.name}</h1>
                <p>Описание: {product.description}
                </p>
                <p>Цена: {product.price} сом</p>
                {/* Виды, уход */}
                <button>В корзину</button>
                <Link to="/catalog">Назад в каталог 🔙</Link>
            </div>
        </div>
    </div>
  )
}

export default Flower