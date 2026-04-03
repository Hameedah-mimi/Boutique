import React from "react";
import { Container, Row, Col, Image, Button } from "react-bootstrap";
import logo from "./Images/logo.png";

const About = () => {
  return (
    <div className="columns">
      <section id="about" className="About">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <Image src={logo} className="logo" />
            </Col>

            <Col md={6}>
              <h2 className="mb-3">About Mimi Boutique</h2>
              <p className="text-muted">
                Welcome to <strong>Mimi Boutique</strong>, where style meets
                elegance. We specialize in providing trendy, high-quality
                fashion pieces that make you stand out with confidence.
              </p>

              <p className="text-muted">
                Our collections are carefully curated to bring you the latest
                designs, whether you are dressing for a casual day out or a
                special occasion.
              </p>

              <p className="text-muted">
                At Mimi Boutique, we believe fashion is more than clothing — it
                is a way to express your personality.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default About;
