import React from 'react';
import { ShopProvider, useShop } from './store/ShopContext.jsx';
import Header from './components/layout/Header.jsx';
import NavBar from './components/layout/NavBar.jsx';
import Toast from './components/layout/Toast.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import AboutView from './views/AboutView.jsx';
import ContactView from './views/ContactView.jsx';
import CatalogueView from './views/CatalogueView.jsx';
import ProductDetailView from './views/ProductDetailView.jsx';
import CustomStlView from './views/CustomStlView.jsx';
import LoginView from './views/LoginView.jsx';
import AdminView from './views/AdminView.jsx';

function AppShell() {
  const { activeTheme, activeView, selectedProduct } = useShop();

  return (
    <div className={`min-h-screen flex flex-col transition-colors ${activeTheme.bg}`}>
      <Header />
      <NavBar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <Toast />

        {activeView === 'about' && <AboutView />}

        {activeView === 'contact' && <ContactView />}

        {activeView === 'catalogue' && !selectedProduct && <CatalogueView />}

        {activeView === 'catalogue' && selectedProduct && <ProductDetailView />}

        {activeView === 'custom' && <CustomStlView />}

        {activeView === 'login' && <LoginView />}

        {activeView === 'admin' && <AdminView />}
      </main>

      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppShell />
    </ShopProvider>
  );
}
