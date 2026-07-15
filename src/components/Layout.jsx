import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Layout({ children }) {
    const location = useLocation(); // Untuk mengecek URL saat ini agar menu yang aktif bisa diberi warna berbeda

    // Daftar menu navigasi
    const menuItems = [
        { path: '/', label: '🏠 Dashboard' },
        { path: '/orders', label: '📊 Rekap Orderan' },
        { path: '/finance', label: '💰 Rekap Keuangan' }
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif' }}>
            
            {/* --- SIDEBAR KIRI --- */}
            <div style={{ width: '250px', backgroundColor: '#1f2937', color: 'white', display: 'flex', flexDirection: 'column' }}>
                {/* Bagian Logo */}
                <div style={{ padding: '20px', textAlign: 'center', borderBottom: '1px solid #374151' }}>
                    <h1 style={{ letterSpacing: '2px', display: 'inline-block', margin: 0 }}>
                        <span style={{ color: '#3b82f6' }}>A</span>W<span style={{ color: '#3b82f6' }}>P</span>
                    </h1>
                    <p style={{ fontSize: '12px', color: '#9ca3af', margin: '5px 0 0 0' }}>Abid Web Project's</p>
                </div>

                {/* Bagian Menu */}
                <nav style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {menuItems.map((item, index) => {
                        const isActive = location.pathname === item.path || (location.pathname === '/create' && item.path === '/orders');
                        return (
                            <Link 
                                key={index} 
                                to={item.path} 
                                style={{ 
                                    color: isActive ? 'white' : '#9ca3af', 
                                    textDecoration: 'none', 
                                    padding: '12px 15px', 
                                    backgroundColor: isActive ? '#3b82f6' : 'transparent', 
                                    borderRadius: '8px',
                                    fontWeight: isActive ? 'bold' : 'normal',
                                    transition: '0.2s'
                                }}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* --- AREA KANAN (Top Bar + Konten) --- */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#f3f4f6' }}>
                
                {/* Top Bar / Navbar Atas */}
                <header style={{ backgroundColor: 'white', padding: '15px 30px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{ textAlign: 'right' }}>
                            <p style={{ margin: 0, fontWeight: 'bold', fontSize: '14px' }}>Administrator</p>
                            <p style={{ margin: 0, fontSize: '12px', color: 'gray' }}>Owner AWP</p>
                        </div>
                        <div style={{ width: '40px', height: '40px', backgroundColor: '#3b82f6', borderRadius: '50%', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                            A
                        </div>
                    </div>
                </header>

                {/* Konten Utama (Berubah-ubah sesuai menu yang diklik) */}
                <main style={{ padding: '30px', flex: 1 }}>
                    <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
                        {children}
                    </div>
                </main>

            </div>
        </div>
    );
}