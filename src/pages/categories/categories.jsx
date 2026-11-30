import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "../../components/header";
import { Footer } from "../../components/footer";
import './categories.css'

const PRODUCTS_PER_PAGE = 9;

export function Categories() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => {
        if (!res.ok) throw new Error("Could not fetch categories");
        return res.json();
      })
      .then((data) => {
        setCategories(data);
        if (data.length > 0) setCategory(data[0]);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!category) return;

    const skip = (page - 1) * PRODUCTS_PER_PAGE;

    fetch(
      `https://dummyjson.com/products/category/${encodeURIComponent(category)}?limit=${PRODUCTS_PER_PAGE}&skip=${skip}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Could not fetch products");
        return res.json();
      })
      .then((data) => {
        setProducts(data.products);
        setTotal(data.total);
      })
      .catch(console.error);
  }, [category, page]);

  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);

  function formatCategory(name) {
    return name.replaceAll("-", " ");
  }

  return (
    <>
      <Header />

      <main className="categories-page">
        <aside className="categories-sidebar">
          <h2>Categories</h2>

          <nav aria-label="Product categories">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected" : ""}
                aria-current={category === item ? "true" : undefined}
                onClick={() => {
                  setCategory(item);
                  setPage(1);
                }}
              >
                {formatCategory(item)}
              </button>
            ))}
          </nav>
        </aside>

        <section className="category-products">
          <h1>{category ? formatCategory(category) : "Choose a category"}</h1>

          <div className="cards">
            {products.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="product-link"
                key={product.id}
              >
                <article className="single-card">
                  <img src={product.thumbnail} alt={product.title} />
                  <h2>{product.title}</h2>
                  <p>{product.description}</p>
                  <p>$ {product.price}</p>
                </article>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <nav className="pagination" aria-label="Product pages">
              {Array.from({ length: totalPages }, (_, index) => {
                const pageNumber = index + 1;

                return (
                  <button
                    key={pageNumber}
                    className={page === pageNumber ? "active" : ""}
                    aria-current={page === pageNumber ? "page" : undefined}
                    onClick={() => setPage(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                );
              })}
            </nav>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}