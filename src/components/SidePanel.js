import React from "react";

export default function SidePanel({ onClickRef }) {
  // Render the exact text but make any occurrence of [3] clickable
  const raw = `No extraordinary or one-off items affecting EBITDA were reported in Maersk’s Q2 2025 results. 
The report explicitly notes that EBITDA improvements stemmed from operational performance—
including volume growth, cost control, and margin improvement across Ocean, Logistics & 
Services, and Terminals segments [1][2]. 

Gains or losses from asset sales, which could qualify as extraordinary items, are shown 
separately under EBIT and not included in EBITDA. The gain on sale of non-current assets 
was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect 
EBIT, not EBITDA [3].

Findings
Page 3 — Highlights Q2 2025
EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; 
no mention of extraordinary or one-off items. [1]

Page 5 — Review Q2 2025
EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary 
gains or losses included. [2]

Page 15 — Condensed Income Statement
Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately 
below EBITDA; therefore, not part of EBITDA. [3]
`;

  // helper to insert clickable [3] nodes while preserving surrounding text and line breaks
  function renderWithClickable3(text) {
    const parts = text.split('[3]');
    const nodes = [];
    parts.forEach((part, i) => {
      // preserve the original text part
      nodes.push(part);
      if (i !== parts.length - 1) {
        // insert clickable [3]
        nodes.push(
          <button
            key={`ref3-${i}`}
            onClick={() => onClickRef(3)}
            aria-label="Highlight reference 3"
            style={{
              display: 'inline',
              padding: 0,
              margin: '0 2px',
              border: 'none',
              background: 'transparent',
              color: '#2b6cb0',
              cursor: 'pointer',
              fontWeight: 600
            }}
          >
            [3]
          </button>
        );
      }
    });
    return nodes;
  }

  return (
    <div style={{ width: "50%", padding: 20, height: "100vh", overflowY: "auto", fontFamily: 'Segoe UI, Roboto, Arial, sans-serif', lineHeight: 1.45 }}>
      <div style={{ fontWeight: 700 }}>RIGHT SIDE CONTENT</div>

      <h3 style={{ marginTop: 12, marginBottom: 6 }}>Analysis</h3>

      <div style={{ whiteSpace: 'pre-wrap' }}>
        {renderWithClickable3(raw)}
      </div>

      <div style={{ marginTop: 12 }}>
        <span style={{ color: '#555' }}>Click any [3] to highlight the line on page 15</span>
      </div>
    </div>
  );
}
