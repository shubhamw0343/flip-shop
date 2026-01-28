// src/pages/SearchResults.js
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const SearchResults = () => {
  const [results, setResults] = useState([]);
  const query = new URLSearchParams(useLocation().search).get('query');

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      try {
        const res = await axios.get(`http://localhost:5000/api/products?search=${query}`);
        setResults(res.data);
      } catch (err) {
        console.error('Search error:', err);
      }
    };
    fetchResults();
  }, [query]);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Search results for: <i>{query}</i></h2>
      {results.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div>
          {results.map(product => (
            <div key={product._id} style={{ marginBottom: '10px' }}>
              <h4>{product.name}</h4>
              <p>₹{product.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;
