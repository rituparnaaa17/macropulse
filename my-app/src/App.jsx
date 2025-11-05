import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Toolbar from './components/Toolbar';
import AlertBar from './components/AlertBar';
import Home from './pages/Home';
import Stocks from './pages/Stocks';
import News from './pages/News';
import Portfolio from './pages/Portfolio';
import Login from './pages/Login';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-900 text-white font-inter">
          <Header />
          <Toolbar />
          <AlertBar />
          <main className="p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/stocks" element={<Stocks />} />
              <Route path="/news" element={<News />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
