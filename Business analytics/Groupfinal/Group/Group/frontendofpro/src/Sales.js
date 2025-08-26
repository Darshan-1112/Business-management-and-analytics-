
import React, { useState, useEffect } from 'react';
import { Table, Button, Form, Container, Row, Col, Alert, Modal } from 'react-bootstrap';
import axios from 'axios';

const SellsPage = () => {
  const [salesData, setSalesData] = useState([]);
  const [totalSales, setTotalSales] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentSaleId, setCurrentSaleId] = useState(null);
  const [newSale, setNewSale] = useState({ product: '', date: '', amount: '' });
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  // Fetch sales data from backend API
  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/sales/');
        setSalesData(response.data);
        calculateTotal(response.data);
      } catch (error) {
        console.error('Error fetching sales data:', error);
      }
    };
    fetchSalesData();
  }, []);

  // Calculate total sales amount
  const calculateTotal = (data) => {
    const total = data.reduce((sum, sale) => sum + (Number(sale.amount) || 0), 0);
    setTotalSales(total);
  };

  // Add new sale or edit existing sale
  const handleAddEditSale = async () => {
    try {
      if (isEditing) {
        // Edit sale
        await axios.put(`http://127.0.0.1:8000/api/sales/${currentSaleId}/`, newSale);
        setSalesData((prevSales) =>
          prevSales.map((sale) => (sale.id === currentSaleId ? { ...sale, ...newSale } : sale))
        );
      } else {
        // Add new sale
        const response = await axios.post('http://127.0.0.1:8000/api/sales/', newSale);
        setSalesData((prevSales) => [...prevSales, response.data]);
      }

      calculateTotal(isEditing ? salesData : [...salesData, newSale]);
      setShowModal(false);
      setNewSale({ product: '', date: '', amount: '' });
      setIsEditing(false);
      setCurrentSaleId(null);
    } catch (error) {
      console.error('Error adding or editing sale:', error);
      alert('Failed to process sale. Please check the console for details.');
    }
  };

  // Remove sale
  const handleRemoveSale = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/sales/${id}/`);
      setSalesData((prevSales) => prevSales.filter((sale) => sale.id !== id));
      calculateTotal(salesData.filter((sale) => sale.id !== id));
    } catch (error) {
      console.error('Error removing sale:', error);
    }
  };

  // Edit sale
  const handleEditSale = (sale) => {
    setIsEditing(true);
    setCurrentSaleId(sale.id);
    setNewSale({ product: sale.product, date: sale.date, amount: sale.amount });
    setShowModal(true);
  };

  // Filter sales by date range
  const handleFilter = () => {
    const filtered = salesData.filter((sale) => {
      const saleDate = new Date(sale.date);
      return saleDate >= new Date(startDate) && saleDate <= new Date(endDate);
    });
    setFilteredData(filtered);
    calculateTotal(filtered);
  };

  // Reset filters
  const resetFilters = () => {
    setFilteredData([]);
    setStartDate('');
    setEndDate('');
    calculateTotal(salesData);
  };

  // Export sales data to CSV
  const exportToCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,Product,Date,Amount\n' +
      (filteredData.length ? filteredData : salesData)
        .map((sale) => `${sale.product},${sale.date},${sale.amount}`)
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'sales_data.csv');
    document.body.appendChild(link);
    link.click();
  };

  const dataToDisplay = filteredData.length ? filteredData : salesData;

  return (
    <Container fluid className="sells-container">
      <h2 className="text-center my-4">Sales Management</h2>

      {/* Filter Form */}
      <Row className="justify-content-between my-3">
        <Col md={3}>
          <Form.Group controlId="startDate">
            <Form.Label>Start Date</Form.Label>
            <Form.Control
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={3}>
          <Form.Group controlId="endDate">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </Form.Group>
        </Col>
        <Col md={3} className="d-flex align-items-end">
          <Button onClick={handleFilter} variant="primary" className="me-2">
            Filter
          </Button>
          <Button onClick={resetFilters} variant="secondary">
            Reset
          </Button>
        </Col>
        <Col md={3} className="d-flex justify-content-end align-items-end">
          <Button onClick={exportToCSV} variant="success">
            Export CSV
          </Button>
        </Col>
      </Row>

      {/* Add Sale Button */}
      <Button variant="primary" onClick={() => setShowModal(true)} className="mb-3">
        Add Sale
      </Button>

      {/* Sales Table */}
      <Table striped bordered hover responsive className="sells-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Date</th>
            <th>Amount (₹)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {dataToDisplay.length > 0 ? (
            dataToDisplay.map((sale) => (
              <tr key={sale.id}>
                <td>{sale.product}</td>
                <td>{sale.date}</td>
                <td>{sale.amount}</td>
                <td>
                  <Button
                    variant="warning"
                    className="me-2"
                    onClick={() => handleEditSale(sale)}
                  >
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleRemoveSale(sale.id)}>
                    Remove
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">
                <Alert variant="info" className="text-center">
                  No sales data available for the selected date range.
                </Alert>
              </td>
            </tr>
          )}
        </tbody>
      </Table>

      {/* Total Sales */}
      <Row className="d-flex justify-content-between align-items-center mt-3">
        <Col>
          <h5>Total Sales: ₹{totalSales.toFixed(2)}</h5>
        </Col>
      </Row>

      {/* Add/Edit Sale Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? 'Edit Sale' : 'Add New Sale'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId="product">
              <Form.Label>Product</Form.Label>
              <Form.Control
                type="text"
                value={newSale.product}
                onChange={(e) => setNewSale({ ...newSale, product: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="date">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={newSale.date}
                onChange={(e) => setNewSale({ ...newSale, date: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group controlId="amount">
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                value={newSale.amount}
                onChange={(e) => setNewSale({ ...newSale, amount: parseFloat(e.target.value) })}
                required
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAddEditSale}>
          {isEditing ? 'Update Sale' : 'Add Sale'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SellsPage;

