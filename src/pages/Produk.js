import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Produk() {
  const [produk, setProduk] = useState([]);

  useEffect(() => {
  }, []);

  const navigate = useNavigate();

  function goTambahData() {
    navigate('/produk/add');
  }

  return (
    <div>
      <h2>Data Produk</h2>
      <button onClick={goTambahData}>Tambah Data</button>
      <table>
        {}
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Produk</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {}
        </tbody>
      </table>
    </div>
  );
}

export default Produk;