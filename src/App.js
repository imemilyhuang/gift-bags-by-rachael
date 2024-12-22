import React from "react";
import PageWrapper from './components/PageWrapper';
import Home from './routes/Home';
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
