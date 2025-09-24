import { Button, Col, Form, Modal, Row } from "react-bootstrap";

export default function EditPesanan({
  show,
  handleClose,
  cart,
  setCart,
  item,
}) {
  if (!item) return null;

  // Ambil ulang item dari cart biar selalu fresh
  const currentItem = cart.find((p) => p.id === item.id);
  if (!currentItem) return null;

  const updateQty = (id, newQty) => {
    const qty = parseInt(newQty);
    if (qty <= 0) return;

    setCart(
      cart.map((p) => (p.id === id ? { ...p, qty, total: p.harga * qty } : p))
    );
  };

  const updateKeterangan = (id, newKet) => {
    setCart(cart.map((p) => (p.id === id ? { ...p, keterangan: newKet } : p)));
  };

  const removeItem = (id) => {
    setCart(cart.filter((p) => p.id !== id));
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} animation={false}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Pesanan</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className="align-items-center mb-3">
          <Col>{currentItem.nama}</Col>
          <Col xs={4}>
            <Form.Control
              type="number"
              min="1"
              value={currentItem.qty}
              onChange={(e) => updateQty(currentItem.id, e.target.value)}
            />
          </Col>
          <Col>
            <Button
              variant="danger"
              size="sm"
              onClick={() => removeItem(currentItem.id)}
            >
              Hapus
            </Button>
          </Col>
        </Row>

        <Row className="mb-3">
          <Col xs={4}>Keterangan</Col>
          <Col>
            <Form.Control
              type="text"
              value={currentItem.keterangan || ""}
              onChange={(e) => updateKeterangan(currentItem.id, e.target.value)}
              placeholder="Contoh: tanpa sambal, pedas, dll"
            />
          </Col>
        </Row>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Selesai
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
