import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="main-nav">
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
      </ul>
    </nav>
  );
};
export default Navbar;