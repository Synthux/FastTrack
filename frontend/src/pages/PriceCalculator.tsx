import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Checkbox } from "../components/ui/checkbox";
import { Calculator, Package, MapPin, Clock, Shield, TruckIcon } from "lucide-react";
import { Link } from "react-router-dom";

export function PriceCalculator() {
  const [formData, setFormData] = useState({
    originCity: "Almaty",
    destinationCity: "Astana",
    weight: "",
    length: "",
    width: "",
    height: "",
    insurance: false,
    insuranceValue: "",
    deliverySpeed: "standard",
  });

  const [calculatedPrice, setCalculatedPrice] = useState<number | null>(null);

  const cities = [
    "Almaty", "Astana", "Shymkent", "Karaganda", "Aktobe", "Taraz", "Pavlodar",
    "Ust-Kamenogorsk", "Semey", "Atyrau", "Kostanay", "Kyzylorda", "Aktau", "Oral"
  ];

  const deliveryOptions = [
    { id: "standard", name: "Standard Delivery", time: "3-5 business days", basePrice: 2500 },
    { id: "express", name: "Express Delivery", time: "1-2 business days", basePrice: 4500 },
    { id: "same-day", name: "Same Day Delivery", time: "Within 24 hours", basePrice: 7500 },
  ];

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedOption = deliveryOptions.find(opt => opt.id === formData.deliverySpeed);
    const basePrice = selectedOption?.basePrice || 2500;
    const weight = parseFloat(formData.weight) || 0;
    
    // Weight surcharge: 200 KZT per kg over 5 kg
    const weightSurcharge = weight > 5 ? (weight - 5) * 200 : 0;
    
    // Volume surcharge if package is large
    const length = parseFloat(formData.length) || 0;
    const width = parseFloat(formData.width) || 0;
    const height = parseFloat(formData.height) || 0;
    const volume = length * width * height;
    const volumeSurcharge = volume > 50000 ? 500 : 0;
    
    // Insurance fee: 2% of declared value
    const insuranceFee = formData.insurance ? (parseFloat(formData.insuranceValue || "0") * 0.02) : 0;
    
    const total = basePrice + weightSurcharge + volumeSurcharge + insuranceFee;
    setCalculatedPrice(Math.round(total));
  };

  const updateFormData = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const estimatedDays = deliveryOptions.find(opt => opt.id === formData.deliverySpeed)?.time || "3-5 business days";

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary-700 rounded-lg flex items-center justify-center">
              <Calculator className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-primary-900 mb-2">Delivery Price Calculator</h1>
          <p className="text-gray-600">Get an instant quote for your shipment</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Shipment Details</CardTitle>
                <CardDescription>Enter your package information to calculate the delivery cost</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCalculate} className="space-y-6">
                  {/* Route */}
                  <div>
                    <h4 className="text-primary-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      Route
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="originCity">From City *</Label>
                        <select
                          id="originCity"
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                          value={formData.originCity}
                          onChange={(e) => updateFormData("originCity", e.target.value)}
                        >
                          {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="destinationCity">To City *</Label>
                        <select
                          id="destinationCity"
                          className="w-full border border-gray-300 rounded-md px-3 py-2"
                          value={formData.destinationCity}
                          onChange={(e) => updateFormData("destinationCity", e.target.value)}
                        >
                          {cities.map(city => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Package Details */}
                  <div>
                    <h4 className="text-primary-900 mb-4 flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Package Details
                    </h4>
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
                  </div>

                  {/* Delivery Speed */}
                  <div>
                    <h4 className="text-primary-900 mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Delivery Speed
                    </h4>
                    <RadioGroup value={formData.deliverySpeed} onValueChange={(value) => updateFormData("deliverySpeed", value)}>
                      <div className="space-y-3">
                        {deliveryOptions.map((option) => (
                          <div
                            key={option.id}
                            className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                              formData.deliverySpeed === option.id
                                ? "border-accent-600 bg-accent-50"
                                : "border-gray-300"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <RadioGroupItem value={option.id} id={option.id} />
                              <Label htmlFor={option.id} className="flex-1 cursor-pointer">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <div className="text-primary-900">{option.name}</div>
                                    <p className="text-gray-600">{option.time}</p>
                                  </div>
                                  <span className="text-accent-600">From {option.basePrice.toLocaleString()} KZT</span>
                                </div>
                              </Label>
                            </div>
                          </div>
                        ))}
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Insurance */}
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
                            <span>Add Insurance Coverage (2% of value)</span>
                          </div>
                        </Label>
                        {formData.insurance && (
                          <div className="mt-3">
                            <Label htmlFor="insuranceValue">Package Value (KZT)</Label>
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

                  <Button type="submit" className="w-full bg-accent-600 hover:bg-accent-700">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate Price
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Results */}
          <div>
            {calculatedPrice !== null ? (
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Estimated Cost</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center py-6 bg-accent-50 rounded-lg">
                      <div className="text-gray-600 mb-2">Total Price</div>
                      <div className="text-accent-600">{calculatedPrice.toLocaleString()} KZT</div>
                    </div>

                    <div className="space-y-2 text-gray-700">
                      <div className="flex justify-between">
                        <span>Route:</span>
                        <span>{formData.originCity} → {formData.destinationCity}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weight:</span>
                        <span>{formData.weight} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Time:</span>
                        <span>{estimatedDays}</span>
                      </div>
                      {formData.insurance && (
                        <div className="flex justify-between">
                          <span>Insurance:</span>
                          <span>Yes</span>
                        </div>
                      )}
                    </div>

                    <Link to="/create-order" className="block">
                      <Button className="w-full bg-primary-700 hover:bg-primary-800">
                        Create Order
                      </Button>
                    </Link>

                    <p className="text-gray-500 text-center">
                      Final price may vary based on actual package size and additional services
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-6">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mx-auto">
                      <TruckIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <div>
                      <h4 className="text-primary-900 mb-2">Get Your Quote</h4>
                      <p className="text-gray-600">
                        Fill in the details and click Calculate Price to see your estimated shipping cost
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
