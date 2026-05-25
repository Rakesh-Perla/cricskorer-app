import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Score from "./pages/Score";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/score" element={<Score />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}