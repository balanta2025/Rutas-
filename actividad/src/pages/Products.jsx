import { Link, Outlet } from 'react-router-dom';

const Products = () => {
  return (
    <div className="products-view">
      <h2>Catálogo de Productos</h2>
      <p>Selecciona una categoría para ver los artículos:</p>
      
      <div className="category-menu">
        <Link to="hombre">Ropa de Hombre</Link>
        <Link to="mujer">Ropa de Mujer</Link>
      </div>

      <div className="nested-content">
        {/* Aquí es donde se mostrará Men.jsx o Women.jsx */}
        <Outlet />
      </div>
    </div>
  );
};
export default Products;