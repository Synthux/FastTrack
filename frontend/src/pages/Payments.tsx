import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { CreditCard, Download, Search, Filter, CheckCircle, Clock, XCircle } from "lucide-react";

export function Payments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const payments = [
    {
      id: "PAY-2025-001234",
      orderId: "FT-2025-001234",
      date: "2025-11-22",
      amount: 3500,
      method: "Card",
      status: "paid",
    },
    {
      id: "PAY-2025-001198",
      orderId: "FT-2025-001198",
      date: "2025-11-20",
      amount: 4500,
      method: "Kaspi Pay",
      status: "paid",
    },
    {
      id: "PAY-2025-001145",
      orderId: "FT-2025-001145",
      date: "2025-11-18",
      amount: 2500,
      method: "Cash",
      status: "pending",
    },
    {
      id: "PAY-2025-001087",
      orderId: "FT-2025-001087",
      date: "2025-11-15",
      amount: 5200,
      method: "Card",
      status: "paid",
    },
    {
      id: "PAY-2025-000956",
      orderId: "FT-2025-000956",
      date: "2025-11-10",
      amount: 3200,
      method: "Card",
      status: "failed",
    },
  ];

  const stats = [
    { label: "Total Paid", value: "15,700 KZT", icon: CheckCircle, color: "text-green-600" },
    { label: "Pending", value: "2,500 KZT", icon: Clock, color: "text-yellow-600" },
    { label: "Failed", value: "3,200 KZT", icon: XCircle, color: "text-red-600" },
    { label: "This Month", value: "11,700 KZT", icon: CreditCard, color: "text-primary-600" },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      paid: { label: "Paid", className: "bg-green-500 text-white" },
      pending: { label: "Pending", className: "bg-yellow-500 text-white" },
      failed: { label: "Failed", className: "bg-red-500 text-white" },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payment.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || payment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-primary-900 mb-2">Payments & Billing</h1>
          <p className="text-gray-600">View your payment history and manage billing</p>
        </div>

        {/* Stats */}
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

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search by payment ID or order ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Payments Table */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Complete record of all your transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Payment ID</th>
                    <th className="text-left py-3 px-4">Order ID</th>
                    <th className="text-left py-3 px-4">Date</th>
                    <th className="text-left py-3 px-4">Amount</th>
                    <th className="text-left py-3 px-4">Method</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">{payment.id}</td>
                      <td className="py-4 px-4">
                        <Link to={`/order/${payment.orderId}`} className="text-accent-600 hover:text-accent-700">
                          {payment.orderId}
                        </Link>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{payment.date}</td>
                      <td className="py-4 px-4">{payment.amount.toLocaleString()} KZT</td>
                      <td className="py-4 px-4 text-gray-600">{payment.method}</td>
                      <td className="py-4 px-4">{getStatusBadge(payment.status)}</td>
                      <td className="py-4 px-4">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Receipt
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredPayments.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-600">No payments found matching your criteria</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="mt-8 flex justify-center gap-4">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Download Statement
          </Button>
        </div>
      </div>
    </div>
  );
}
