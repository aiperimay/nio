import React from 'react'
import { Link } from 'react-router-dom'
import './ProductCard.css'

function ProductCard({id, name, maral, price, image, type, care}) {
  return (
    <div>
      <Link to={`/flower/${id}`}>
       <div className="card">
            <img src={image} alt="" />
            <h1>{name}</h1>
            <p>{maral}</p>
            <div>
              <span>{price} сом</span>
            <button>В корзину</button>
            </div>
            <Link>Подробнее</Link>

        </div>
      </Link>



    </div>
  )
}

export default ProductCard