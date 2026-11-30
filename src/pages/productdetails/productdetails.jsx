import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import './productdetails.css';

export function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not fetch product");
        return res.json();
      })
      .then(setProduct)
      .catch(console.error);
  }, [id]);

  if (!product) return <p>Loading product...</p>;

  return (
    <>
      <Header />
      <main className="product-details">
        <img src={product.thumbnail} alt={product.title} />
        <section>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Rating: {product.rating}</p>
          <p>Category: {product.category}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
