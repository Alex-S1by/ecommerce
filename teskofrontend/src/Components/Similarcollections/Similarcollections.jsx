import React from 'react'
import "./Similarcollections.css"
import {Row,Col} from "react-bootstrap"
import Card from '../Card/Card'


const Similarcollections = ({ product = {}, products = [] }) => {
  const safeProducts = Array.isArray(products) ? products : [];

  return (
    <>
      <Row className="rowdata">
        {safeProducts.map((item) => {
          if (product && product.category && product.category === item.category && product._id !== item._id) {
            return (
              <Col
                key={item._id}
                sm={12}
                md={6}
                lg={4}
                xl={3}
                xxl={2}
                className="d-flex justify-content-center p-0"
              >
                <Card prods={item} />
              </Col>
            );
          } else {
            return null;
          }
        })}
      </Row>
    </>
  );
};

export default Similarcollections