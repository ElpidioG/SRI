# SRI · Information Retrieval System

**Live demo:** [elpidiom-sri.vercel.app](https://elpidiom-sri.vercel.app/)

The front end of a document platform (SRI is short for *Sistema de Recuperación de Información*, information retrieval system). You can sign up, log in, upload articles and browse the catalog by topic. The interface is in Spanish.

![SRI home page](docs/home.png)

![SRI archive with search, filters and word statistics](docs/archive.png)

## Features

- Sign-up and login forms
- Upload articles with title, topic, subtopic, date, cover image and link
- Browse the archive and filter documents by topic or date
- Keyword search that counts how many times the word appears across documents
- Word statistics for each document: total words, distinct words and the most repeated word
- Contact form and shared modal component
- Sample documents load from mock data, so the demo works without a backend

**Stack:** React 18 · React Router 6 · CSS Modules · Vercel

## Run locally

```bash
git clone https://github.com/ElpidioG/SRI.git
cd SRI
npm install
npm start
```

Open http://localhost:3000.

## Project structure

```
src/components/
  AgregarDocumentos/   upload flow
  Archivero/           archive list and document cards
  Base/                header, body, contact
  Usuario/             login and registration
  UI/                  modal and form styles
src/data/mockData.js   sample documents
```

## Author

**Elpidio Marquez** · [Portfolio](https://elpidiomarquez.com/) · [LinkedIn](https://www.linkedin.com/in/elpidio-guillermo-marquez-166bb3241/) · [GitHub](https://github.com/ElpidioG)
