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
import Ferrofluid from './components/ui/Ferrofluid.jsx';

function AppShell() {
  const { activeTheme, activeView, selectedProduct } = useShop();

  return (
    <div className={`relative min-h-screen flex flex-col transition-colors ${activeTheme.bg}`}>
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <Ferrofluid
          colors={['#ffffff', '#ffffff', '#ffffff']}
          spikeHeight={1}
          sharpness={2.5}
          tilt={48}
          magnets={2}
          mouseInteraction
          clickPulse
          brightness={1}
          scale={1.6}
          turbulence={1}
          fluidity={0.5}
          speed={0.5}
          magnetism={1}
          variation={0}
          flowDirection="down"
          mouseStrength={1}
          mouseRadius={0.22}
          intro
          lightMode={false}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col">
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
