import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { DollarSign, Edit, Save } from "lucide-react";

export function ManageTariffs() {
  const [editing, setEditing] = useState(false);
  const [tariffs, setTariffs] = useState({
    standard: { base: 2500, perKg: 200, insurance: 2 },
    express: { base: 4500, perKg: 250, insurance: 2 },
    sameDay: { base: 7500, perKg: 300, insurance: 2 },
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-primary-900 mb-2">Manage Tariffs & Services</h1>
            <p className="text-gray-600">Configure pricing zones, weight ranges, and delivery options</p>
          </div>
          <Button
            onClick={() => setEditing(!editing)}
            className={editing ? "bg-green-600 hover:bg-green-700" : "bg-accent-600 hover:bg-accent-700"}
          >
            {editing ? (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            ) : (
              <>
                <Edit className="w-4 h-4 mr-2" />
                Edit Tariffs
              </>
            )}
          </Button>
        </div>

        {/* Delivery Speed Tariffs */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Delivery Speed Tariffs</CardTitle>
            <CardDescription>Configure base prices and weight surcharges for different delivery speeds</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Standard */}
              <div className="border rounded-lg p-6">
                <h3 className="text-primary-900 mb-4">Standard Delivery (3-5 business days)</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="std-base">Base Price (KZT)</Label>
                    <Input
                      id="std-base"
                      type="number"
                      value={tariffs.standard.base}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        standard: { ...tariffs.standard, base: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="std-kg">Per KG above 5kg (KZT)</Label>
                    <Input
                      id="std-kg"
                      type="number"
                      value={tariffs.standard.perKg}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        standard: { ...tariffs.standard, perKg: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="std-insurance">Insurance Rate (%)</Label>
                    <Input
                      id="std-insurance"
                      type="number"
                      step="0.1"
                      value={tariffs.standard.insurance}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        standard: { ...tariffs.standard, insurance: parseFloat(e.target.value) }
                      })}
                    />
                  </div>
                </div>
              </div>

              {/* Express */}
              <div className="border rounded-lg p-6 bg-blue-50">
                <h3 className="text-primary-900 mb-4">Express Delivery (1-2 business days)</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="exp-base">Base Price (KZT)</Label>
                    <Input
                      id="exp-base"
                      type="number"
                      value={tariffs.express.base}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        express: { ...tariffs.express, base: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="exp-kg">Per KG above 5kg (KZT)</Label>
                    <Input
                      id="exp-kg"
                      type="number"
                      value={tariffs.express.perKg}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        express: { ...tariffs.express, perKg: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="exp-insurance">Insurance Rate (%)</Label>
                    <Input
                      id="exp-insurance"
                      type="number"
                      step="0.1"
                      value={tariffs.express.insurance}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        express: { ...tariffs.express, insurance: parseFloat(e.target.value) }
                      })}
                    />
                  </div>
                </div>
              </div>

              {/* Same Day */}
              <div className="border rounded-lg p-6 bg-accent-50">
                <h3 className="text-primary-900 mb-4">Same Day Delivery (Within 24 hours)</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="same-base">Base Price (KZT)</Label>
                    <Input
                      id="same-base"
                      type="number"
                      value={tariffs.sameDay.base}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        sameDay: { ...tariffs.sameDay, base: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="same-kg">Per KG above 5kg (KZT)</Label>
                    <Input
                      id="same-kg"
                      type="number"
                      value={tariffs.sameDay.perKg}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        sameDay: { ...tariffs.sameDay, perKg: parseInt(e.target.value) }
                      })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="same-insurance">Insurance Rate (%)</Label>
                    <Input
                      id="same-insurance"
                      type="number"
                      step="0.1"
                      value={tariffs.sameDay.insurance}
                      disabled={!editing}
                      onChange={(e) => setTariffs({
                        ...tariffs,
                        sameDay: { ...tariffs.sameDay, insurance: parseFloat(e.target.value) }
                      })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Zone Pricing */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Zone-Based Pricing</CardTitle>
            <CardDescription>Define pricing multipliers for different delivery zones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="zone-local">Within City (Multiplier)</Label>
                  <Input id="zone-local" type="number" step="0.1" defaultValue="1.0" disabled={!editing} />
                </div>
                <div>
                  <Label htmlFor="zone-domestic">Domestic (Multiplier)</Label>
                  <Input id="zone-domestic" type="number" step="0.1" defaultValue="1.0" disabled={!editing} />
                </div>
                <div>
                  <Label htmlFor="zone-regional">Regional (Multiplier)</Label>
                  <Input id="zone-regional" type="number" step="0.1" defaultValue="1.5" disabled={!editing} />
                </div>
                <div>
                  <Label htmlFor="zone-international">International (Multiplier)</Label>
                  <Input id="zone-international" type="number" step="0.1" defaultValue="3.0" disabled={!editing} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Fees */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Fees & Surcharges</CardTitle>
            <CardDescription>Configure extra charges for special services</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fee-volume">Large Volume Surcharge (KZT)</Label>
                  <Input id="fee-volume" type="number" defaultValue="500" disabled={!editing} />
                  <p className="text-gray-500 mt-1">Applied when package volume exceeds 50,000 cm³</p>
                </div>
                <div>
                  <Label htmlFor="fee-fragile">Fragile Handling (KZT)</Label>
                  <Input id="fee-fragile" type="number" defaultValue="300" disabled={!editing} />
                </div>
                <div>
                  <Label htmlFor="fee-pickup">Home Pickup (KZT)</Label>
                  <Input id="fee-pickup" type="number" defaultValue="400" disabled={!editing} />
                </div>
                <div>
                  <Label htmlFor="fee-weekend">Weekend Delivery (KZT)</Label>
                  <Input id="fee-weekend" type="number" defaultValue="600" disabled={!editing} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
