import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import HomePage from './pages/customer/HomePage';
import AdminDashboard from './pages/admin/AdminDashboard'; 
import CheckoutPage from './pages/customer/CheckoutPage';
import LoginPage from './pages/auth/LoginPage';
import FavoritesPage from './pages/customer/FavoritesPage';
import AboutPage from './pages/customer/AboutPage'; // 1. IMPORTAÇÃO QUE ESTAVA FALTANDO

export default function App() {
  const [view, setView] = useState<'store' | 'login' | 'admin' | 'checkout' | 'favorites' | 'about'>('store');
  const [books, setBooks] = useState<any[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <CartProvider>
        {/* HOME PAGE */}
        {view === 'store' && (
          <HomePage 
            books={books} 
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            favorites={favorites}
            setFavorites={setFavorites}
            onGoToLogin={() => setView('login')} 
            onGoToCheckout={() => setView('checkout')}
            onGoToFavorites={() => setView('favorites')}
            onGoToAbout={() => setView('about')} // 2. FUNÇÃO PARA ABRIR O SOBRE NÓS
          />
        )}
        
        {/* CHECKOUT PAGE */}
        {view === 'checkout' && <CheckoutPage onBack={() => setView('store')} darkMode={darkMode} />}

        {/* ABOUT PAGE */}
        {view === 'about' && (
          <AboutPage onBack={() => setView('store')} darkMode={darkMode} />
        )}

        {/* FAVORITES PAGE */}
        {view === 'favorites' && (
          <FavoritesPage 
            books={books}
            favorites={favorites}
            setFavorites={setFavorites}
            darkMode={darkMode}
            onBack={() => setView('store')} 
          />
        )}

        {/* LOGIN PAGE */}
        {view === 'login' && (
          <LoginPage 
            onLogin={(res: any) => setView(res)} 
            onBack={() => setView('store')} 
            darkMode={darkMode} 
          />
        )}
        
        {/* ADMIN DASHBOARD */}
        {view === 'admin' && (
          <AdminDashboard 
            books={books} 
            setBooks={setBooks} 
            onLogout={() => setView('store')} 
          />
        )}
      </CartProvider>
    </div>
  );
}