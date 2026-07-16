import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Dashboard() {
    const [orders, setOrders] = useState([]);
    const [finances, setFinances] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            // Mengambil data dari 2 API sekaligus secara paralel
            const [resOrders, resFinances] = await Promise.all([
                axios.get('http://127.0.0.1:8000/api/orders'),
                axios.get('http://127.0.0.1:8000/api/finances')
            ]);
            
            setOrders(resOrders.data.data);
            setFinances(resFinances.data.data);
            setLoading(false);
        } catch (error) {
            console.error("Gagal mengambil data dashboard:", error);
            setLoading(false);
        }
    };

    // --- LOGIC PERHITUNGAN ORDER ---
    const totalOrder = orders?.length || 0;
    const projectSelesai = orders?.filter(order => order.progress_status === 'completed').length || 0;
    const projectAktif = totalOrder - projectSelesai;

    // --- LOGIC PERHITUNGAN KEUANGAN ---
    const totalIncome = finances?.filter(item => item.type === 'income').reduce((acc, curr) => acc + Number(curr.amount), 0) || 0;
    const totalExpense = finances?.filter(item => item.type === 'expense').reduce((acc, curr) => acc + Number(curr.amount), 0) || 0;
    const saldoBersih = totalIncome - totalExpense;

    return (
        <div style={{ fontFamily: 'Arial' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div>
                    <h2 style={{ margin: 0 }}>🏠 Dashboard Utama AWP</h2>
                    <p style={{ color: 'gray', marginTop: '5px' }}>Ringkasan performa sistem dan arus kas Abid Web Project's.</p>
                </div>
            </div>
            
            <hr style={{ margin: '20px 0' }} />

            {loading ? (
                <p>Sinkronisasi data sistem...</p>
            ) : (
                <>
                    {/* --- KELOMPOK WIDGET KEUANGAN --- */}
                    <h3 style={{ marginBottom: '15px' }}>💰 Ringkasan Finansial</h3>
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                        <div style={{ flex: 1, backgroundColor: '#10b981', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                            <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Total Pemasukan</h4>
                            <h2 style={{ margin: 0 }}>Rp {totalIncome.toLocaleString('id-ID')}</h2>
                        </div>
                        <div style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                            <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Total Pengeluaran</h4>
                            <h2 style={{ margin: 0 }}>Rp {totalExpense.toLocaleString('id-ID')}</h2>
                        </div>
                        <div style={{ flex: 1, backgroundColor: saldoBersih >= 0 ? '#3b82f6' : '#f59e0b', color: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                            <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Saldo Bersih (Net)</h4>
                            <h2 style={{ margin: 0 }}>Rp {saldoBersih.toLocaleString('id-ID')}</h2>
                        </div>
                    </div>

                    {/* --- KELOMPOK WIDGET ORDERAN --- */}
                    <h3 style={{ marginBottom: '15px' }}>📊 Status Project</h3>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ flex: 1, backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '20px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <h1 style={{ margin: '0 0 5px 0', color: '#3b82f6', fontSize: '36px' }}>{totalOrder}</h1>
                            <p style={{ margin: 0, color: 'gray', fontWeight: 'bold' }}>Total Project Masuk</p>
                            <Link to="/orders" style={{ display: 'block', marginTop: '15px', color: '#3b82f6', textDecoration: 'none', fontSize: '14px' }}>Lihat Detail &rarr;</Link>
                        </div>
                        <div style={{ flex: 1, backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '20px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <h1 style={{ margin: '0 0 5px 0', color: '#f59e0b', fontSize: '36px' }}>{projectAktif}</h1>
                            <p style={{ margin: 0, color: 'gray', fontWeight: 'bold' }}>Project Sedang Berjalan</p>
                            <Link to="/orders" style={{ display: 'block', marginTop: '15px', color: '#f59e0b', textDecoration: 'none', fontSize: '14px' }}>Lihat Detail &rarr;</Link>
                        </div>
                        <div style={{ flex: 1, backgroundColor: 'white', border: '1px solid #e5e7eb', padding: '20px', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                            <h1 style={{ margin: '0 0 5px 0', color: '#10b981', fontSize: '36px' }}>{projectSelesai}</h1>
                            <p style={{ margin: 0, color: 'gray', fontWeight: 'bold' }}>Project Selesai</p>
                            <Link to="/orders" style={{ display: 'block', marginTop: '15px', color: '#10b981', textDecoration: 'none', fontSize: '14px' }}>Lihat Detail &rarr;</Link>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}