import { BrowserRouter, Route, Routes } from "react-router";
import "./App.css";
import { lazy, Suspense } from "react";
import DefaultLayout from "./shared/layouts/DefaultLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const Home = lazy(() => import("./features/home/Home"));
const Generator = lazy(() => import("./features/generator/Generator"));

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  );
}

export default App;
