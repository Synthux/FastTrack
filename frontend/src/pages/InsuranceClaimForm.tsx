import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Shield, Upload, CheckCircle, AlertCircle } from "lucide-react";

export function InsuranceClaimForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    orderId: "",
    claimReason: "",
    damageDescription: "",
    packageCondition: "",
    bankName: "",
    accountNumber: "",
    accountHolder: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.orderId.trim()) {
      newErrors.orderId = "Order ID is required";
    }
    if (!formData.claimReason.trim()) {
      newErrors.claimReason = "Please select a reason";
    }
    if (!formData.damageDescription.trim()) {
      newErrors.damageDescription = "Description is required";
    }
    if (files.length === 0) {
      newErrors.files = "Please upload at least one photo";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // Simulate claim submission
      navigate("/insurance-claims");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
      if (errors.files) {
        setErrors({ ...errors, files: "" });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-primary-700 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-primary-900">Submit Insurance Claim</h1>
              <p className="text-gray-600">File a claim for damaged or lost packages</p>
            </div>
          </div>
        </div>

        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Claims must be submitted within 7 days of delivery. Please provide accurate information and supporting documentation.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Claim Information</CardTitle>
            <CardDescription>Fill out the form below to start your insurance claim process</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Order Details */}
              <div>
                <h4 className="text-primary-900 mb-4">Order Details</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="orderId">Order / Tracking Number *</Label>
                    <Input
                      id="orderId"
                      value={formData.orderId}
                      onChange={(e) => setFormData({ ...formData, orderId: e.target.value })}
                      placeholder="FT-2025-XXXXXX"
                      className={errors.orderId ? "border-red-500" : ""}
                    />
                    {errors.orderId && (
                      <p className="text-red-500 mt-1">{errors.orderId}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="claimReason">Reason for Claim *</Label>
                    <select
                      id="claimReason"
                      className={`w-full border rounded-md px-3 py-2 ${errors.claimReason ? "border-red-500" : "border-gray-300"}`}
                      value={formData.claimReason}
                      onChange={(e) => setFormData({ ...formData, claimReason: e.target.value })}
                    >
                      <option value="">Select reason</option>
                      <option value="damaged">Package Damaged</option>
                      <option value="lost">Package Lost</option>
                      <option value="partial">Partial Contents Missing</option>
                      <option value="late">Significant Delay</option>
                    </select>
                    {errors.claimReason && (
                      <p className="text-red-500 mt-1">{errors.claimReason}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Damage Description */}
              <div>
                <h4 className="text-primary-900 mb-4">Damage Description</h4>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="damageDescription">Detailed Description of Issue *</Label>
                    <Textarea
                      id="damageDescription"
                      value={formData.damageDescription}
                      onChange={(e) => setFormData({ ...formData, damageDescription: e.target.value })}
                      placeholder="Please describe the damage or issue in detail..."
                      rows={5}
                      className={errors.damageDescription ? "border-red-500" : ""}
                    />
                    {errors.damageDescription && (
                      <p className="text-red-500 mt-1">{errors.damageDescription}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="packageCondition">Package Condition on Arrival</Label>
                    <Input
                      id="packageCondition"
                      value={formData.packageCondition}
                      onChange={(e) => setFormData({ ...formData, packageCondition: e.target.value })}
                      placeholder="E.g., Box was torn, wet, crushed"
                    />
                  </div>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <h4 className="text-primary-900 mb-4">Supporting Documentation</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <Label htmlFor="photos" className="cursor-pointer">
                    <div className="text-primary-900 mb-2">Upload Photos of Damage</div>
                    <p className="text-gray-600 mb-4">
                      Upload clear photos showing the package condition and damage (Max 5 files, 10MB each)
                    </p>
                    <Button type="button" variant="outline" className="mb-2">
                      Choose Files
                    </Button>
                  </Label>
                  <Input
                    id="photos"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {files.length > 0 && (
                    <div className="mt-4">
                      <p className="text-green-600">
                        <CheckCircle className="w-4 h-4 inline mr-2" />
                        {files.length} file(s) selected
                      </p>
                    </div>
                  )}
                  {errors.files && (
                    <p className="text-red-500 mt-2">{errors.files}</p>
                  )}
                </div>
              </div>

              {/* Bank Details */}
              <div>
                <h4 className="text-primary-900 mb-4">Bank Account Details (for compensation)</h4>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="bankName">Bank Name</Label>
                    <Input
                      id="bankName"
                      value={formData.bankName}
                      onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                      placeholder="E.g., Kaspi Bank"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <Input
                        id="accountNumber"
                        value={formData.accountNumber}
                        onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                        placeholder="KZ00 0000 0000 0000 0000"
                      />
                    </div>
                    <div>
                      <Label htmlFor="accountHolder">Account Holder Name</Label>
                      <Input
                        id="accountHolder"
                        value={formData.accountHolder}
                        onChange={(e) => setFormData({ ...formData, accountHolder: e.target.value })}
                        placeholder="Full name as on account"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Process Info */}
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <div>After submission, your claim will go through these steps:</div>
                    <ol className="list-decimal list-inside space-y-1 ml-2">
                      <li>Submitted - Claim received and under review</li>
                      <li>Under Review - Our team is investigating</li>
                      <li>Approved/Rejected - Decision made</li>
                      <li>Compensation Paid - If approved, payment processed</li>
                    </ol>
                  </div>
                </AlertDescription>
              </Alert>

              <div className="flex gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => navigate("/dashboard")}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-accent-600 hover:bg-accent-700">
                  Submit Claim
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
