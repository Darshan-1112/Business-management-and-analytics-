import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Table, Button, Form, Alert } from 'react-bootstrap';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [newExpense, setNewExpense] = useState({ category: '', amount: '', notes: '' });
  const [error, setError] = useState('');

  const loadExpenses = async () => {
    try {
      const res = await axios.get('http://127.0.0.1:8000/api/expenses/');
      setExpenses(res.data);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to load expenses', e);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addExpense = async () => {
    setError('');
    if (!newExpense.category || !newExpense.amount) {
      setError('Please provide category and amount');
      return;
    }
    try {
      const payload = { ...newExpense, amount: parseFloat(newExpense.amount) };
      const res = await axios.post('http://127.0.0.1:8000/api/expenses/', payload);
      setExpenses([...expenses, res.data]);
      setNewExpense({ category: '', amount: '', notes: '' });
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to add expense', e);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/expenses/${id}/`);
      setExpenses(expenses.filter(x => x.id !== id));
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('Failed to delete expense', e);
    }
  };

  return (
    <Container className="mt-4">
      <Row>
        <Col>
          <h2>Expenses</h2>
        </Col>
      </Row>
      <Row className="mt-3">
        <Col md={4}>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Category</Form.Label>
              <Form.Control value={newExpense.category} onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Amount</Form.Label>
              <Form.Control type="number" value={newExpense.amount} onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Notes</Form.Label>
              <Form.Control as="textarea" rows={2} value={newExpense.notes} onChange={(e) => setNewExpense({ ...newExpense, notes: e.target.value })} />
            </Form.Group>
            <Button variant="primary" onClick={addExpense}>Add Expense</Button>
          </Form>
        </Col>
        <Col md={8}>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Category</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((e) => (
                <tr key={e.id}>
                  <td>{e.category}</td>
                  <td>₹{e.amount}</td>
                  <td>{e.date}</td>
                  <td>{e.notes}</td>
                  <td>
                    <Button variant="danger" size="sm" onClick={() => deleteExpense(e.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </Container>
  );
};

export default Expenses;



