import React from 'react'
import {products} from '../data/product'
import ProductCard from '../component/ProductCard'
import './Catalog.css'
function Catalog() {
  return (
    <div className='catalog'>
      <h1>Каталог товаров</h1>
      <div className="container">
        {
          products.map((flower) => (
            <ProductCard 
            key={flower.id}
            id = {flower.id}
            name = {flower.name}
            maral = {flower.description}
            price = {flower.price}
            image= {flower.image}
            />
          ))
        }
      </div>
    </div>
  )
}

export default Catalog