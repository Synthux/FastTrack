import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { BarChart3, Download, TrendingUp, Package, DollarSign } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

export function Reports() {
  const monthlyShipments = [
    { month: "Jul", orders: 450 },
    { month: "Aug", orders: 520 },
    { month: "Sep", orders: 610 },
    { month: "Oct", orders: 680 },
    { month: "Nov", orders: 750 },
  ];

  const revenueData = [
    { month: "Jul", revenue: 1250000 },
    { month: "Aug", revenue: 1450000 },
    { month: "Sep", revenue: 1680000 },
    { month: "Oct", revenue: 1890000 },
    { month: "Nov", revenue: 2100000 },
  ];

  const routeData = [
    { route: "Almaty-Astana", count: 450, name: "Almaty-Astana" },
    { route: "Almaty-Shymkent", count: 320, name: "Almaty-Shymkent" },
    { route: "Astana-Karaganda", count: 280, name: "Astana-Karaganda" },
    { route: "Shymkent-Taraz", count: 150, name: "Shymkent-Taraz" },
    { route: "Others", count: 400, name: "Others" },
  ];

  const COLORS = ["#0c4a9e", "#f97316", "#10b981", "#f59e0b", "#6366f1"];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-primary-900 mb-2">Reports & Analytics</h1>
            <p className="text-gray-600">View performance metrics and export data</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Monthly Orders</p>
                  <div className="text-primary-900">750</div>
                  <p className="text-green-600 mt-1">↑ 10.3%</p>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-primary-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Monthly Revenue</p>
                  <div className="text-green-600">2.1M KZT</div>
                  <p className="text-green-600 mt-1">↑ 11.1%</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">On-Time Rate</p>
                  <div className="text-accent-600">97.8%</div>
                  <p className="text-green-600 mt-1">↑ 0.5%</p>
                </div>
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-accent-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Avg. Delivery Time</p>
                  <div className="text-blue-600">3.2 days</div>
                  <p className="text-green-600 mt-1">↓ 0.3 days</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Shipment Volume */}
          <Card>
            <CardHeader>
              <CardTitle>Shipment Volume Over Time</CardTitle>
              <CardDescription>Monthly order trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyShipments}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="orders" fill="#0c4a9e" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue in KZT</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Popular Routes */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Most Popular Routes</CardTitle>
              <CardDescription>Distribution of deliveries by route</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={routeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {routeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Claims Statistics */}
          <Card>
            <CardHeader>
              <CardTitle>Insurance Claims Statistics</CardTitle>
              <CardDescription>Claim resolution and compensation data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 border rounded-lg">
                  <div>
                    <p className="text-gray-600">Total Claims (Nov)</p>
                    <div className="text-primary-900">12</div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Approval Rate</p>
                    <div className="text-green-600">75%</div>
                  </div>
                </div>
                <div className="flex justify-between items-center p-4 border rounded-lg">
                  <div>
                    <p className="text-gray-600">Total Compensation</p>
                    <div className="text-accent-600">325,000 KZT</div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600">Avg. Resolution Time</p>
                    <div className="text-blue-600">4.2 days</div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <p className="text-gray-600 mb-2">Claims by Reason</p>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Package Damaged</span>
                      <span>6 (50%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Package Lost</span>
                      <span>4 (33%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Partial Missing</span>
                      <span>2 (17%)</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
