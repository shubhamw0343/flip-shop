import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import CategoryBar from '../components/CategoryBar';
import Footer from '../components/Footer';
import '../styles/Home.css';
import noimg  from "../assets/noimg.png";


function Home() {
  const [products, setProducts] = useState([]);
  

  useEffect(() => {
    const url = `http://localhost:5000/api/products`;

    axios
      .get(url)
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <CategoryBar />

      

      <div className="home-container">
        <h2 className="home-title">All Products</h2>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-card">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = noimg;
                }}
              />

              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
              <Link to={`/product/${product._id}`}>
                <button>View</button>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;
