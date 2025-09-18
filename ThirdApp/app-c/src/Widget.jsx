import React from 'react';

export default function Widget() {
  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h2>App B (remote)</h2>
      <p>This UI is served by App C on port 3003.</p>
    </div>
  );
}