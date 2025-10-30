import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
function LandingPages() {
  return (
    <div>
      <Carousel fade>
      <Carousel.Item>
        <img src="https://img.freepik.com/free-vector/gradient-sf-fs-logo-template_23-2149241497.jpg" style={{width:'100%', height:'700px'}} alt="" />
       
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
       <img src="https://fakeapi.platzi.com/cover.png?v=1" style={{width:'100%'}}  alt="" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
    
        <img src="https://nicobytes.com/portfolio/fake_api_products.jpg" style={{width:'100%', height:'700px'}} alt="" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    </div>
  )
}

export default LandingPages