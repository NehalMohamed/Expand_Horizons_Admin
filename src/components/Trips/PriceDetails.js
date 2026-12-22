import React, { useEffect, useState } from "react";
import { Form, Row, Col, Button, Table, Modal } from "react-bootstrap";
import { useSelector, useDispatch } from "react-redux";
import { FaEdit, FaPlus, FaTrash, FaUpload } from "react-icons/fa";
import { FiRefreshCcw } from "react-icons/fi";
import {
  GetTrip_PricesDetails,
  SavePriceDetails,
} from "../../slices/priceDetailsSlice";
const priceTypes = [
  { id: 1, name: "Per Pax" },
  { id: 2, name: "Per Unit" },
];
function PriceDetails({
  trip_id,
  show,
  setShow,
  setPopupMessage,
  setPopupType,
  setShowPopup,
}) {
  const dispatch = useDispatch();
  const { companyCurrencyCode } = useSelector((state) => state.exchange);
  const { PriceDetailsList } = useSelector((state) => state.priceDetails);
  const [isUpdate, setIsUpdate] = useState(false);

  const getEmptyForm = () => ({
    id: 0,
    trip_id: 0,
    title: "",
    price: 0,
    currency_code: companyCurrencyCode || "EUR",
    notes: "",
    isDelete: false,
    pricing_type: 1,
    min_pax: 1,
    max_pax: 1,
  });

  const [formData, setFormData] = useState(getEmptyForm());

  useEffect(() => {
    resetForm();
    if (show && trip_id) dispatch(GetTrip_PricesDetails(trip_id));
  }, [show, trip_id]);

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const resetForm = () => {
    setIsUpdate(false);
    setFormData(getEmptyForm());
  };

  const save = (data) => {
    data["trip_id"] = trip_id;
    dispatch(SavePriceDetails(data)).then((result) => {
      if (result.payload && result.payload.success) {
        setShowPopup(false);
        dispatch(GetTrip_PricesDetails(trip_id));
      } else {
        setPopupType("error");
        setShowPopup(true);
        setPopupMessage(result.payload?.errors);
      }
      resetForm();
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    save({
      ...formData,
      trip_id,
      price: Number(formData.price),
      currency_code: companyCurrencyCode || "EUR",
      isDelete: false,
      pricing_type: formData.pricing_type,
      min_pax: formData.min_pax,
      max_pax: formData.max_pax,
    });
  };

  const handleEdit = (row) => {
    setIsUpdate(true);
    setFormData({
      id: row.id,
      trip_id,
      title: row.title,
      price: row.price,
      currency_code: row.currency_code,
      notes: row.notes || "",
      isDelete: false,
      pricing_type: row.pricing_type,
      min_pax: row.min_pax,
      max_pax: row.max_pax,
    });
  };

  const handleDelete = (row) => {
    save({ ...row, trip_id, isDelete: true });
  };

  return (
    <Modal show={show} onHide={() => setShow(false)} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Price Details</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  placeholder="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  min={0}
                  name="price"
                  placeholder="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Currency</Form.Label>
                <Form.Control
                  type="text"
                  value={companyCurrencyCode || formData.currency_code}
                  readOnly
                />
              </Form.Group>
            </Col>
          </Row>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Pricing Type</Form.Label>
                <Form.Control
                  as="select"
                  name="pricing_type"
                  value={formData.pricing_type}
                  onChange={handleInputChange}
                  required
                >
                  <option value={""}>select</option>
                  {priceTypes.map((type, index) => (
                    <option key={index} value={type.id}>
                      {type.name}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Min Pax</Form.Label>
                <Form.Control
                  type="number"
                  className="form-control"
                  placeholder="min pax"
                  value={formData.min_pax}
                  name="min_pax"
                  onChange={handleInputChange}
                  required
                ></Form.Control>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>Max Pax</Form.Label>
                <Form.Control
                  type="number"
                  className="form-control"
                  placeholder="max pax"
                  value={formData.max_pax}
                  name="max_pax"
                  onChange={handleInputChange}
                  required
                ></Form.Control>
              </Form.Group>
            </Col>
          </Row>
          <Row className="align-items-end">
            <Col md={isUpdate ? 6 : 8}>
              <Form.Group>
                <Form.Label>Notes</Form.Label>
                <Form.Control
                  type="text"
                  name="notes"
                  placeholder="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="formInput"
                />
              </Form.Group>
            </Col>
            {isUpdate ? (
              <>
                <Col xs={12} md={3}>
                  <Button
                    className="darkBlue-Btn FullWidthBtn m-0"
                    type="submit"
                  >
                    <FaUpload className="me-1" /> Update
                  </Button>
                </Col>
                <Col xs={12} md={3}>
                  <Button
                    className="purble-btn FullWidthBtn m-0"
                    onClick={resetForm}
                  >
                    <FiRefreshCcw className="me-1" /> Reset
                  </Button>
                </Col>
              </>
            ) : (
              <Col xs={12} md={4}>
                <Button className="darkBlue-Btn FullWidthBtn m-0" type="submit">
                  <FaPlus className="me-1" /> Add
                </Button>
              </Col>
            )}
          </Row>
        </Form>

        <hr className="divider" />

        <div className="result_list">
          {PriceDetailsList && PriceDetailsList.length > 0 ? (
            <Table responsive>
              <thead>
                <tr className="main_row">
                  <th>Title</th>
                  <th>Price</th>
                  <th>Currency</th>
                  <th>Min Pax</th>
                  <th>Max Pax</th>
                  <th>pricing type</th>
                  <th>Notes</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {PriceDetailsList.map((row) => (
                  <tr key={row.id}>
                    <td>{row.title}</td>
                    <td>{row.price}</td>
                    <td>{row.currency_code}</td>
                    <td>{row.min_pax}</td>
                    <td>{row.max_pax}</td>
                    <td>{row.pricing_type == 1 ? "Per Pax" : "Per Unit"}</td>
                    <td>{row.notes}</td>
                    <td>
                      <div className="d-flex btn-lst">
                        <button
                          className="btn btn-sm action_btn yellow-btn"
                          onClick={() => handleEdit(row)}
                          title="Edit"
                        >
                          <FaEdit />
                        </button>
                        <button
                          className="btn btn-sm btn-danger action_btn"
                          onClick={() => handleDelete(row)}
                          title="Delete"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="centerSection">
              <p>No data</p>
            </div>
          )}
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default PriceDetails;
