import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Alert, AlertDescription } from "../../components/ui/alert";
import { Package, AlertCircle, Shield } from "lucide-react";
import axios from 'axios';

export function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
    
      if (!formData.email || !formData.password) {
          setError("Please enter both email and password");
          return;
      }

      try {
          const response = await axios.post('http://localhost:5000/api/admin/login', {
              email: formData.email,
              password: formData.password
          });

          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("isAdmin", "true");
          localStorage.setItem("adminEmail", formData.email);
          navigate("/admin"); // Make sure this route exists in your App.tsx

      } catch (err: any) {
          setError(err.response?.data?.message || "Access Denied");
      }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-primary-900 to-primary-700 py-12">
      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-accent-600 rounded-lg flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-white mb-2">Admin Portal</h1>
          <p className="text-primary-100">Secure access for FastTrack staff only</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>Enter your credentials to access the admin dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <Alert className="mb-6 border-accent-200 bg-accent-50">
              <Shield className="h-4 w-4 text-accent-600" />
              <AlertDescription className="text-accent-900">
                This area is restricted to authorized personnel only. All access is logged and monitored.
              </AlertDescription>
            </Alert>

            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div>
                <Label htmlFor="email">Admin Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@fasttrack.kz"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-center justify-between text-gray-600">
                <Link to="/admin/forgot-password" className="text-accent-600 hover:text-accent-700">
                  Forgot password?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-primary-700 hover:bg-primary-800">
                Login to Admin Portal
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-500">
                Need assistance? <a href="#" className="text-accent-600 hover:text-accent-700">Contact IT Support</a>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Link to="/" className="text-primary-100 hover:text-white">
            ← Back to Main Site
          </Link>
        </div>
      </div>
    </div>
  );
}
