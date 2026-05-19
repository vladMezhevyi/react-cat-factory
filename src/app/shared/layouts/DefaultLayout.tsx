import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DefaultLayout() {
  return (
    <div className="flex flex-col h-screen">
      <Header />

      <main className="container mx-auto flex-1 p-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
