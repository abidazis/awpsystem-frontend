import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function FinanceIndex() {
    const [finances, setFinances] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFinances();
    }, []);

    const fetchFinances = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/finances');
            setFinances(response.data.data);
            setLoading(false);
        } catch (error) {
            console.error("Error saat mengambil data keuangan:", error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Yakin mau hapus catatan transaksi ini bro?")) {
            try {
                await axios.delete(`http://127.0.0.1:8000/api/finances/${id}`);
                fetchFinances(); // Refresh data setelah hapus
            } catch (error) {
                console.error("Gagal menghapus data:", error);
                alert("Gagal menghapus transaksi!");
            }
        }
    };

    // LOGIC PERHITUNGAN KEUANGAN
    // 1. Hitung Total Pemasukan (Income)
    const totalIncome = finances
        ?.filter(item => item.type === 'income')
        .reduce((acc, curr) => acc + Number(curr.amount), 0) || 0;

    // 2. Hitung Total Pengeluaran (Expense)
    const totalExpense = finances
        ?.filter(item => item.type === 'expense')
        .reduce((acc, curr) => acc + Number(curr.amount), 0) || 0;

    // 3. Hitung Saldo Bersih (Net Balance)
    const saldoBersih = totalIncome - totalExpense;

    return (
        <div style={{ fontFamily: 'Arial' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Rekap Keuangan AWP</h2>
                <Link to="/finance/create" style={{ padding: '10px 15px', backgroundColor: '#10b981', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
                    + Tambah Transaksi
                </Link>
            </div>
            
            <hr style={{ margin: '20px 0' }} />

            {/* --- CARD DASHBOARD KEUANGAN --- */}
            <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white', padding: '20px', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Pemasukan Masuk</h4>
                    <h2 style={{ margin: 0 }}>Rp {totalIncome.toLocaleString('id-ID')}</h2>
                </div>
                
                <div style={{ flex: 1, backgroundColor: '#ef4444', color: 'white', padding: '20px', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Pengeluaran Usaha</h4>
                    <h2 style={{ margin: 0 }}>Rp {totalExpense.toLocaleString('id-ID')}</h2>
                </div>

                <div style={{ flex: 1, backgroundColor: saldoBersih >= 0 ? '#10b981' : '#f59e0b', color: 'white', padding: '20px', borderRadius: '8px' }}>
                    <h4 style={{ margin: '0 0 10px 0', fontWeight: 'normal' }}>Saldo Bersih (Net)</h4>
                    <h2 style={{ margin: 0 }}>Rp {saldoBersih.toLocaleString('id-ID')}</h2>
                </div>
            </div>
            
            {loading ? (
                <p>Memuat data keuangan...</p>
            ) : (
                <table cellPadding="15">
                    <thead>
                        <tr style={{ backgroundColor: '#f2f2f2' }}>
                            <th>Tanggal</th>
                            <th>Keterangan</th>
                            <th>Tipe</th>
                            <th>Nominal</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {finances?.length > 0 ? (
                            finances.map((finance) => (
                                <tr key={finance.id}>
                                    <td>{finance.transaction_date}</td>
                                    <td>{finance.description}</td>
                                    <td>
                                        <span style={{ 
                                            padding: '4px 8px', 
                                            borderRadius: '4px', 
                                            backgroundColor: finance.type === 'income' ? '#d1fae5' : '#fee2e2',
                                            color: finance.type === 'income' ? '#065f46' : '#991b1b',
                                            fontWeight: 'bold',
                                            fontSize: '12px'
                                        }}>
                                            {finance.type === 'income' ? 'PEMASUKAN' : 'PENGELUARAN'}
                                        </span>
                                    </td>
                                    <td style={{ fontWeight: 'bold', color: finance.type === 'income' ? '#10b981' : '#ef4444' }}>
                                        {finance.type === 'income' ? '+' : '-'} Rp {Number(finance.amount).toLocaleString('id-ID')}
                                    </td>
                                    <td>
                                        <button 
                                            onClick={() => handleDelete(finance.id)}
                                            style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                                        >
                                            Hapus
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center' }}>Belum ada catatan keuangan bro!</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}