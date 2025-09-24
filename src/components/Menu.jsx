import { Card, Col, Button } from "react-bootstrap";
import { numberWithCommas } from "../utils/Utils";

export default function Menu({ product, addToCart }) {
  return (
    <Col className="mt-2" md={4} xs={6}>
      <Card onClick={() => addToCart(product)}>
        <Card.Img
          variant="top"
          src={
            "assets/images/" +
            product.category.nama.toLowerCase() +
            "/" +
            product.gambar
          }
        />
        <Card.Body>
          <Card.Title>{product.nama}</Card.Title>
          <Card.Text>Rp. {numberWithCommas(product.harga)}</Card.Text>
        </Card.Body>
      </Card>
    </Col>
  );
}
