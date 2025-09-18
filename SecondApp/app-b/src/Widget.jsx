import React from 'react';
import App from './App';

export default function Widget({ pdfBlob, filename, onDownload }) {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial' }}>
      <h2>App B Widget</h2>
      <App pdfBlob={pdfBlob} filename={filename} onDownload={onDownload} />
    </div>
  );
}