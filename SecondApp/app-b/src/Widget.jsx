import React from 'react';
import App from './App';

export default function Widget({message}) {
  return (
    <div style={{padding:20, fontFamily:'Arial'}}>
      <h1>{message}</h1>
      <App></App>
    </div>
  );
}