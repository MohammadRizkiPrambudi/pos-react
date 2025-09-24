import { Card, Col, Container, Row, Button } from "react-bootstrap";
import ListCategory from "./components/ListCategory";
import NavbarComponent from "./components/NavbarComponent";
import Hasil from "./components/Hasil";
import { API_URL } from "./utils/Constants";
import { useEffect, useState } from "react";
import axios from "axios";
import Menu from "./components/Menu";
import Swal from "sweetalert2";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);

      let updateCart;

      if (existing) {
        updateCart = prevCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        updateCart = [...prevCart, { ...product, qty: 1 }];
      }

      Swal.fire({
        icon: "success",
        title: `${product.nama} ditambahkan ke keranjang!`,
        showConfirmButton: false,
        timer: 1500,
      });

      return updateCart;
    });
  };

  useEffect(() => {
    axios
      .get(API_URL + "products")
      .then((response) => {
        let data = response.data;

        if (selectedCategory) {
          data = data.filter((item) => item.category.nama === selectedCategory);
        }

        setProducts(data);
      })
      .catch(
        (error) => {
          console.log("Terjadi Error Coy " + error);
        },
        [selectedCategory]
      );
  });
  return (
    <>
      <NavbarComponent />
      <div style={{ marginTop: "70px" }}>
        <Container fluid>
          <Row>
            <ListCategory onSelectCategory={setSelectedCategory} />
            <Col>
              <Row>
                {products.map((product) => (
                  <Menu
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                  />
                ))}
              </Row>
            </Col>
            <Hasil cart={cart} setCart={setCart} />
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
