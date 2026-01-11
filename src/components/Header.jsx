import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import heart from '../images/heart.jpg'
import basket from '../images/basket.jpg'

function Header({ favoriteCount, basketCount, addToFavorite, addToBasket }) {
  return (
    <div className='header-menu'>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/catalog">Catalog</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/team">Team</Link>
      <Link to="/news">News</Link>
      <Link to="/contact">Contact</Link>

      <div className="icons">
        {favoriteCount}
        <button onClick={addToFavorite}>
          <img src={heart} alt="Favorite" />
        </button>

        {basketCount}
        <button onClick={addToBasket}>
          <img src={basket} alt="Basket" />
        </button>
      </div>
    </div>
  )
}

export default Header
