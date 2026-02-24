// import React from "react";
// import { Modal, Button, ListGroup } from "react-bootstrap";

// /**
//  * MENU TẠM THỜI
//  * Sau này thay bằng API thật
//  */
// const MOCK_MENU = [
//   { id: 1, name: "Phở bò", price: 50000 },
//   { id: 2, name: "Bún chả", price: 45000 },
//   { id: 3, name: "Cơm tấm", price: 40000 },
//   { id: 4, name: "Trà đá", price: 5000 },
//   { id: 5, name: "Coca Cola", price: 15000 },
// ];

// const OrderModal = ({ show, onHide, table }) => {
//   if (!table) return null;

//   return (
//     <Modal
//       show={show}
//       onHide={onHide}
//       size="lg"
//       centered
//       backdrop="static"
//     >
//       <Modal.Header closeButton>
//         <Modal.Title>
//           Gọi món – <span className="text-primary">{table.tableName}</span>
//         </Modal.Title>
//       </Modal.Header>

//       <Modal.Body>
//         <ListGroup>
//           {MOCK_MENU.map((item) => (
//             <ListGroup.Item
//               key={item.id}
//               className="d-flex justify-content-between align-items-center"
//             >
//               <div>
//                 <div className="fw-bold">{item.name}</div>
//                 <div className="text-muted small">
//                   {item.price.toLocaleString()} đ
//                 </div>
//               </div>

//               <Button size="sm" variant="success">
//                 Thêm
//               </Button>
//             </ListGroup.Item>
//           ))}
//         </ListGroup>
//       </Modal.Body>

//       <Modal.Footer>
//         <Button variant="secondary" onClick={onHide}>
//           Đóng
//         </Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default OrderModal;
