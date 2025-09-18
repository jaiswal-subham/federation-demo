// app-b/src/PdfViewer.jsx
import React from 'react';

export default function PdfViewer({ pdfBlob, filename = 'document.pdf', onDownload }) {
  const [url, setUrl] = React.useState(null);
console.log(PdfViewer)
  React.useEffect(() => {
    if (!pdfBlob) return;
    const u = URL.createObjectURL(pdfBlob);
    setUrl(u);
    return () => {
      URL.revokeObjectURL(u);
    };
  }, [pdfBlob]);

  if (!pdfBlob) {
    return <div style={{ padding: 16 }}>No PDF uploaded yet.</div>;
  }

  const handleDownload = () => {
    if (typeof onDownload === 'function') {
      onDownload(pdfBlob, filename);
      return;
    }
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div style={{ padding: 16, border: '1px solid #ddd' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <strong>PDF Preview</strong>
        <button onClick={handleDownload}>Download</button>
      </div>
      {url && (
        <iframe title="pdf" src={url} style={{ width: '100%', height: '70vh', border: 0 }} />
      )}
    </div>
  );
}
