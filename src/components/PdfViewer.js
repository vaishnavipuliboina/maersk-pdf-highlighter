import React, { useEffect, useState, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "./PdfHighlight.css";

// Use a CDN worker for Create React App (import.meta.url isn't supported by react-scripts)
// This uses the pdfjs version bundled with react-pdf/pdfjs to load a matching worker.
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfViewer({ highlightKey }) {
  const [numPages, setNumPages] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]); // { el, page }
  const [currentResult, setCurrentResult] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const containerRef = useRef(null);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  useEffect(() => {
    // Only respond when reference 3 was requested
    if (!highlightKey || highlightKey !== 3) return;

    setTimeout(() => {
      const targets = [
        "Gain on sale of non-current assets, etc., net 25",
        "Gain on sale of non-current assets, etc.",
        "Gain on sale of non-current assets USD 25 m",
        "Gain on sale of non-current assets"
      ];

      // clear previous highlights
      document.querySelectorAll(".pdf-custom-highlight")
        .forEach(s => s.classList.remove("pdf-custom-highlight"));

      const textLayers = document.querySelectorAll(".react-pdf__Page__textContent");
      let found = false;

      // First pass: simple per-span includes
      textLayers.forEach(layer => {
        Array.from(layer.childNodes).forEach(span => {
          const text = (span.innerText || "").trim();
          for (const t of targets) {
            if (text.includes(t)) {
              span.classList.add("pdf-custom-highlight");
              const page = span.closest('.react-pdf__Page');
              if (page) page.scrollIntoView({ behavior: 'smooth', block: 'center' });
              else span.scrollIntoView({ behavior: 'smooth', block: 'center' });
              found = true;
              return;
            }
          }
        });
      });

      // Second pass: page-level search when the text might be split across spans
      if (!found) {
        for (const layer of textLayers) {
          const full = layer.innerText || '';
          for (const t of targets) {
            const idx = full.indexOf(t);
            if (idx !== -1) {
              // find the span containing the start index
              let cum = 0;
              for (const span of Array.from(layer.childNodes)) {
                const txt = span.innerText || '';
                const nextCum = cum + txt.length;
                if (idx >= cum && idx < nextCum) {
                  span.classList.add('pdf-custom-highlight');
                  const page = span.closest('.react-pdf__Page');
                  if (page) page.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  else span.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  found = true;
                  break;
                }
                cum = nextCum;
              }
            }
            if (found) break;
          }
          if (found) break;
        }
      }
    }, 800);
  }, [highlightKey]);

  // handle simple ref navigation: 1 -> page 3, 2 -> page 5
  useEffect(() => {
    if (!highlightKey) return;
    if (highlightKey === 1) {
      // jump to page 3
      const pageEl = document.querySelector(`.react-pdf__Page[data-page-number="3"]`)
        || Array.from(document.querySelectorAll('.react-pdf__Page'))[2];
      if (pageEl) pageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // clear any previous highlights
      document.querySelectorAll('.pdf-custom-highlight').forEach(e => e.classList.remove('pdf-custom-highlight'));
    } else if (highlightKey === 2) {
      // jump to page 5
      const pageEl = document.querySelector(`.react-pdf__Page[data-page-number="5"]`)
        || Array.from(document.querySelectorAll('.react-pdf__Page'))[4];
      if (pageEl) pageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.querySelectorAll('.pdf-custom-highlight').forEach(e => e.classList.remove('pdf-custom-highlight'));
    }
  }, [highlightKey]);

  // detect which page is currently visible using IntersectionObserver
  useEffect(() => {
    const observerOptions = { root: containerRef.current, rootMargin: '0px', threshold: 0.5 };
    const pages = () => Array.from(document.querySelectorAll('.react-pdf__Page'));
    if (!containerRef.current) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const pageNum = parseInt(entry.target.getAttribute('data-page-number') || entry.target.dataset?.pageNumber || '0', 10);
          if (pageNum) setCurrentPage(pageNum);
        }
      });
    }, observerOptions);

    const pageEls = pages();
    pageEls.forEach(p => obs.observe(p));
    return () => obs.disconnect();
  }, [numPages]);

  // search function: scans text layers for matches and highlights spans
  function runSearch(q) {
    clearSearchHighlights();
    if (!q) {
      setResults([]);
      setCurrentResult(0);
      return;
    }
    const term = q.trim().toLowerCase();
    const textLayers = Array.from(document.querySelectorAll('.react-pdf__Page__textContent'));
    const found = [];
    textLayers.forEach(layer => {
      const pageEl = layer.closest('.react-pdf__Page');
      const pageNum = parseInt(pageEl?.getAttribute('data-page-number') || pageEl?.dataset?.pageNumber || '0', 10) || 0;
      Array.from(layer.childNodes).forEach(span => {
        const text = (span.innerText || '').toLowerCase();
        if (term && text.includes(term)) {
          span.classList.add('pdf-custom-search-highlight');
          found.push({ el: span, page: pageNum });
        }
      });
    });
    setResults(found);
    setCurrentResult(found.length ? 0 : 0);
    // if found, scroll to first
    if (found.length) {
      const first = found[0].el;
      const page = first.closest('.react-pdf__Page');
      if (page) page.scrollIntoView({ behavior: 'smooth', block: 'center' });
      else first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  function clearSearchHighlights() {
    document.querySelectorAll('.pdf-custom-search-highlight').forEach(e => e.classList.remove('pdf-custom-search-highlight'));
  }

  function goToResult(index) {
    if (!results || !results.length) return;
    const idx = ((index % results.length) + results.length) % results.length;
    const item = results[idx];
    if (!item) return;
    setCurrentResult(idx);
    const page = item.el.closest('.react-pdf__Page');
    if (page) page.scrollIntoView({ behavior: 'smooth', block: 'center' });
    item.el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // add a temporary pulse class for visibility
    item.el.classList.add('pdf-custom-search-current');
    setTimeout(() => item.el.classList.remove('pdf-custom-search-current'), 1500);
  }

  return (
    <div style={{ width: "50%", height: "100vh", overflowY: "auto", borderRight: "1px solid #aaa", background: '#e9eef6' }} ref={containerRef}>
      <div className="pdf-toolbar">
        <div className="pdf-toolbar-left">
          <input
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') runSearch(searchTerm); }}
            placeholder="Search in document..."
            aria-label="Search in document"
            className="pdf-search-input"
          />
          <button className="pdf-btn" onClick={() => runSearch(searchTerm)}>Search</button>
          <button className="pdf-btn" onClick={() => { if (results.length) goToResult(currentResult - 1); }}>&lt;</button>
          <button className="pdf-btn" onClick={() => { if (results.length) goToResult(currentResult + 1); }}>&gt;</button>
          <button className="pdf-btn" onClick={() => { setSearchTerm(''); setResults([]); setCurrentResult(0); clearSearchHighlights(); }}>Clear</button>
        </div>
        <div className="pdf-toolbar-right">
          <div className="pdf-page-indicator">Page {currentPage}{numPages ? ` / ${numPages}` : ''}</div>
          <div className="pdf-search-count">{results.length ? `${results.length} result(s)` : ''}</div>
        </div>
      </div>

      <Document
        file={process.env.PUBLIC_URL + "/maersk.pdf"}
        onLoadSuccess={onDocumentLoadSuccess}
        loading={<div style={{ padding: 20 }}>Loading PDF…</div>}
      >
        {Array.from(new Array(numPages || 0), (_, idx) => (
          <Page
            key={idx}
            pageNumber={idx + 1}
            renderTextLayer
            renderAnnotationLayer={false}
          />
        ))}
      </Document>
      <div style={{ padding: 10, fontSize: 13, color: '#444' }}>
        {results.length ? (
          <div>Found on pages: {Array.from(new Set(results.map(r => r.page))).sort((a,b)=>a-b).map(p => (
            <button key={p} className="pdf-page-link" onClick={() => {
              const item = results.find(r => r.page === p);
              if (item) {
                const pageEl = item.el.closest('.react-pdf__Page');
                if (pageEl) pageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}>{p}</button>
          ))}</div>
        ) : null}
      </div>
    </div>
  );
}
