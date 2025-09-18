// app-a/src/App.jsx
import React, { useState, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PdfUploader from './PdfUploader';

const RemoteWidgetB = React.lazy(() => import('app_b/Widget')); // App B remote
const RemoteWidgetC = React.lazy(() => import('app_c/Widget')); // App C remote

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
    <BrowserRouter>
      <div style={{ padding: 20, fontFamily: 'Arial' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h1 style={{ margin: 0 }}>App A (Shell)</h1>
          <br />

        </header>
        <nav>
          <Link to="/" style={{ marginRight: 12 }}>Home</Link>
          <Link to="/b" style={{ marginRight: 12 }}>App B</Link>
          <Link to="/c">App C</Link>
        </nav>
        <Routes>
          <Route
            path="/"
            element={
              <div>
                <h2>Upload PDF and send to App B</h2>
                <PdfUploader onPdfReady={handlePdfReady} />
                <p style={{ color: '#555' }}>After uploading, go to <Link to="/b">App B</Link> to view the PDF.</p>
              </div>
            }
          />

          <Route
            path="/b"
            element={
              <div>
                <h2>App B Widget</h2>
                <Suspense fallback={<div>Loading remote widget B…</div>}>
                  <RemoteWidgetB
                    pdfBlob={pdfBlob}
                    filename={pdfName}
                    onDownload={handleDownload}
                  />
                </Suspense>
              </div>
            }
          />

          <Route
            path="/c"
            element={
              <div>
                <h2>App C Widget</h2>
                <Suspense fallback={<div>Loading remote widget C…</div>}>
                  <RemoteWidgetC />
                </Suspense>
              </div>
            }
          />

          {/* fallback route */}
          <Route path="*" element={<div>Page not found — <Link to="/">Go home</Link></div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}