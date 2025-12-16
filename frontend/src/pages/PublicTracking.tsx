import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Search, Package, MapPin, Clock, CheckCircle, TruckIcon } from "lucide-react";

export function PublicTracking() {
  const navigate = useNavigate();
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingResult, setTrackingResult] = useState<any>(null);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      // Simulate tracking data
      setTrackingResult({
        trackingNumber: trackingNumber,
        status: "In Transit",
        currentLocation: "Kokshetau Distribution Center",
        estimatedDelivery: "2025-11-25",
        from: "Almaty",
        to: "Astana",
        progress: 65,
        timeline: [
          { status: "Registered", date: "2025-11-22 09:15", completed: true },
          { status: "Picked Up", date: "2025-11-22 14:30", completed: true },
          { status: "In Transit", date: "2025-11-23 11:20", completed: true, current: true },
          { status: "Out for Delivery", date: "Pending", completed: false },
          { status: "Delivered", date: "Pending", completed: false },
        ],
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-primary-700 rounded-lg flex items-center justify-center">
              <Package className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-primary-900 mb-2">Track Your Parcel</h1>
          <p className="text-gray-600">Enter your tracking number to see real-time updates</p>
        </div>

        {/* Search Form */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <form onSubmit={handleTrack} className="flex gap-4">
              <Input
                type="text"
                placeholder="Enter tracking number (e.g., FT-2025-001234)"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" className="bg-accent-600 hover:bg-accent-700">
                <Search className="w-4 h-4 mr-2" />
                Track
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Tracking Result */}
        {trackingResult && (
          <div className="space-y-6">
            {/* Status Overview */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-gray-600 mb-1">Tracking Number</div>
                    <div className="text-primary-900">{trackingResult.trackingNumber}</div>
                  </div>
                  <Badge className="bg-blue-500 text-white">{trackingResult.status}</Badge>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-accent-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Current Location</div>
                      <div className="text-gray-900">{trackingResult.currentLocation}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <TruckIcon className="w-5 h-5 text-accent-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Route</div>
                      <div className="text-gray-900">{trackingResult.from} → {trackingResult.to}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-accent-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Est. Delivery</div>
                      <div className="text-gray-900">{trackingResult.estimatedDelivery}</div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Delivery Progress</span>
                    <span className="text-accent-600">{trackingResult.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-accent-600 h-3 rounded-full transition-all"
                      style={{ width: `${trackingResult.progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Shipment Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {trackingResult.timeline.map((event: any, index: number) => (
                    <div key={index} className="relative flex gap-4">
                      {index < trackingResult.timeline.length - 1 && (
                        <div
                          className={`absolute left-4 top-10 w-0.5 h-full ${
                            event.completed ? "bg-accent-600" : "bg-gray-300"
                          }`}
                        />
                      )}
                      
                      <div
                        className={`relative w-8 h-8 rounded-full flex items-center justify-center ${
                          event.current
                            ? "bg-accent-600 ring-4 ring-accent-100"
                            : event.completed
                            ? "bg-accent-600"
                            : "bg-gray-300"
                        }`}
                      >
                        {event.completed ? (
                          <CheckCircle className="w-5 h-5 text-white" />
                        ) : (
                          <div className="w-3 h-3 bg-white rounded-full" />
                        )}
                      </div>

                      <div className="flex-1 pb-6">
                        <div className="text-primary-900 mb-1">{event.status}</div>
                        <div className="text-gray-500">{event.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Need Help */}
            <Card className="bg-primary-50 border-primary-200">
              <CardContent className="p-6">
                <h4 className="text-primary-900 mb-2">Need Help?</h4>
                <p className="text-gray-700 mb-4">
                  If you have questions about your shipment, our customer support team is here to help.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline">Contact Support</Button>
                  <Button 
                    variant="outline"
                    onClick={() => navigate(`/order/${trackingResult.trackingNumber}`)}
                  >
                    View Full Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Info */}
        {!trackingResult && (
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Package className="w-6 h-6 text-accent-600" />
                </div>
                <h4 className="text-primary-900 mb-2">Real-Time Updates</h4>
                <p className="text-gray-600">Get live tracking information for your shipment</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary-700" />
                </div>
                <h4 className="text-primary-900 mb-2">Detailed Route</h4>
                <p className="text-gray-600">See exactly where your package is</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-accent-600" />
                </div>
                <h4 className="text-primary-900 mb-2">Delivery Estimates</h4>
                <p className="text-gray-600">Know when to expect your parcel</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
