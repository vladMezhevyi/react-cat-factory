import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function DefaultLayout() {
  return (
    <div id="default-layout">
      <Header />

      <main>
        <b>I'm default layout. Here's an outlet</b>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
