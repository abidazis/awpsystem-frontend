import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function OrderIndex() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/orders');
            setOrders(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error("Ada error saat mengambil data:", error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin mau hapus data orderan ini bro?")) {
            try {
                await axios.delete(`http://127.0.0.1:8000/api/orders/${id}`);
                fetchOrders();
            } catch (error) {
                console.error("Gagal menghapus data:", error);
                alert("Waduh, gagal menghapus orderan!");
            }
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await axios.put(`http://127.0.0.1:8000/api/orders/${id}`, {
                progress_status: newStatus
            });
            fetchOrders(); 
        } catch (error) {
            console.error("Gagal update status:", error);
            alert("Gagal mengubah status orderan!");
        }
    };

    // LOGIC PERHITUNGAN DASHBOARD
    // 1. Hitung Total Pendapatan (akumulasi semua total_price)
    const totalPendapatan = orders?.reduce((akumulasi, order) => akumulasi + Number(order.total_price), 0) || 0;
    
    // 2. Hitung Total Orderan yang Masuk
    const totalOrder = orders?.length || 0;

    // 3. Hitung Project yang sudah 'completed'
    const projectSelesai = orders?.filter(order => order.progress_status === 'completed').length || 0;

    return (
        <div style={{ fontFamily: 'Arial' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Rekap Orderan AWP</h2>
                <Link to="/create" style={{ padding: '10px 15px', backgroundColor: '#10b981', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    + Tambah Orderan
                </Link>
            </div>
            
            <hr style={{ margin: '20px 0' }} />

            {/* --- BAGIAN UI CARD DASHBOARD --- */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Total Pendapatan</h4>
                    <h2 style={{ margin: 0 }}>Rp {totalPendapatan.toLocaleString('id-ID')}</h2>
                </div>
                
                <div style={{ flex: 1, backgroundColor: '#8b5cf6', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Total Order Masuk</h4>
                    <h2 style={{ margin: 0 }}>{totalOrder} Project</h2>
                </div>

                <div style={{ flex: 1, backgroundColor: '#10b981', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Project Selesai</h4>
                    <h2 style={{ margin: 0 }}>{projectSelesai} Project</h2>
                </div>
            </div>
            {/* --- AKHIR UI CARD DASHBOARD --- */}
            
            {loading ? (
                <p>Memuat data orderan...</p>
            ) : (
                <table border="1" cellPadding="10" cellSpacing="0" style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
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
                        {orders?.length > 0 ? (
                            orders.map((order, index) => (
                                <tr key={order.id}>
                                    <td>{index + 1}</td>
                                    <td>{order.client_name}</td>
                                    <td>{order.project_name}</td>
                                    <td>Rp {Number(order.total_price).toLocaleString('id-ID')}</td>
                                    <td>
                                        <select 
                                            value={order.progress_status} 
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            style={{ 
                                                padding: '6px', 
                                                borderRadius: '5px',
                                                backgroundColor: 
                                                    order.progress_status === 'pending' ? '#fcd34d' : 
                                                    order.progress_status === 'in_progress' ? '#60a5fa' : 
                                                    order.progress_status === 'testing' ? '#c084fc' : '#34d399',
                                                border: '1px solid #ccc',
                                                fontWeight: 'bold',
                                                cursor: 'pointer'
                                            }}
                                        >
                                            <option value="pending">PENDING</option>
                                            <option value="in_progress">IN PROGRESS</option>
                                            <option value="testing">TESTING</option>
                                            <option value="completed">COMPLETED</option>
                                        </select>
                                    </td>
                                    <td>
                                        <button 
                                            onClick={() => handleDelete(order.id)}
                                            style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                                        >
                                            Hapus
                                        </button>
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