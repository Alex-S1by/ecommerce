import React from 'react'
import "./Aside.css"
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Aside = () => {
  const productList = useSelector((state) => state.productList);
  const products = productList.product || [];

  const allcategory = [];
  (Array.isArray(products) ? products : []).forEach((item) => {
    if (item && item.category && !allcategory.includes(item.category)) {
      allcategory.push(item.category);
    }
  });

  return (
    <ul id="subtopnav">
      <Link to="/products" style={{ textDecoration: "none" }}>
        <li>ALL PRODUCTS</li>
      </Link>
      {allcategory.map((item) => {
        return (
          <Link key={item} to={`/products/${item}`} style={{ textDecoration: "none" }}>
            <li>{item.toUpperCase()}</li>
          </Link>
        );
      })}
    </ul>
  );
};

export default Aside