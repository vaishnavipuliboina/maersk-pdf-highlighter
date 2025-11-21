import React, { useState } from "react";
import PdfViewer from "./components/PdfViewer";
import SidePanel from "./components/SidePanel";
import "./index.css";

export default function App() {
  const [highlightKey, setHighlightKey] = useState(null);
  return (
    <div style={{ display: "flex", minHeight: '100vh', background: '#f3f6f9' }}>
      <PdfViewer highlightKey={highlightKey} />
      <SidePanel onClickRef={setHighlightKey} />
    </div>
  );
}
