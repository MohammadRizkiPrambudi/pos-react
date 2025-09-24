import {
  Card,
  Col,
  ListGroup,
  Button,
  Row,
  Badge,
  Modal,
} from "react-bootstrap";
import Swal from "sweetalert2";
import { numberWithCommas } from "../utils/Utils";
import { useState } from "react";
import EditPesanan from "./EditPesanan";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { API_URL } from "../utils/Constants";

export default function Hasil({ cart, setCart }) {
  // Hitung total harga
  const totalHarga = cart.reduce(
    (total, item) => total + item.harga * item.qty,
    0
  );

  const [show, setShow] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const handleShow = (item) => {
    setSelectedItem(item);
    setShow(true);
  };

  const handleClose = () => {
    setSelectedItem(null);
    setShow(false);
  };

  // Fungsi checkout
  const handleBayar = () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Keranjang kosong",
        text: "Tambahkan produk terlebih dahulu sebelum membayar!",
      });
      return;
    }

    const pesanan = {
      total_bayar: totalHarga,
      menus: cart.map((item) => ({
        jumlah: item.qty,
        total_harga: item.harga * item.qty,
        product: item,
        keterangan: "semuanya pedas",
      })),
    };

    try {
      axios.post(API_URL + "pesanans", pesanan);
      const doc = new jsPDF();
      doc.setFontSize(16);
      doc.text("Struk Pembelian", 14, 20);

      const rows = cart.map((item) => [
        item.nama,
        item.qty,
        "Rp. " + numberWithCommas(item.harga),
        "Rp. " + numberWithCommas(item.harga * item.qty),
      ]);

      autoTable(doc, {
        head: [["Produk", "Qty", "Harga", "Subtotal"]],
        body: rows,
        startY: 30,
      });

      const finalY = doc.lastAutoTable.finalY || 40;
      doc.setFontSize(14);
      doc.text(`Total : Rp ${totalHarga.toLocaleString()}`, 14, finalY + 10);

      window.open(doc.output("bloburl"), "_blank");
      // doc.save("Struk Pembelian.pdf");

      setCart([]);
      Swal.fire({
        icon: "success",
        title: "Pembayaran Berhasil",
        text: "Pesanan berhasil disimpan & struk diunduh",
      });
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Gagal",
        text: "Terjadi kesalahan saat menyimpan pesanan",
      });
    }

    setShow(false);
  };

  return (
    <>
      <Col md={3}>
        <h5>Keranjang Belanja</h5>
        <Card>
          <ListGroup variant="flush">
            {cart.length > 0 ? (
              cart.map((item) => (
                <ListGroup.Item key={item.id} onClick={() => handleShow(item)}>
                  <>
                    <Row>
                      <Col xs={2}>
                        <Badge pill bg="success">
                          {item.qty}
                        </Badge>
                      </Col>
                      <Col>
                        <h6>{item.nama}</h6>
                        <p>Rp. {numberWithCommas(item.harga)}</p>
                      </Col>
                      <Col>
                        <strong className="float-end">
                          Rp. {(item.harga * item.qty).toLocaleString()}
                        </strong>
                      </Col>
                    </Row>
                    {item.keterangan && (
                      <Row>
                        <Col>
                          <span className="text-danger">
                            Keterangan : <small>{item.keterangan}</small>
                          </span>
                        </Col>
                      </Row>
                    )}
                  </>
                </ListGroup.Item>
              ))
            ) : (
              <ListGroup.Item>Keranjang masih kosong</ListGroup.Item>
            )}
          </ListGroup>
          <Card.Footer>
            <Row>
              <Col xs={4}>
                <h6>Total : </h6>
              </Col>
              <Col>
                <h6 className="float-end"> Rp {totalHarga.toLocaleString()}</h6>
              </Col>
            </Row>

            <Button className="mt-2 w-100 bayar" onClick={handleBayar}>
              Bayar
            </Button>
          </Card.Footer>
        </Card>
      </Col>
      <EditPesanan
        show={show}
        handleClose={handleClose}
        item={selectedItem}
        cart={cart}
        setCart={setCart}
      />
    </>
  );
}
