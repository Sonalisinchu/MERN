import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

const ProductDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        const data = await res.json()
        setProduct(data)
      } catch (err) {
        console.log(err)
      }
    }
    getProduct()
  }, [id])

  if (!product) return <p>Loading...</p>

  return (
    <div>
      <h1>{product.title}</h1>
      <img src={product.image} alt={product.title} width="150" />
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Category: {product.category}</p>
    </div>
  )
}

export default ProductDetails