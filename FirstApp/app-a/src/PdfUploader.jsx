// app-a/src/components/PdfUploader.jsx
import React, { useState } from 'react';

export default function PdfUploader({ onPdfReady }) {
  const [name, setName] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file.');
      return;
    }
    setName(file.name);
    onPdfReady(file, file.name);
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', marginBottom: 8, fontWeight: 600 }}>Upload PDF</label>
      <input type="file" accept="application/pdf" onChange={handleFile} />
      {name && <div style={{ marginTop: 8, color: '#555' }}>Selected: {name}</div>}
    </div>
  );
}