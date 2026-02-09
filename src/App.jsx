import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import AboutUS from "./components/AboutUS";
import Footer from "./components/Footer";
import Header from "./components/Header";
function App() {
  return (
    <>
     <Header ></Header>
      <Routes>
       
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUS />} />
      </Routes>

      {/* Footer stays on all pages */}
      <Footer />
    </>
  );
}

export default App;
