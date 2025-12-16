import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Package, TruckIcon, FileText, Shield, Plus, MapPin, Clock, CheckCircle } from "lucide-react";

export function Dashboard() {
  const userEmail = localStorage.getItem("userEmail") || "user@example.com";

  const stats = [
    { label: "Active Shipments", value: 3, icon: TruckIcon, color: "text-accent-600" },
    { label: "Total Orders", value: 24, icon: Package, color: "text-primary-600" },
    { label: "Pending Payments", value: 1, icon: FileText, color: "text-yellow-600" },
    { label: "Insurance Claims", value: 0, icon: Shield, color: "text-green-600" },
  ];

  const recentOrders = [
    {
      id: "FT-2025-001234",
      status: "In Transit",
      from: "Almaty",
      to: "Astana",
      date: "2025-11-22",
      estimatedDelivery: "2025-11-25",
      statusColor: "bg-blue-500",
    },
    {
      id: "FT-2025-001198",
      status: "Out for Delivery",
      from: "Shymkent",
      to: "Almaty",
      date: "2025-11-20",
      estimatedDelivery: "2025-11-24",
      statusColor: "bg-orange-500",
    },
    {
      id: "FT-2025-001145",
      status: "Delivered",
      from: "Karaganda",
      to: "Pavlodar",
      date: "2025-11-18",
      estimatedDelivery: "2025-11-23",
      statusColor: "bg-green-500",
    },
  ];

  const activeShipments = [
    {
      id: "FT-2025-001234",
      destination: "Astana, Kazakhstan",
      currentLocation: "Kokshetau Distribution Center",
      progress: 75,
      courier: "Dias Nurlan",
    },
    {
      id: "FT-2025-001198",
      destination: "Almaty, Kazakhstan",
      currentLocation: "Almaty Delivery Hub",
      progress: 90,
      courier: "Aisha Suleimenova",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-primary-900 mb-2">Welcome Back!</h1>
          <p className="text-gray-600">{userEmail}</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/create-order" className="no-underline">
            <Button className="w-full h-auto py-6 bg-accent-600 hover:bg-accent-700 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              <span>New Delivery Order</span>
            </Button>
          </Link>
          <Link to="/track" className="no-underline">
            <Button variant="outline" className="w-full h-auto py-6 flex items-center justify-center gap-2">
              <MapPin className="w-5 h-5" />
              <span>Track Parcel</span>
            </Button>
          </Link>
          <Link to="/insurance-claim" className="no-underline">
            <Button variant="outline" className="w-full h-auto py-6 flex items-center justify-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Insurance Claim</span>
            </Button>
          </Link>
          <Link to="/payments" className="no-underline">
            <Button variant="outline" className="w-full h-auto py-6 flex items-center justify-center gap-2">
              <FileText className="w-5 h-5" />
              <span>View Payments</span>
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 mb-1">{stat.label}</p>
                    <div className={stat.color}>{stat.value}</div>
                  </div>
                  <div className={`w-12 h-12 ${stat.color.replace('text', 'bg')}/10 rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Active Shipments */}
          <Card>
            <CardHeader>
              <CardTitle>Active Shipments</CardTitle>
              <CardDescription>Track your packages in real-time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeShipments.map((shipment) => (
                  <div key={shipment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <div className="text-primary-900 mb-1">{shipment.id}</div>
                        <p className="text-gray-600">{shipment.destination}</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-700">In Transit</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span>{shipment.currentLocation}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <TruckIcon className="w-4 h-4" />
                        <span>Courier: {shipment.courier}</span>
                      </div>
                      <div className="mt-3">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-gray-900">{shipment.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-accent-600 h-2 rounded-full transition-all"
                            style={{ width: `${shipment.progress}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <Link to={`/order/${shipment.id}`}>
                      <Button variant="outline" className="w-full mt-3">
                        View Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>Your delivery history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order.id} className="border rounded-lg p-4 hover:border-accent-500 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-primary-900">{order.id}</div>
                      <Badge className={`${order.statusColor} text-white`}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-gray-600 mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>From {order.from} to {order.to}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>Est. delivery: {order.estimatedDelivery}</span>
                      </div>
                    </div>
                    <Link to={`/order/${order.id}`}>
                      <Button variant="ghost" size="sm" className="w-full">
                        Track Order
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Status Alert */}
        <Card className="mt-8 border-yellow-200 bg-yellow-50">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h4 className="text-yellow-900 mb-1">Pending Payment</h4>
                <p className="text-yellow-700 mb-3">
                  You have 1 pending payment for order FT-2025-001234. Amount: 5,400 KZT
                </p>
                <Link to="/payments">
                  <Button size="sm" className="bg-yellow-600 hover:bg-yellow-700">
                    View Payment Details
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
