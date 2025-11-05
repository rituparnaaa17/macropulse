import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="text-2xl">📊</div>
        <Link to="/" className="text-xl font-bold text-blue-400">MacroPulse</Link>
      </div>
      <div className="flex gap-2">
        <Link to="/" className="px-3 py-1 bg-gray-700 rounded-full text-sm">Home</Link>
        <Link to="/stocks" className="px-3 py-1 bg-gray-700 rounded-full text-sm">Stocks</Link>
        <Link to="/news" className="px-3 py-1 bg-gray-700 rounded-full text-sm">News</Link>
        {user ? (
          <>
            <Link to="/portfolio" className="px-3 py-1 bg-gray-700 rounded-full text-sm">Portfolio</Link>
            <button onClick={logout} className="px-3 py-1 bg-gray-700 rounded-full text-sm">Logout</button>
          </>
        ) : (
          <Link to="/login" className="px-3 py-1 bg-blue-600 rounded-full text-sm">Login</Link>
        )}
      </div>
    </header>
  );
};

export default Header;
