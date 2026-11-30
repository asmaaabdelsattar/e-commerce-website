
import { Link } from "react-router-dom";
import './products.css'
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";




// FetchData();

export function Products(){

    const products_per_page = 9;

    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [sortBy, setSortBy] = useState("title");
    const [order, setOrder] = useState("asc");
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("all");

    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get("search") ?? "";

 
    function FetchData() {
        const skip = (page - 1) * products_per_page;

        const params = new URLSearchParams({
  limit: String(products_per_page),
  skip: String((page - 1) * products_per_page),
  sortBy,
  order,
});

const url = searchTerm
  ? `https://dummyjson.com/products/search?q=${encodeURIComponent(searchTerm)}&${params}`
  : `https://dummyjson.com/products?${params}`;

fetch(url)
            .then((res) => {
            if (!res.ok) throw new Error("Could not fetch products");
            return res.json();
            })
            .then((data) => {
            setProducts(data.products);
            setTotal(data.total);
            })
            .catch((error) => console.error(error));
        }

useEffect(() => {
  setPage(1);
}, [searchTerm]);

useEffect(() => {
  FetchData();
}, [page, sortBy, order, searchTerm]);

    useEffect(()=> {
        //localStorage.setItem("person","nour");
        FetchData();
    },[page, sortBy, order, category]);  //[] dependency list, controls when it does rerender


    useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
        .then((res) => {
        if (!res.ok) throw new Error("Could not fetch categories");
        return res.json();
        })
        .then(setCategories)
        .catch((error) => console.error(error));
    }, []);

    const totalPages = Math.ceil(total / products_per_page);
    const startPage = Math.max(1, Math.min(page - 2, totalPages - 4));
    const endPage = Math.min(totalPages, startPage + 4);

    function handleSortChange(event) {
    const [newSortBy, newOrder] = event.target.value.split("-");
    setSortBy(newSortBy);
    setOrder(newOrder);
    setPage(1);
  }

    return(
        <>
        <div>

                <div className="products-toolbar">
                    <div className="category-control">
                        <label htmlFor="category">Category:</label>
                        <select
                        id="category"
                        value={category}
                        onChange={(event) => {
                            setCategory(event.target.value);
                            setPage(1);
                        }}
                        >
                        <option value="all">All categories</option>
                        {categories.map((item) => (
                            <option key={item} value={item}>
                            {item.replaceAll("-", " ")}
                            </option>
                        ))}
                        </select>
                    </div>

                <div className="sort-control">
                    <label htmlFor="sort-by">Sort by:</label>
                    <select
                    id="sort-by"
                    value={`${sortBy}-${order}`}
                    onChange={handleSortChange}
                    >
                    <option value="title-asc">Name: A to Z</option>
                    <option value="title-desc">Name: Z to A</option>
                    <option value="price-asc">Price: Low to high</option>
                    <option value="price-desc">Price: High to low</option>
                    </select>
                </div>
            </div>
            <div className="cards">
                {products.map(p => (
                    <Link to={`/products/${p.id}`} className="product-link" key={p.id}>
                    <div className="single-card">
                        <img src={p.thumbnail} alt={p.description} />
                        <h2>{p.title}</h2>
                        <p>{p.description}</p>
                        <p>$ {p.price}</p>
                    </div>
                    </Link>
                ))}
            </div>

            <nav className="pagination" aria-label="Product pages">
            <button
                aria-label="First page"
                disabled={page === 1}
                onClick={() => setPage(1)}
            >
                «
            </button>

            <button
                aria-label="Previous page"
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
            >
                ‹
            </button>

            {Array.from({ length: endPage - startPage + 1 }, (_, index) => {
                const pageNumber = startPage + index;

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

            <button
                aria-label="Next page"
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
            >
                ›
            </button>

            <button
                aria-label="Last page"
                disabled={page === totalPages}
                onClick={() => setPage(totalPages)}
            >
                »
            </button>
            </nav>
        </div>
        </>
    )
}