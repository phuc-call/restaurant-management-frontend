import { Modal, Table } from "react-bootstrap";

const ActivityLogDetailModal = ({ show, onClose, data }) => {
  if (!data) return null;

  return (
    <Modal
      show={show}
      onHide={onClose}
      size="lg"
      centered
      backdrop="static"
    >
      <Modal.Header closeButton>
        <Modal.Title>Booking Activity Detail</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Table bordered size="sm">
          <tbody>
            <tr>
              <th width="30%">Entity Type</th>
              <td>{data.entityType}</td>
            </tr>
            <tr>
              <th>Entity ID</th>
              <td>{data.entityId}</td>
            </tr>
            <tr>
              <th>Action</th>
              <td>{data.action}</td>
            </tr>
            <tr>
              <th>Performed By</th>
              <td>{data.performedBy}</td>
            </tr>
            <tr>
              <th>Role</th>
              <td>{data.performerRole}</td>
            </tr>
            <tr>
              <th>Customer</th>
              <td>
                {data.customerName} – {data.customerPhone}
              </td>
            </tr>
            <tr>
              <th>Performed At</th>
              <td>{data.performedAt}</td>
            </tr>
            <tr>
              <th>Note</th>
              <td>{data.note}</td>
            </tr>
            <tr>
              <th>Old Data</th>
              <td>
                <pre className="mb-0">{data.oldData}</pre>
              </td>
            </tr>
            <tr>
              <th>New Data</th>
              <td>
                <pre className="mb-0">{data.newData}</pre>
              </td>
            </tr>
          </tbody>
        </Table>
      </Modal.Body>
    </Modal>
  );
};

export default ActivityLogDetailModal;
