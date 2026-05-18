import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { lazy, Suspense } from "react";
import DefaultLayout from "./shared/layouts/DefaultLayout";

const Home = lazy(() => import("./features/home/Home"));
const Generator = lazy(() => import("./features/generator/Generator"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index element={<Home />} />
            <Route path="/generator" element={<Generator />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
