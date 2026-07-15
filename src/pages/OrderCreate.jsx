import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function OrderCreate() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        client_name: '',
        project_name: '',
        total_price: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Nembak API Create
            await axios.post('http://127.0.0.1:8000/api/orders', formData);
            alert('Orderan berhasil ditambahkan!');
            navigate('/orders'); // Balik ke halaman rekap setelah sukses
        } catch (error) {
            console.error("Error saving data:", error);
            alert('Gagal menyimpan data!');
        }
    };

    return (
        <div>
            <h2>Tambah Orderan Baru</h2>
            <hr style={{ marginBottom: '20px' }} />
            
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Nama Klien / PT</label>
                    <input type="text" name="client_name" value={formData.client_name} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Nama Project</label>
                    <input type="text" name="project_name" value={formData.project_name} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <div>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Harga Kesepakatan (Rp)</label>
                    <input type="number" name="total_price" value={formData.total_price} onChange={handleChange} required style={{ width: '100%', padding: '8px' }} />
                </div>
                <button type="submit" style={{ padding: '10px', backgroundColor: '#3b82f6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    Simpan Orderan
                </button>
            </form>
        </div>
    );
}