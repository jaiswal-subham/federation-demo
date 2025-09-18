// app-a/src/components/RemoteLoader.jsx
import React, { useEffect, useState } from 'react';
import { loadRemoteModule } from '../utils/remoteLoader'; // ensure you have this util

export default function RemoteLoader({ globalName, exposed, urls = [], ...forwardedProps }) {
  const [Comp, setComp] = useState(null);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let mounted = true;
    loadRemoteModule(globalName, exposed, urls)
      .then(mod => {
        if (!mounted) return;
        setComp(() => (mod && (mod.default || mod)));
      })
      .catch(e => {
        console.error('Remote load failed', e);
        setErr(e);
      });
    return () => (mounted = false);
  }, [globalName, exposed, urls]);

  if (err) return <div style={{color:'red'}}>Failed to load remote: {String(err.message)}</div>;
  if (!Comp) return <div>Loading remote...</div>;
  return <Comp {...forwardedProps} />;
}