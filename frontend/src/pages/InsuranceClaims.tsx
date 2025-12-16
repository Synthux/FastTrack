import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Shield, Plus, Search, Filter, FileText } from "lucide-react";

export function InsuranceClaims() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const claims = [
    {
      id: "IC-2025-0045",
      orderId: "FT-2025-001087",
      reason: "Package Damaged",
      status: "approved",
      submittedDate: "2025-11-18",
      compensation: 45000,
      description: "Box was crushed during transit, electronics damaged",
    },
    {
      id: "IC-2025-0042",
      orderId: "FT-2025-000956",
      reason: "Package Lost",
      status: "under-review",
      submittedDate: "2025-11-15",
      compensation: 0,
      description: "Package not delivered, marked as lost",
    },
    {
      id: "IC-2025-0038",
      orderId: "FT-2025-000823",
      reason: "Partial Contents Missing",
      status: "rejected",
      submittedDate: "2025-11-10",
      compensation: 0,
      description: "Claims insufficient evidence of missing items",
    },
    {
      id: "IC-2025-0021",
      orderId: "FT-2025-000654",
      reason: "Package Damaged",
      status: "approved",
      submittedDate: "2025-10-28",
      compensation: 28000,
      description: "Water damage to package contents",
    },
  ];

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      "submitted": { label: "Submitted", className: "bg-blue-500 text-white" },
      "under-review": { label: "Under Review", className: "bg-yellow-500 text-white" },
      "approved": { label: "Approved", className: "bg-green-500 text-white" },
      "rejected": { label: "Rejected", className: "bg-red-500 text-white" },
      "paid": { label: "Paid", className: "bg-green-600 text-white" },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.submitted;
    return <Badge className={config.className}>{config.label}</Badge>;
  };

  const filteredClaims = claims.filter(claim => {
    const matchesSearch = claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         claim.orderId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || claim.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: claims.length,
    approved: claims.filter(c => c.status === "approved").length,
    pending: claims.filter(c => c.status === "under-review" || c.status === "submitted").length,
    totalCompensation: claims.filter(c => c.status === "approved").reduce((sum, c) => sum + c.compensation, 0),
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-primary-900 mb-2">Insurance Claims</h1>
            <p className="text-gray-600">Manage and track your insurance claims</p>
          </div>
          <Link to="/insurance-claim">
            <Button className="bg-accent-600 hover:bg-accent-700">
              <Plus className="w-4 h-4 mr-2" />
              New Claim
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total Claims</p>
                  <div className="text-primary-900">{stats.total}</div>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Approved</p>
                  <div className="text-green-600">{stats.approved}</div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Pending</p>
                  <div className="text-yellow-600">{stats.pending}</div>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Compensation</p>
                  <div className="text-accent-600">{stats.totalCompensation.toLocaleString()} KZT</div>
                </div>
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search by claim ID or order ID..."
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
                  <SelectItem value="submitted">Submitted</SelectItem>
                  <SelectItem value="under-review">Under Review</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Claims List */}
        <div className="space-y-4">
          {filteredClaims.map((claim) => (
            <Card key={claim.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="text-primary-900">{claim.id}</div>
                      {getStatusBadge(claim.status)}
                    </div>
                    <div className="flex items-center gap-4 text-gray-600">
                      <span>Order: <Link to={`/order/${claim.orderId}`} className="text-accent-600 hover:text-accent-700">{claim.orderId}</Link></span>
                      <span>•</span>
                      <span>Submitted: {claim.submittedDate}</span>
                    </div>
                  </div>
                  {claim.compensation > 0 && (
                    <div className="text-right">
                      <div className="text-gray-600 mb-1">Compensation</div>
                      <div className="text-green-600">{claim.compensation.toLocaleString()} KZT</div>
                    </div>
                  )}
                </div>

                <div className="mb-4">
                  <div className="text-gray-600 mb-1">Reason</div>
                  <div className="text-gray-900">{claim.reason}</div>
                </div>

                <div className="mb-4">
                  <div className="text-gray-600 mb-1">Description</div>
                  <p className="text-gray-700">{claim.description}</p>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                  {claim.status === "under-review" && (
                    <Button variant="outline" size="sm">
                      Upload Additional Docs
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredClaims.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="text-primary-900 mb-2">No Claims Found</h4>
              <p className="text-gray-600 mb-6">
                {searchTerm || filterStatus !== "all" 
                  ? "No claims match your search criteria" 
                  : "You haven't submitted any insurance claims yet"}
              </p>
              <Link to="/insurance-claim">
                <Button className="bg-accent-600 hover:bg-accent-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Submit Your First Claim
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
