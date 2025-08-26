import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerList = () => {
    const [customers, setCustomers] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await axios.get('http://127.0.0.1:8000/api/customers/');
                setCustomers(response.data);
            } catch (error) {
                setError('Error fetching customers.');
            }
        };

        fetchCustomers();
    }, []);

    return (
        <div>
            <h2>Customer List</h2>
            {error && <p>{error}</p>}
            <ul>
                {customers.map(customer => (
                    <li key={customer.id}>{customer.name} - {customer.email}</li>
                ))}
            </ul>
        </div>
    );
};

export default CustomerList;
