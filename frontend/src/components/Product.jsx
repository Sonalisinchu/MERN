import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

const Products = () => {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch("https://dummyproducts-api.herokuapp.com/api/v1/products")
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.log(err)
      }
    }
    getProduct()
  }, [])

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <Link to={`/product/${product.id}`}>{product.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Products