import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet } from 'react-router-dom'

function Layout() {
  const [favoriteCount, setFavoriteCount] = useState(0)
  const [basketCount, setBasketCount] = useState(0)

  const addToFavorite = () => {
    setFavoriteCount(favoriteCount + 1)
  }

  const addToBasket = () => {
    setBasketCount(basketCount + 1)
  }

  return (
    <div>
      <Header
        favoriteCount={favoriteCount}
        basketCount={basketCount}
        addToFavorite={addToFavorite}
        addToBasket={addToBasket}
      />
      <Outlet context={{ addToFavorite, addToBasket }} />
      <Footer />
    </div>
  )
}

export default Layout
