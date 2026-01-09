import Home from "./Pages/Home";
import About from "./Pages/About/About";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Menu from "./Components/Menu/Menu";
import Footer from "./Components/Footer/Footer";

function App() {
  return (
    <div className="App">
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
