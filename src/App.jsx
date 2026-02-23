import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./assets/components/Home";
import About from "./assets/components/About";
import Services from "./assets/components/Services";
import Contact from "./assets/components/Contact";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/services" element={<Services />} />
        <Route exact path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
