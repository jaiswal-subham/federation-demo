import React, { useEffect } from "react";
import ProviderCard from "./ProviderCard";
import PdfViewer from "./PdfViewer";
import axios from "axios";

export default function App({ pdfBlob, filename, onDownload }) {

  const [providers, setProviders] = React.useState([]);


  // Your sample data
  useEffect(() => {
    (async () => {
      const providerData = await axios.get("https://64358969537112453fd91559.mockapi.io/providerDetails")
      console.log(providerData)
      setProviders(providerData.data)
    })();
  }, [])




  return (
    <> <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Provider Directory</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {providers.map((p) => (
          <ProviderCard key={p.providerId} provider={p} />
        ))}
      </div>

    </div>
      <PdfViewer pdfBlob={pdfBlob} filename={filename} onDownload={onDownload} />
    </>

  );
}
