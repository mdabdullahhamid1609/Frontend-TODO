
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";

import Home from './Pages/Home';
import Login from "./Pages/Login";
import Signup from "./Pages/signup";
import ItemDisplay from './Pages/ItemDisplay';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/item/:id" element={<ItemDisplay />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
