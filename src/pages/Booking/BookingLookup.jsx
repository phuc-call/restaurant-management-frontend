import React, { useState } from "react";
import { Container, Form, Button, Table } from "react-bootstrap";
import { getBookingsByPhone } from "../../service/BookingService";

const BookingLookup = () => {
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState([]);

  const handleSearch = async () => {
    const data = await getBookingsByPhone(phone);
    setBookings(data.content || data);
  };

  return (
    <Container className="my-5">
      <h4 className="fw-bold mb-3">🔍 Tra cứu đặt bàn</h4>

      <Form className="d-flex gap-2 mb-4">
        <Form.Control
          placeholder="Nhập số điện thoại"
          onChange={(e) => setPhone(e.target.value)}
        />
        <Button onClick={handleSearch}>Tìm</Button>
      </Form>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Bàn</th>
            <th>Thời gian</th>
            <th>Số khách</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.bookingId}>
              <td>{b.tableName}</td>
              <td>{new Date(b.bookingTime).toLocaleString()}</td>
              <td>{b.numberOfGuests}</td>
              <td>{b.status}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default BookingLookup;
