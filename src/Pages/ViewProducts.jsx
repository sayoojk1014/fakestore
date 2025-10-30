import React, { useEffect, useState } from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Button } from 'react-bootstrap';
import { useParams } from 'react-router-dom';

function ViewProduct() {
  const { id } = useParams();
  const [productData, setProductData] = useState({});

  const baseUrl = `https://fakestoreapi.com/products/${id}`;

  const getData = async () => {
    try {
      const response = await fetch(baseUrl);
      const data = await response.json();
      setProductData(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  useEffect(() => {
    getData();
  }, [id]);

  return (
    <Container>
      <Row>
        <Col>
          <img
            src={productData.image}
            height={'300px'}
            style={{ margin: '100px', borderRadius: '10px' }}
            alt={productData.title}
          />
        </Col>
        <Col>
          <h1 style={{ marginTop: '100px', textAlign: 'center' }}>{productData.title}</h1>
          <h5 style={{ textAlign: 'center' }}>
            Category: {productData.category}
            <br />
            Price: ${productData.price}
            <br />
            Description: {productData.description}
          </h5>
          <br />
          <div style={{ textAlign: 'center' }}>
            <Button variant="dark">Buy Now</Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ViewProduct;