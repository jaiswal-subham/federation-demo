import React, { useState, Suspense } from 'react';
import PdfUploader from './PdfUploader';

const RemoteWidget = React.lazy(() => import('app_b/Widget')); // import only Widget

export default function App() {
  const [pdfBlob, setPdfBlob] = useState(null);
  const [pdfName, setPdfName] = useState('document.pdf');

  const handlePdfReady = (blob, filename) => {
    setPdfBlob(blob);
    setPdfName(filename || 'document.pdf');
  };

  const handleDownload = (blob, filename = 'download.pdf') => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>App A (Shell)</h1>
      <PdfUploader onPdfReady={handlePdfReady} />

      <Suspense fallback={<div>Loading remote widget…</div>}>
        <RemoteWidget
          pdfBlob={pdfBlob}
          filename={pdfName}
          onDownload={handleDownload}
        />
      </Suspense>
    </div>
  );
}