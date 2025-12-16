import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Search, Filter, Download, Package, Edit } from "lucide-react";

export function ManageOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("all");

  const orders = [
    { id: "FT-2025-001298", customer: "Aibek S.", status: "picked-up", from: "Almaty", to: "Astana", courier: "Dias N.", date: "2025-11-24", payment: "paid" },
    { id: "FT-2025-001297", customer: "Mira O.", status: "in-transit", from: "Shymkent", to: "Karaganda", courier: "Aisha S.", date: "2025-11-24", payment: "paid" },
    { id: "FT-2025-001296", customer: "Nurlan K.", status: "registered", from: "Aktobe", to: "Almaty", courier: "Unassigned", date: "2025-11-23", payment: "pending" },
    { id: "FT-2025-001295", customer: "Dana M.", status: "delivered", from: "Pavlodar", to: "Semey", courier: "Nurlan K.", date: "2025-11-23", payment: "paid" },
    { id: "FT-2025-001294", customer: "Askar T.", status: "out-for-delivery", from: "Astana", to: "Kokshetau", courier: "Mira O.", date: "2025-11-22", payment: "paid" },
    { id: "FT-2025-001293", customer: "Zhanna I.", status: "in-transit", from: "Almaty", to: "Shymkent", courier: "Damir A.", date: "2025-11-22", payment: "paid" },
    { id: "FT-2025-001292", customer: "Bauyrzhan K.", status: "registered", from: "Karaganda", to: "Astana", courier: "Unassigned", date: "2025-11-22", payment: "failed" },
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

  const getPaymentBadge = (status: string) => {
    const config: Record<string, { label: string; className: string }> = {
      "paid": { label: "Paid", className: "bg-green-500 text-white" },
      "pending": { label: "Pending", className: "bg-yellow-500 text-white" },
      "failed": { label: "Failed", className: "bg-red-500 text-white" },
    };
    const statusConfig = config[status] || config.pending;
    return <Badge className={statusConfig.className}>{statusConfig.label}</Badge>;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || order.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-primary-900 mb-2">Manage Orders</h1>
            <p className="text-gray-600">View and update delivery order status</p>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search by order ID or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="registered">Registered</SelectItem>
                  <SelectItem value="picked-up">Picked Up</SelectItem>
                  <SelectItem value="in-transit">In Transit</SelectItem>
                  <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                  <SelectItem value="delivered">Delivered</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterDate} onValueChange={setFilterDate}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Orders ({filteredOrders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Customer</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Route</th>
                    <th className="text-left py-3 px-4">Courier</th>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-left py-3 px-4">Payment</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <Link to={`/order/${order.id}`} className="text-accent-600 hover:text-accent-700">
                          {order.id}
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-gray-900">{order.customer}</td>
                      <td className="py-4 px-4">{getStatusBadge(order.status)}</td>
                      <td className="py-4 px-4 text-gray-600">{order.from} → {order.to}</td>
                      <td className="py-4 px-4 text-gray-600">{order.courier}</td>
                      <td className="py-4 px-4 text-gray-600">{order.date}</td>
                      <td className="py-4 px-4">{getPaymentBadge(order.payment)}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Select defaultValue={order.status}>
                            <SelectTrigger className="h-8 w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="registered">Registered</SelectItem>
                              <SelectItem value="picked-up">Picked Up</SelectItem>
                              <SelectItem value="in-transit">In Transit</SelectItem>
                              <SelectItem value="out-for-delivery">Out for Delivery</SelectItem>
                              <SelectItem value="delivered">Delivered</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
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
