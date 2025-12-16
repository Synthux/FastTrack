import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent } from "../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import { CheckCircle, Package, MapPin, CreditCard, Clock, Shield } from "lucide-react";

export function CreateOrder() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Addresses
    senderName: "",
    senderPhone: "",
    senderAddress: "",
    senderCity: "Almaty",
    receiverName: "",
    receiverPhone: "",
    receiverAddress: "",
    receiverCity: "Astana",
    // Step 2: Package Details
    weight: "",
    length: "",
    width: "",
    height: "",
    description: "",
    insurance: false,
    insuranceValue: "",
    // Step 3: Delivery Options
    deliverySpeed: "standard",
    // Step 4: Payment
    paymentMethod: "card",
  });

  const cities = [
    "Almaty", "Astana", "Shymkent", "Karaganda", "Aktobe", "Taraz", "Pavlodar", 
    "Ust-Kamenogorsk", "Semey", "Atyrau", "Kostanay", "Kyzylorda"
  ];

  const deliveryOptions = [
    { id: "standard", name: "Standard Delivery", time: "3-5 business days", price: 2500 },
    { id: "express", name: "Express Delivery", time: "1-2 business days", price: 4500 },
    { id: "same-day", name: "Same Day Delivery", time: "Within 24 hours", price: 7500 },
  ];

  const calculatePrice = () => {
    const basePrice = deliveryOptions.find(opt => opt.id === formData.deliverySpeed)?.price || 2500;
    const weight = parseFloat(formData.weight) || 0;
    const weightSurcharge = weight > 5 ? (weight - 5) * 200 : 0;
    const insuranceFee = formData.insurance ? parseFloat(formData.insuranceValue || "0") * 0.02 : 0;
    return basePrice + weightSurcharge + insuranceFee;
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const trackingNumber = `FT-2025-${Math.floor(Math.random() * 900000 + 100000)}`;
    localStorage.setItem("lastTrackingNumber", trackingNumber);
    navigate(`/order/${trackingNumber}`);
  };

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-primary-900 mb-2">Create Delivery Order</h1>
          <p className="text-gray-600">Fill in the details to ship your package</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((stepNum) => (
              <div key={stepNum} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                      step >= stepNum
                        ? "bg-accent-600 text-white"
                        : "bg-gray-300 text-gray-600"
                    }`}
                  >
                    {step > stepNum ? <CheckCircle className="w-5 h-5" /> : stepNum}
                  </div>
                  <span className={`mt-2 ${step >= stepNum ? "text-accent-600" : "text-gray-600"}`}>
                    Step {stepNum}
                  </span>
                </div>
                {stepNum < 4 && (
                  <div
                    className={`h-1 flex-1 mx-2 ${
                      step > stepNum ? "bg-accent-600" : "bg-gray-300"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardContent className="p-6">
            {/* Step 1: Addresses */}
            {step === 1 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <MapPin className="w-6 h-6 text-accent-600" />
                  <h2>Sender & Receiver Information</h2>
                </div>

                <div className="space-y-6">
                  <div className="border-b pb-6">
                    <h3 className="mb-4">Sender Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="senderName">Full Name *</Label>
                        <Input
                          id="senderName"
                          value={formData.senderName}
                          onChange={(e) => updateFormData("senderName", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="senderPhone">Phone Number *</Label>
                        <Input
                          id="senderPhone"
                          type="tel"
                          value={formData.senderPhone}
                          onChange={(e) => updateFormData("senderPhone", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="senderCity">City *</Label>
                        <select
                          id="senderCity"
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                          value={formData.senderCity}
                          onChange={(e) => updateFormData("senderCity", e.target.value)}
                        >
                          {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="senderAddress">Address *</Label>
                        <Input
                          id="senderAddress"
                          value={formData.senderAddress}
                          onChange={(e) => updateFormData("senderAddress", e.target.value)}
                          placeholder="Street, Building, Apartment"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-4">Receiver Details</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="receiverName">Full Name *</Label>
                        <Input
                          id="receiverName"
                          value={formData.receiverName}
                          onChange={(e) => updateFormData("receiverName", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="receiverPhone">Phone Number *</Label>
                        <Input
                          id="receiverPhone"
                          type="tel"
                          value={formData.receiverPhone}
                          onChange={(e) => updateFormData("receiverPhone", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="receiverCity">City *</Label>
                        <select
                          id="receiverCity"
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                          value={formData.receiverCity}
                          onChange={(e) => updateFormData("receiverCity", e.target.value)}
                        >
                          {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="receiverAddress">Address *</Label>
                        <Input
                          id="receiverAddress"
                          value={formData.receiverAddress}
                          onChange={(e) => updateFormData("receiverAddress", e.target.value)}
                          placeholder="Street, Building, Apartment"
                          required
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Package Details */}
            {step === 2 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Package className="w-6 h-6 text-accent-600" />
                  <h2>Package Details</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="weight">Weight (kg) *</Label>
                      <Input
                        id="weight"
                        type="number"
                        step="0.1"
                        value={formData.weight}
                        onChange={(e) => updateFormData("weight", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="length">Length (cm)</Label>
                      <Input
                        id="length"
                        type="number"
                        value={formData.length}
                        onChange={(e) => updateFormData("length", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="width">Width (cm)</Label>
                      <Input
                        id="width"
                        type="number"
                        value={formData.width}
                        onChange={(e) => updateFormData("width", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="height">Height (cm)</Label>
                      <Input
                        id="height"
                        type="number"
                        value={formData.height}
                        onChange={(e) => updateFormData("height", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Package Description</Label>
                    <Input
                      id="description"
                      value={formData.description}
                      onChange={(e) => updateFormData("description", e.target.value)}
                      placeholder="E.g., Electronics, Clothing, Documents"
                    />
                  </div>

                  <div className="border rounded-lg p-4 bg-blue-50">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="insurance"
                        checked={formData.insurance}
                        onCheckedChange={(checked) => updateFormData("insurance", checked)}
                      />
                      <div className="flex-1">
                        <Label htmlFor="insurance" className="cursor-pointer">
                          <div className="flex items-center gap-2">
                            <Shield className="w-5 h-5 text-blue-600" />
                            <span>Add Insurance Coverage</span>
                          </div>
                          <p className="text-gray-600 mt-1">
                            Protect your package against loss or damage during transit (2% of declared value)
                          </p>
                        </Label>
                        {formData.insurance && (
                          <div className="mt-3">
                            <Label htmlFor="insuranceValue">Declared Value (KZT)</Label>
                            <Input
                              id="insuranceValue"
                              type="number"
                              value={formData.insuranceValue}
                              onChange={(e) => updateFormData("insuranceValue", e.target.value)}
                              placeholder="Enter package value"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Delivery Options */}
            {step === 3 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Clock className="w-6 h-6 text-accent-600" />
                  <h2>Choose Delivery Speed</h2>
                </div>

                <RadioGroup value={formData.deliverySpeed} onValueChange={(value) => updateFormData("deliverySpeed", value)}>
                  <div className="space-y-4">
                    {deliveryOptions.map((option) => (
                      <div
                        key={option.id}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          formData.deliverySpeed === option.id
                            ? "border-accent-600 bg-accent-50"
                            : "border-gray-300 hover:border-accent-300"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <RadioGroupItem value={option.id} id={option.id} />
                          <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="text-primary-900 mb-1">{option.name}</div>
                                <p className="text-gray-600">{option.time}</p>
                              </div>
                              <div className="text-accent-600">{option.price.toLocaleString()} KZT</div>
                            </div>
                          </Label>
                        </div>
                      </div>
                    ))}
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Step 4: Payment & Summary */}
            {step === 4 && (
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <CreditCard className="w-6 h-6 text-accent-600" />
                  <h2>Payment & Order Summary</h2>
                </div>

                <div className="space-y-6">
                  {/* Order Summary */}
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <h3 className="mb-4">Order Summary</h3>
                    <div className="space-y-2 text-gray-700">
                      <div className="flex justify-between">
                        <span>From:</span>
                        <span>{formData.senderCity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>To:</span>
                        <span>{formData.receiverCity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weight:</span>
                        <span>{formData.weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Speed:</span>
                        <span className="capitalize">{formData.deliverySpeed.replace('-', ' ')}</span>
                      </div>
                      {formData.insurance && (
                        <div className="flex justify-between">
                          <span>Insurance:</span>
                          <span>Yes (Value: {formData.insuranceValue} KZT)</span>
                        </div>
                      )}
                      <div className="border-t pt-2 mt-2 flex justify-between">
                        <span>Total Cost:</span>
                        <span className="text-accent-600">{calculatePrice().toLocaleString()} KZT</span>
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <h3 className="mb-4">Payment Method</h3>
                    <RadioGroup value={formData.paymentMethod} onValueChange={(value) => updateFormData("paymentMethod", value)}>
                      <div className="space-y-3">
                        <div className="border rounded-lg p-4">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="card" id="card" />
                            <Label htmlFor="card" className="flex-1 cursor-pointer">Credit/Debit Card</Label>
                          </div>
                        </div>
                        <div className="border rounded-lg p-4">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="cash" id="cash" />
                            <Label htmlFor="cash" className="flex-1 cursor-pointer">Cash on Delivery</Label>
                          </div>
                        </div>
                        <div className="border rounded-lg p-4">
                          <div className="flex items-center gap-3">
                            <RadioGroupItem value="kaspi" id="kaspi" />
                            <Label htmlFor="kaspi" className="flex-1 cursor-pointer">Kaspi Pay</Label>
                          </div>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <Button
                variant="outline"
                onClick={handlePrev}
                disabled={step === 1}
              >
                Previous
              </Button>
              {step < 4 ? (
                <Button
                  onClick={handleNext}
                  className="bg-accent-600 hover:bg-accent-700"
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="bg-accent-600 hover:bg-accent-700"
                >
                  Confirm & Pay
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
