📄 Maersk PDF Highlighter — ReactJS Case Study

This project is built as part of a Fullstack Developer Case Study.
The goal is to create a React-based PDF reader that can highlight a specific line inside a PDF when the user clicks on a reference in the analysis panel.

🚀 Project Overview

The application displays:

✅ Left Panel

A PDF viewer that renders Maersk Q2 2025 Interim Report (maersk.pdf).

✅ Right Panel

An analysis and findings section taken from the case study.
It contains references like [1], [2], [3], where:

🔍 Clicking [3] highlights the exact text inside the PDF:
“Gain on sale of non-current assets, etc., net 25”
(from Page 15 of the report)

This meets the main requirement of the case study:
highlighting the referenced line in the actual PDF.

🛠 Tech Stack

ReactJS

React-PDF

pdfjs-dist v4

JavaScript (ES6+)

HTML / CSS

📁 Folder Structure
public/
   └── maersk.pdf

src/
   ├── components/
   │      ├── PdfViewer.js
   │      ├── SidePanel.js
   │      └── PdfHighlight.css
   ├── App.js
   ├── index.js
   └── index.css

⚙️ Installation & Setup

Clone the repository:

git clone https://github.com/vaishnavipuliboina/maersk-pdf-highlighter.git
cd maersk-pdf-highlighter


Install dependencies:

npm install


Start the project:

npm start


The app will run at:

http://localhost:3000/

🎯 Core Functionality
✔ PDF Rendering

Uses react-pdf to render the PDF with selectable text layers.

✔ Clickable Reference Highlight

The number [3] in the analysis section is clickable.

When clicked:

The viewer scrolls to the correct page

The exact PDF text is highlighted in yellow

CSS class .pdf-custom-highlight is applied to matching spans

✔ Smooth UI Layout

Two-panel layout: PDF on the left, text on the right.

✨ Screenshot (Optional)

(Add your own project screenshot here)

🎉 Deployment
Using Vercel:

Go to https://vercel.com

Import GitHub repo

Select Create React App

Deploy

Deployment auto-detects:

Build Command → npm run build

Output Directory → build

🧾 Case Study Reference

This project is based on instructions provided in the file:
Fullstack-Developer-Case-Study.pdf

The key requirement was:

Highlight “Gain on sale of non-current assets, etc.” in the PDF on click of reference [3].
