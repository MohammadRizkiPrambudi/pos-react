import axios from "axios";
import { useEffect, useState } from "react";
import { Col, ListGroup } from "react-bootstrap";
import { API_URL } from "../utils/Constants";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoffee,
  faBreadSlice,
  faCheese,
} from "@fortawesome/free-solid-svg-icons";

export default function ListCategory({ onSelectCategory }) {
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState(null);

  function handleSortBy(nama) {
    setSortBy(nama);
    if (onSelectCategory) {
      onSelectCategory(nama);
    }
  }

  const Icon = ({ nama }) => {
    if (nama === "Makanan")
      return <FontAwesomeIcon icon={faBreadSlice} className="me-3" />;
    if (nama === "Minuman")
      return <FontAwesomeIcon icon={faCoffee} className="me-3" />;
    if (nama === "Cemilan")
      return <FontAwesomeIcon icon={faCheese} className="me-3" />;
  };

  useEffect(() => {
    axios
      .get(API_URL + "categories")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.log("Terjadi Error Coy " + error);
      });
  });

  return (
    <Col md={2} mt="2">
      <h5>Daftar Kategori</h5>
      <ListGroup>
        {categories.map((category) => (
          <ListGroup.Item
            key={category.id}
            onClick={() => handleSortBy(category.nama)}
            active={sortBy === category.nama}
          >
            <Icon nama={category.nama} />
            {category.nama}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Col>
  );
}
