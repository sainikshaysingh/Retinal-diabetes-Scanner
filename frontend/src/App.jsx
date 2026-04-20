import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UploadScan from "./components/UploadScan";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <UploadScan />
      <Dashboard/>
      <Footer/>
    </>
  );
}
