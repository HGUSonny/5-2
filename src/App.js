import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ListPage from "./components/ListPage";
import DetailPage from "./components/DetailPage";
import CreatePage from "./components/CreatePage";
import UpdatePage from "./components/UpdatePage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/list" replace />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/detail" element={<DetailPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/update" element={<UpdatePage />} />
      </Routes>
    </Layout>
  );
}

export default App;
