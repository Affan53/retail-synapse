import React from 'react';
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {Toaster} from 'react-hot-toast';
import {AuthProvider}   from './context/AuthContext';
import {CartProvider}   from './context/CartContext';
import {OrdersProvider} from './context/OrdersContext';
import {RequireAuth,RequireRole} from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';

import LandingPage        from './pages/LandingPage';
import LoginPage          from './pages/LoginPage';
import SignupPage         from './pages/SignupPage';
import OTPPage            from './pages/OTPPage';
import GoogleSuccess      from './pages/GoogleSuccess';
import {ForgotPasswordPage,ResetPasswordPage} from './pages/PasswordPages';
import ShopPage           from './pages/ShopPage';
import CartPage           from './pages/CartPage';
import PaymentPage        from './pages/PaymentPage';
import OrderSuccessPage   from './pages/OrderSuccessPage';
import OrdersPage         from './pages/OrdersPage';
import InvoicePage        from './pages/InvoicePage';
import OffersPage         from './pages/OffersPage';
import ProfilePage        from './pages/ProfilePage';
import StaffPage          from './pages/StaffPage';
import AdminDashboard     from './pages/AdminDashboard';
import AdminAnalyticsPage from './pages/AdminAnalyticsPage';
import SupplyChainPage    from './pages/SupplyChainPage';
import InventoryPage      from './pages/InventoryPage';
import AdminOffersPage    from './pages/AdminOffersPage';
import AdminAlertsPage    from './pages/AdminAlertsPage';
import AdminUsersPage     from './pages/AdminUsersPage';

export default function App(){
  return(
    <BrowserRouter>
      <AuthProvider><CartProvider><OrdersProvider>
        <Toaster position="bottom-right" toastOptions={{style:{background:'#1a1a2e',color:'#fff',borderRadius:12,fontSize:14,padding:'12px 18px',border:'1px solid rgba(99,102,241,0.3)'},success:{iconTheme:{primary:'#10B981',secondary:'#fff'}},error:{iconTheme:{primary:'#EF4444',secondary:'#fff'}}}}/>
        <Routes>
          {/* Public */}
          <Route path="/"                    element={<LandingPage/>}/>
          <Route path="/login"               element={<LoginPage/>}/>
          <Route path="/signup"              element={<SignupPage/>}/>
          <Route path="/verify-otp"          element={<OTPPage/>}/>
          <Route path="/auth/google/success" element={<GoogleSuccess/>}/>
          <Route path="/forgot-password"     element={<ForgotPasswordPage/>}/>
          <Route path="/reset-password"      element={<ResetPasswordPage/>}/>

          {/* User (all logged-in roles can access these) */}
          <Route element={<RequireAuth><AppLayout/></RequireAuth>}>
            <Route path="/shop"             element={<ShopPage/>}/>
            <Route path="/cart"             element={<CartPage/>}/>
            <Route path="/payment"          element={<PaymentPage/>}/>
            <Route path="/order-success"    element={<OrderSuccessPage/>}/>
            <Route path="/orders"           element={<OrdersPage/>}/>
            <Route path="/invoice/:orderId" element={<InvoicePage/>}/>
            <Route path="/offers"           element={<OffersPage/>}/>
            <Route path="/profile"          element={<ProfilePage/>}/>
          </Route>

          {/* Staff + Admin */}
          <Route element={<RequireRole roles={['staff','admin']}><AppLayout/></RequireRole>}>
            <Route path="/staff"         element={<StaffPage/>}/>
            <Route path="/staff/history" element={<StaffPage/>}/>
          </Route>

          {/* Admin only */}
          <Route element={<RequireRole roles={['admin']}><AppLayout/></RequireRole>}>
            <Route path="/admin"              element={<AdminDashboard/>}/>
            <Route path="/admin/analytics"    element={<AdminAnalyticsPage/>}/>
            <Route path="/admin/supply-chain" element={<SupplyChainPage/>}/>
            <Route path="/admin/inventory"    element={<InventoryPage/>}/>
            <Route path="/admin/orders"       element={<OrdersPage/>}/>
            <Route path="/admin/offers"       element={<AdminOffersPage/>}/>
            <Route path="/admin/alerts"       element={<AdminAlertsPage/>}/>
            <Route path="/admin/users"        element={<AdminUsersPage/>}/>
          </Route>

          <Route path="*" element={<Navigate to="/" replace/>}/>
        </Routes>
      </OrdersProvider></CartProvider></AuthProvider>
    </BrowserRouter>
  );
}
