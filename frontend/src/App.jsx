import { Routes, Route } from 'react-router-dom';

import LandingLayout from './layouts/LandingLayout';

import Home from './pages/Home';
import Predict from './pages/Predict';
import Performance from './pages/Performance';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingLayout />}>
        <Route index element={<Home />} />
        <Route path="predict" element={<Predict />} />
        <Route path="performance" element={<Performance />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;