import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function OrderIndex() {
    // State untuk menyimpan data orderan dari API
    const [orders, setOrders] = useState([]);
    
    // State untuk loading indikator
    const [loading, setLoading] = useState(true);

    // useEffect berjalan otomatis saat halaman pertama kali dibuka
    useEffect(() => {
        fetchOrders();
    }, []);

    // Fungsi untuk nembak API Laravel
    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/orders');
            // Masukkan data JSON dari Laravel ke dalam state React
            setOrders(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error("Ada error saat mengambil data:", error);
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'Arial' }}>
            <h2>Dashboard AWP - Rekap Orderan</h2>
            <hr />
            
            {loading ? (
                <p>Memuat data orderan...</p>
            ) : (
                <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', marginTop: '20px', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th>No</th>
                            <th>Nama Klien</th>
                            <th>Nama Project</th>
                            <th>Harga Kesepakatan</th>
                            <th>Status Progress</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length > 0 ? (
                            orders.map((order, index) => (
                                <tr key={order.id}>
                                    <td>{index + 1}</td>
                                    <td>{order.client_name}</td>
                                    <td>{order.project_name}</td>
                                    <td>Rp {order.total_price.toLocaleString('id-ID')}</td>
                                    <td>
                                        <span style={{ 
                                            padding: '5px 10px', 
                                            borderRadius: '5px', 
                                            backgroundColor: order.progress_status === 'pending' ? 'orange' : 'lightblue' 
                                        }}>
                                            {order.progress_status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td>
                                        <button>Edit</button>
                                        <button style={{ marginLeft: '10px', color: 'red' }}>Hapus</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center' }}>Belum ada data orderan bro!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}