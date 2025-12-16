import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Package, TruckIcon, Users, DollarSign, AlertTriangle, CheckCircle, Clock, XCircle, FileText, Settings } from "lucide-react";

export function AdminDashboard() {
  const stats = [
    { label: "Total Orders", value: "2,847", change: "+12%", icon: Package, color: "text-primary-600", bgColor: "bg-primary-100" },
    { label: "In Transit", value: "423", change: "+8%", icon: TruckIcon, color: "text-blue-600", bgColor: "bg-blue-100" },
    { label: "Delivered Today", value: "156", change: "+24%", icon: CheckCircle, color: "text-green-600", bgColor: "bg-green-100" },
    { label: "Active Couriers", value: "87", change: "+3%", icon: Users, color: "text-accent-600", bgColor: "bg-accent-100" },
    { label: "Revenue (Month)", value: "8.4M KZT", change: "+18%", icon: DollarSign, color: "text-green-600", bgColor: "bg-green-100" },
    { label: "Pending Claims", value: "12", change: "-5%", icon: AlertTriangle, color: "text-yellow-600", bgColor: "bg-yellow-100" },
    { label: "Failed Payments", value: "8", change: "0%", icon: XCircle, color: "text-red-600", bgColor: "bg-red-100" },
    { label: "Delayed Shipments", value: "23", change: "+2%", icon: Clock, color: "text-orange-600", bgColor: "bg-orange-100" },
  ];

  const recentOrders = [
    { id: "FT-2025-001298", status: "picked-up", from: "Almaty", to: "Astana", courier: "Dias N.", priority: false },
    { id: "FT-2025-001297", status: "in-transit", from: "Shymkent", to: "Karaganda", courier: "Aisha S.", priority: true },
    { id: "FT-2025-001296", status: "registered", from: "Aktobe", to: "Almaty", courier: "Unassigned", priority: false },
    { id: "FT-2025-001295", status: "delivered", from: "Pavlodar", to: "Semey", courier: "Nurlan K.", priority: false },
    { id: "FT-2025-001294", status: "out-for-delivery", from: "Astana", to: "Kokshetau", courier: "Mira O.", priority: true },
  ];

  const alerts = [
    { type: "warning", message: "23 shipments are delayed by more than 24 hours", action: "Review Orders", link: "/admin/orders" },
    { type: "error", message: "8 payments have failed and require attention", action: "View Payments", link: "/admin/orders" },
    { type: "info", message: "12 insurance claims are pending review", action: "Review Claims", link: "/admin/orders" },
  ];

  const quickActions = [
    { label: "Manage Orders", icon: Package, link: "/admin/orders", color: "bg-primary-700 hover:bg-primary-800" },
    { label: "Manage Couriers", icon: TruckIcon, link: "/admin/couriers", color: "bg-accent-600 hover:bg-accent-700" },
    { label: "Manage Tariffs", icon: DollarSign, link: "/admin/tariffs", color: "bg-green-600 hover:bg-green-700" },
    { label: "Manage Users", icon: Users, link: "/admin/users", color: "bg-blue-600 hover:bg-blue-700" },
    { label: "View Reports", icon: FileText, link: "/admin/reports", color: "bg-purple-600 hover:bg-purple-700" },
    { label: "Settings", icon: Settings, link: "/admin/settings", color: "bg-gray-700 hover:bg-gray-800" },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { label: string; className: string }> = {
      "registered": { label: "Registered", className: "bg-gray-500 text-white" },
      "picked-up": { label: "Picked Up", className: "bg-blue-500 text-white" },
      "in-transit": { label: "In Transit", className: "bg-blue-600 text-white" },
      "out-for-delivery": { label: "Out for Delivery", className: "bg-orange-500 text-white" },
      "delivered": { label: "Delivered", className: "bg-green-500 text-white" },
    };
    const config = statusConfig[status] || statusConfig.registered;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-primary-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of FastTrack operations</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1">{stat.label}</p>
                    <div className={stat.color}>{stat.value}</div>
                    <p className="text-gray-500 mt-1">{stat.change} from last month</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Alerts */}
        {alerts.length > 0 && (
          <div className="mb-8 space-y-3">
            {alerts.map((alert, index) => (
              <Card key={index} className={`border-l-4 ${
                alert.type === "error" ? "border-red-500 bg-red-50" :
                alert.type === "warning" ? "border-yellow-500 bg-yellow-50" :
                "border-blue-500 bg-blue-50"
              }`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`w-5 h-5 ${
                        alert.type === "error" ? "text-red-600" :
                        alert.type === "warning" ? "text-yellow-600" :
                        "text-blue-600"
                      }`} />
                      <span className="text-gray-900">{alert.message}</span>
                    </div>
                    <Link to={alert.link}>
                      <Button variant="outline" size="sm">
                        {alert.action}
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-primary-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {quickActions.map((action, index) => (
              <Link key={index} to={action.link} className="no-underline">
                <Button className={`w-full h-auto py-6 flex flex-col gap-2 ${action.color}`}>
                  <action.icon className="w-6 h-6" />
                  <span className="text-center">{action.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Recent Orders</CardTitle>
              <Link to="/admin/orders">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Route</th>
                    <th className="text-left py-3 px-4">Courier</th>
                    <th className="text-left py-3 px-4">Priority</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <Link to={`/order/${order.id}`} className="text-accent-600 hover:text-accent-700">
                          {order.id}
                        </Link>
                      </td>
                      <td className="py-4 px-4">{getStatusBadge(order.status)}</td>
                      <td className="py-4 px-4 text-gray-600">{order.from} → {order.to}</td>
                      <td className="py-4 px-4 text-gray-600">{order.courier}</td>
                      <td className="py-4 px-4">
                        {order.priority && <Badge className="bg-red-500 text-white">Priority</Badge>}
                      </td>
                      <td className="py-4 px-4">
                        <Button variant="ghost" size="sm">Manage</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
