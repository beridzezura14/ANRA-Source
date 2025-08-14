import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from "./pages/Home"
import CodePage from "./pages/CodePage"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/code/:id" element={<CodePage />} />
      </Routes>
    </Router>
  )
}

export default App
