import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function FinanceCreate() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        transaction_date: '',
        type: 'income', // Default pemasukan
        amount: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:8000/api/finances', formData);
            alert('Transaksi berhasil dicatat!');
            navigate('/finance'); // Balik ke halaman rekap keuangan
        } catch (error) {
            console.error("Error saving data:", error);
            alert('Gagal menyimpan transaksi!');
        }
    };

    return (
        <div>
            <h2>Tambah Transaksi Keuangan</h2>
            <hr style={{ marginBottom: '20px' }} />
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Tanggal Transaksi</label>
                    <input type="date" name="transaction_date" value={formData.transaction_date} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Tipe Transaksi</label>
                    <select name="type" value={formData.type} onChange={handleChange} style={{ width: '100%', padding: '8px' }}>
                        <option value="income">Pemasukan (Income)</option>
                        <option value="expense">Pengeluaran (Expense)</option>
                    </select>
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Keterangan / Deskripsi</label>
                    <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="Contoh: DP Project A" required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Nominal (Rp)</label>
                    <input type="number" name="amount" value={formData.amount} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <button type="submit" style={{ padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Simpan Transaksi
                </button>
            </form>
        </div>
    );
}