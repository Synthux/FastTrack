import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";

// User Pages
import { Home } from "./pages/Home";
import { Register } from "./pages/Register";
import { Login } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard";
import { CreateOrder } from "./pages/CreateOrder";
import { OrderDetails } from "./pages/OrderDetails";
import { PublicTracking } from "./pages/PublicTracking";
import { PriceCalculator } from "./pages/PriceCalculator";
import { Payments } from "./pages/Payments";
import { InsuranceClaimForm } from "./pages/InsuranceClaimForm";
import { InsuranceClaims } from "./pages/InsuranceClaims";

// Admin Pages
import { AdminLogin } from "./pages/admin/AdminLogin";
import { AdminDashboard } from "./pages/admin/AdminDashboard";
import { ManageOrders } from "./pages/admin/ManageOrders";
import { ManageCouriers } from "./pages/admin/ManageCouriers";
import { ManageTariffs } from "./pages/admin/ManageTariffs";
import { ManageUsers } from "./pages/admin/ManageUsers";
import { Reports } from "./pages/admin/Reports";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1">
          <Routes>
            {/* User Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-order" element={<CreateOrder />} />
            <Route path="/order/:id" element={<OrderDetails />} />
            <Route path="/track" element={<PublicTracking />} />
            <Route path="/calculator" element={<PriceCalculator />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/insurance-claim" element={<InsuranceClaimForm />} />
            <Route path="/insurance-claims" element={<InsuranceClaims />} />

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<ManageOrders />} />
            <Route path="/admin/couriers" element={<ManageCouriers />} />
            <Route path="/admin/tariffs" element={<ManageTariffs />} />
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/reports" element={<Reports />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
