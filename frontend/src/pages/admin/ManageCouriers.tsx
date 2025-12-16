import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { TruckIcon, Plus, Edit, Trash2, Phone, User } from "lucide-react";

export function ManageCouriers() {
  const [couriers, setCouriers] = useState([
    { id: 1, name: "Dias Nurlan", phone: "+7 702 555 1234", vehicle: "KZ 777 ABC", status: "active", orders: 12 },
    { id: 2, name: "Aisha Suleimenova", phone: "+7 701 444 5678", vehicle: "KZ 888 DEF", status: "active", orders: 8 },
    { id: 3, name: "Nurlan Kuanysh", phone: "+7 700 333 9012", vehicle: "KZ 999 GHI", status: "active", orders: 15 },
    { id: 4, name: "Mira Omarova", phone: "+7 705 222 3456", vehicle: "KZ 111 JKL", status: "off-duty", orders: 0 },
    { id: 5, name: "Damir Askarov", phone: "+7 708 111 7890", vehicle: "KZ 222 MNO", status: "active", orders: 5 },
  ]);

  const getStatusBadge = (status: string) => {
    return status === "active" ? 
      <Badge className="bg-green-500 text-white">Active</Badge> :
      <Badge className="bg-gray-500 text-white">Off Duty</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-primary-900 mb-2">Manage Couriers</h1>
            <p className="text-gray-600">Add, edit, and assign couriers to delivery orders</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-accent-600 hover:bg-accent-700">
                <Plus className="w-4 h-4 mr-2" />
                Add Courier
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Courier</DialogTitle>
                <DialogDescription>Enter the courier details below</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label htmlFor="courierName">Full Name *</Label>
                  <Input id="courierName" placeholder="Enter courier name" />
                </div>
                <div>
                  <Label htmlFor="courierPhone">Phone Number *</Label>
                  <Input id="courierPhone" placeholder="+7 700 123 4567" />
                </div>
                <div>
                  <Label htmlFor="courierVehicle">Vehicle Number *</Label>
                  <Input id="courierVehicle" placeholder="KZ 123 ABC" />
                </div>
                <div>
                  <Label htmlFor="courierStatus">Status</Label>
                  <select id="courierStatus" className="w-full border border-gray-300 rounded-md px-3 py-2">
                    <option value="active">Active</option>
                    <option value="off-duty">Off Duty</option>
                  </select>
                </div>
                <Button className="w-full bg-primary-700 hover:bg-primary-800">Add Courier</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Total Couriers</p>
                  <div className="text-primary-900">{couriers.length}</div>
                </div>
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-primary-700" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Active</p>
                  <div className="text-green-600">{couriers.filter(c => c.status === "active").length}</div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Off Duty</p>
                  <div className="text-gray-600">{couriers.filter(c => c.status === "off-duty").length}</div>
                </div>
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-gray-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-1">Active Deliveries</p>
                  <div className="text-accent-600">{couriers.reduce((sum, c) => sum + c.orders, 0)}</div>
                </div>
                <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                  <TruckIcon className="w-6 h-6 text-accent-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Couriers Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Couriers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Phone</th>
                    <th className="text-left py-3 px-4">Vehicle</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Active Orders</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {couriers.map((courier) => (
                    <tr key={courier.id} className="border-b hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-primary-700" />
                          </div>
                          <span className="text-gray-900">{courier.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-4 h-4" />
                          {courier.phone}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{courier.vehicle}</td>
                      <td className="py-4 px-4">{getStatusBadge(courier.status)}</td>
                      <td className="py-4 px-4 text-gray-900">{courier.orders}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
