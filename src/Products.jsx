import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { Image } from "react-bootstrap";
import dress from "./Images/floral-dress.jpg";
import jacket from "./Images/demin-jackets.jpg";
import hat from "./Images/hats.jpg";
import bag from "./Images/handbag.jpg";
import shoe from "./Images/sneakers.jpg";
import glasses from "./Images/sunglasses.jpg";
import watch from "./Images/wrist-watces.jpg";
import heels from "./Images/heels.jpg";

function Products() {
  return (
    <Container className="grid-container">
      <Row>
        <Col>
          <Image src={jacket} className="Items" />
        </Col>
        <Col>
          <Image src={dress} className="Items" />{" "}
        </Col>
        <Col>
          <Image src={hat} className="Items" />
        </Col>
        <Col>
          <Image src={bag} className="Items" />
        </Col>
      </Row>
      <Row>
        <Col>
          <Image src={shoe} className="Items" />
        </Col>
        <Col>
          <Image src={glasses} className="Items" />
        </Col>
        <Col>
          <Image src={watch} className="Items" />
        </Col>
        <Col>
          <Image src={heels} className="Items" />
        </Col>
      </Row>
    </Container>
  );
}

export default Products;
