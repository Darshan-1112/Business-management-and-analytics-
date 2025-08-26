import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Line } from 'react-chartjs-2';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const Dashboard = () => {
  const [kpi, setKpi] = useState({ totalSales: 0, salesCount: 0, totalExpenses: 0, profit: 0, lowStockProducts: 0 });
  const [trends, setTrends] = useState([]); // merged trends [{date, sales, expenses, profit}]
  const [recs, setRecs] = useState({ productsToRestock: [], topProducts: [] });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [kpiRes, trendRes, recsRes] = await Promise.all([
          axios.get('http://127.0.0.1:8000/api/analytics/kpi/'),
          axios.get('http://127.0.0.1:8000/api/analytics/merged-trends/'),
          axios.get('http://127.0.0.1:8000/api/analytics/recommendations/'),
        ]);
        setKpi(kpiRes.data);
        setTrends(trendRes.data);
        setRecs(recsRes.data);
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Failed to load dashboard', e);
      }
    };
    fetchData();
  }, []);

  const chartData = useMemo(() => ({
    labels: trends.map(t => t.date),
    datasets: [
      {
        label: 'Sales',
        data: trends.map(t => t.sales || 0),
        borderColor: '#1c7ed6',
        backgroundColor: 'rgba(28, 126, 214, 0.15)',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Expenses',
        data: trends.map(t => t.expenses || 0),
        borderColor: '#e03131',
        backgroundColor: 'rgba(224, 49, 49, 0.15)',
        tension: 0.35,
        fill: true,
      },
      {
        label: 'Profit',
        data: trends.map(t => t.profit || 0),
        borderColor: '#2f9e44',
        backgroundColor: 'rgba(47, 158, 68, 0.15)',
        tension: 0.35,
        fill: true,
      },
    ]
  }), [trends]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false } },
    interaction: { mode: 'index', intersect: false },
    scales: { x: { grid: { display: false } }, y: { grid: { color: '#f1f3f5' } } }
  }), []);

  return (
    <Container className="mt-4">
      <div className="animate-fade-in-up mb-5">
        <h1 className="text-center gradient-text mb-3" style={{fontSize: '2.5rem', fontWeight: '800'}}>
          📊 Business Analytics Dashboard
        </h1>
        <p className="text-center text-secondary" style={{fontSize: '1.1rem'}}>
          Real-time insights into your business performance
        </p>
      </div>
      <Row className="g-4">
  {[{
    title: 'Total Sales', value: Number(kpi.totalSales || 0), prefix: '₹', color: '#667eea', icon: '💰'
  }, {
    title: 'Sales Count', value: Number(kpi.salesCount || 0), color: '#764ba2', icon: '📈'
  }, {
    title: 'Total Expenses', value: Number(kpi.totalExpenses || 0), prefix: '₹', color: '#fa709a', icon: '💸'
  }, {
    title: 'Profit', value: Number(kpi.profit || 0), prefix: '₹', color: '#4facfe', icon: '🎯'
  }].map((c, idx) => (
    <Col lg={3} md={6} key={c.title}>
      <motion.div 
        initial={{ opacity: 0, y: 24 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.1 * idx, duration: 0.6 }}
        whileHover={{ scale: 1.05 }}
        className="h-100 d-flex"
      >
        <Card className="kpi-card hover-lift w-100 h-100">
          <Card.Body className="text-center d-flex flex-column justify-content-center">
            <div className="mb-3" style={{ fontSize: '2.59rem' }}>{c.icon}</div>
            <Card.Title className="text-gradient mb-3">{c.title}</Card.Title>

            {/* Amount section fixed */}
            <div 
              className="fw-bold d-flex justify-content-center align-items-center" 
              style={{ 
                fontSize: "2rem",       // same size everywhere
                minHeight: "3rem",      // fixes height
                fontFamily: "monospace" // keeps numbers aligned
              }}
            >
              {c.prefix || ''}
              <CountUp end={c.value} duration={1.5} decimals={2} separator="," />
            </div>

          </Card.Body>
        </Card>
      </motion.div>
    </Col>
  ))}
</Row>
      <Row className="mt-5">
        <Col lg={8} md={12}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Card className="hover-lift">
              <Card.Header>
                <Card.Title className="mb-0 text-gradient">📈 Sales vs Expenses vs Profit</Card.Title>
              </Card.Header>
              <Card.Body>
                <Line data={chartData} options={chartOptions} />
              </Card.Body>
            </Card>
          </motion.div>
        </Col>
        <Col lg={4} md={12}>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Card className="hover-lift">
              <Card.Header>
                <Card.Title className="mb-0 text-gradient">⚠️ Alerts</Card.Title>
              </Card.Header>
              <Card.Body>
                <div className="mb-3">
                  <span className="text-secondary">Low stock products: </span>
                  <span className="badge badge-warning animate-pulse">{kpi.lowStockProducts}</span>
                </div>
                {recs.productsToRestock.slice(0,3).map((p, idx) => (
                  <div key={p.name} className="alert alert-warning py-2 mb-2">
                    <strong>{p.name}</strong> — stock {p.stock_quantity} (min {p.low_stock_threshold})
                  </div>
                ))}
              </Card.Body>
            </Card>
          </motion.div>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col lg={6} md={12}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <Card className="hover-lift">
              <Card.Header>
                <Card.Title className="mb-0 text-gradient">🏆 Top Products</Card.Title>
              </Card.Header>
              <Card.Body>
                {recs.topProducts.map((tp, idx) => (
                  <div key={tp.product} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                    <div>
                      <span className="fw-bold">{tp.product}</span>
                      <div className="text-secondary small">Rank #{idx + 1}</div>
                    </div>
                    <span className="badge badge-success">₹{tp.total}</span>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </motion.div>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
