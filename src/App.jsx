import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Menu from "./pages/Menu";
import Feedback from "./pages/Feedback";


export default function App() {
return (
<div className="flex flex-col min-h-screen bg-black text-white">
<Header />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/menu" element={<Menu />} />
<Route path="/feedback" element={<Feedback />} />
</Routes>
<Footer />
</div>
);
}