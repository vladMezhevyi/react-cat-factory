import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./features/home/HomePage";
import GeneratorPage from "./features/generator/GeneratorPage";
import DefaultLayout from "./shared/layouts/DefaultLayout";

const root = document.getElementById("root")!;

createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route element={<DefaultLayout />}>
        <Route index element={<HomePage />} />
        <Route path="generator" element={<GeneratorPage />} />
      </Route>
    </Routes>
  </BrowserRouter>,
);
