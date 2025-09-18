import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

const RemoteB = React.lazy(() => import('app_b/Widget'))
const RemoteC = React.lazy(() => import('app_c/Widget'))

export default function App() {
  return (
    <BrowserRouter>
      <div style={{fontFamily:'Arial', padding:20}}>
        <h1>App A (Shell)</h1>
        <nav style={{marginBottom:12}}>
          <Link to="/b">App B</Link> | <Link to="/c">App C</Link>
        </nav>

        <Suspense fallback={<div>Loading remote...</div>}>
          <Routes>
            <Route path="/b" element={<RemoteB message="Hello from App A" />} />
            <Route path="/c" element={<RemoteC />} />
            <Route path="/" element={<div>Welcome — choose an app</div>} />
          </Routes>
        </Suspense>
      </div>
    </BrowserRouter>
  )
}
