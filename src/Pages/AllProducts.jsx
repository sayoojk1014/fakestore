import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function DisplayProduct() {
  const baseUrl = 'https://fakestoreapi.com/products';
  const [products, setProducts] = useState([]);

  const getData = async () => {
    try {
      const response = await fetch(baseUrl);
      const productData = await response.json();
      setProducts(productData);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    getData();
  }, []); 

  return (
    <div>
      <section className='bg-dark'>
        <h1 className='text-center p-5 text-light'>All products</h1>
        <Row className='p-2'>
          {products.length > 0 ? (
            products.map((item) => (
              <Col key={item.id} className='m-3'>
                <Link to={`/view/${item.id}`} style={{ textDecoration: 'none' }}>
                  <Card style={{ width: '18rem', marginLeft: '20px' }}>
                    <Card.Img variant="top" src={item.image} />
                    <Card.Body>
                      <Card.Title style={{ textAlign: 'center' }}>{item.title}</Card.Title>
                      <Card.Text style={{ textAlign: 'center' }}>
                        ${item.price}
                      </Card.Text>
                      <Button variant="dark" style={{ marginLeft: '80px' }}>Buy Now</Button>
                    </Card.Body>
                  </Card>
                </Link>
              </Col>
            ))
          ) : (
            <p className='text-light text-center'>No products found.</p>
          )}
        </Row>
      </section>
    </div>
  );
}

export default DisplayProduct;