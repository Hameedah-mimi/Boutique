import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";

function Contact() {
  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Contact Mimi's Boutique</h2>

      <Row className="align-items-center">
        {/* Contact Info */}
        <Col md={6} className="mb-4">
          <h4>Get in Touch </h4>
          <p>
            We would love to hear from you! Reach out for orders, inquiries, or
            collaborations.
          </p>

          <p>
            <a
              href="mailto:hameedahadeyemi1@gmail.com"
              target="_blank"
              className="contact-icon"
            >
              <FaEnvelope />
            </a>
          </p>
          <p>
            <a
              href="tel:+2349024725100"
              target="_blank"
              className="contact-icon"
            >
              <FaPhoneAlt />
            </a>
          </p>
        </Col>

        {/* Contact Form */}
        <Col md={6}>
          <Form>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Write your message..."
              />
            </Form.Group>

            <Button variant="dark" type="submit" className="w-100">
              Send Message
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;
