import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './componentes/Navbar';
import Header from './componentes/Header';
import Footer from './componentes/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Men from './pages/Men';
import Women from './pages/Women';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <Header />
      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacto" element={<Contact />} />
          
          {/* RUTA PADRE: Se abre con ">" para poder meter hijos dentro */}
<Route path="/productos" element={<Products />}>
  
  {/* RUTAS HIJAS: Aquí es donde van hombre y mujer */}
  <Route path="hombre" element={<Men />} />
  <Route path="mujer" element={<Women />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}