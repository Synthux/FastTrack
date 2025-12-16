import { useParams, Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Package, MapPin, Phone, User, Clock, CheckCircle, TruckIcon, Home, FileText } from "lucide-react";

export function OrderDetails() {
  const { id } = useParams();

  const orderData = {
    trackingNumber: id || "FT-2025-001234",
    status: "In Transit",
    sender: {
      name: "Aibek Suleimenov",
      phone: "+7 700 123 4567",
      address: "123 Dostyk Ave, Almaty, Kazakhstan",
    },
    receiver: {
      name: "Mira Nurbekova",
      phone: "+7 701 987 6543",
      address: "456 Kabanbay Batyr Ave, Astana, Kazakhstan",
    },
    package: {
      weight: "3.5 kg",
      dimensions: "30 x 20 x 15 cm",
      description: "Electronics",
      insurance: true,
      insuranceValue: "50,000 KZT",
    },
    courier: {
      name: "Dias Nurlan",
      phone: "+7 702 555 1234",
      vehicle: "KZ 777 ABC",
    },
    pricing: {
      basePrice: 2500,
      insurance: 1000,
      total: 3500,
      paid: true,
    },
    estimatedDelivery: "2025-11-25",
    created: "2025-11-22",
  };

  const timeline = [
    {
      status: "Order Registered",
      location: "Almaty Processing Center",
      date: "2025-11-22",
      time: "09:15",
      completed: true,
    },
    {
      status: "Package Picked Up",
      location: "Almaty Collection Point",
      date: "2025-11-22",
      time: "14:30",
      completed: true,
    },
    {
      status: "In Transit",
      location: "Kokshetau Distribution Center",
      date: "2025-11-23",
      time: "11:20",
      completed: true,
      current: true,
    },
    {
      status: "Out for Delivery",
      location: "Astana Delivery Hub",
      date: "Estimated",
      time: "--:--",
      completed: false,
    },
    {
      status: "Delivered",
      location: "Destination Address",
      date: "Estimated",
      time: "--:--",
      completed: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-primary-900 mb-2">Order Details</h1>
              <div className="flex items-center gap-3">
                <span className="text-gray-600">Tracking Number:</span>
                <span className="text-primary-900">{orderData.trackingNumber}</span>
                <Badge className="bg-blue-500 text-white">In Transit</Badge>
              </div>
            </div>
            <div className="flex gap-3">
              <Link to="/dashboard">
                <Button variant="outline">Back to Dashboard</Button>
              </Link>
              <Button className="bg-accent-600 hover:bg-accent-700">
                <FileText className="w-4 h-4 mr-2" />
                Download Receipt
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tracking Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Shipment Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {timeline.map((event, index) => (
                    <div key={index} className="relative flex gap-4">
                      {/* Timeline Line */}
                      {index < timeline.length - 1 && (
                        <div
                          className={`absolute left-4 top-10 w-0.5 h-full ${
                            event.completed ? "bg-accent-600" : "bg-gray-300"
                          }`}
                        />
                      )}
                      
                      {/* Icon */}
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

                      {/* Content */}
                      <div className="flex-1 pb-6">
                        <div className="text-primary-900 mb-1">{event.status}</div>
                        <div className="flex items-center gap-2 text-gray-600 mb-1">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span>{event.date} {event.time !== "--:--" && `at ${event.time}`}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Addresses */}
            <Card>
              <CardHeader>
                <CardTitle>Delivery Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border-r pr-6">
                    <h4 className="text-primary-900 mb-3">Sender</h4>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.sender.name}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Phone className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.sender.phone}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.sender.address}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-primary-900 mb-3">Receiver</h4>
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <User className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.receiver.name}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Phone className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.receiver.phone}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 mt-1 text-gray-500" />
                        <span className="text-gray-700">{orderData.receiver.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Package Details */}
            <Card>
              <CardHeader>
                <CardTitle>Package Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Weight:</span>
                    <span className="text-gray-900">{orderData.package.weight}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dimensions:</span>
                    <span className="text-gray-900">{orderData.package.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Contents:</span>
                    <span className="text-gray-900">{orderData.package.description}</span>
                  </div>
                  {orderData.package.insurance && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Insurance:</span>
                        <Badge className="bg-green-500 text-white">Active</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Insured Value:</span>
                        <span className="text-gray-900">{orderData.package.insuranceValue}</span>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Courier Info */}
            <Card>
              <CardHeader>
                <CardTitle>Assigned Courier</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-700" />
                    </div>
                    <div>
                      <div className="text-primary-900">{orderData.courier.name}</div>
                      <p className="text-gray-600">{orderData.courier.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <TruckIcon className="w-4 h-4" />
                    <span>Vehicle: {orderData.courier.vehicle}</span>
                  </div>
                  <Button variant="outline" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Contact Courier
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card>
              <CardHeader>
                <CardTitle>Pricing Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-700">
                    <span>Base Delivery:</span>
                    <span>{orderData.pricing.basePrice.toLocaleString()} KZT</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Insurance:</span>
                    <span>{orderData.pricing.insurance.toLocaleString()} KZT</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between">
                    <span>Total:</span>
                    <span className="text-accent-600">{orderData.pricing.total.toLocaleString()} KZT</span>
                  </div>
                  {orderData.pricing.paid ? (
                    <Badge className="w-full justify-center bg-green-500 text-white">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Payment Completed
                    </Badge>
                  ) : (
                    <Button className="w-full bg-accent-600 hover:bg-accent-700">
                      Complete Payment
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Estimated Delivery */}
            <Card className="bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-accent-600" />
                  <div>
                    <div className="text-primary-900 mb-1">Estimated Delivery</div>
                    <div className="text-accent-700">{orderData.estimatedDelivery}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
