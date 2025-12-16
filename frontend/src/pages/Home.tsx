import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Package, TruckIcon, Shield, Globe, Clock, MapPin, ArrowRight, CheckCircle, Star } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const services = [
    {
      icon: Package,
      title: "Parcel Delivery",
      description: "Fast and reliable domestic and international delivery services for packages of all sizes.",
    },
    {
      icon: TruckIcon,
      title: "Express Shipping",
      description: "Same-day and next-day delivery options for urgent shipments across Kazakhstan.",
    },
    {
      icon: Shield,
      title: "Insurance Services",
      description: "Comprehensive insurance coverage to protect your valuable shipments during transit.",
    },
    {
      icon: Globe,
      title: "International Delivery",
      description: "Seamless cross-border shipping to over 200 countries with customs support.",
    },
  ];

  const howItWorks = [
    { step: 1, title: "Create Order", description: "Fill in sender and receiver details with package information" },
    { step: 2, title: "Choose Service", description: "Select delivery speed and optional insurance coverage" },
    { step: 3, title: "Make Payment", description: "Secure online payment with multiple payment methods" },
    { step: 4, title: "Track Delivery", description: "Real-time tracking from pickup to delivery" },
  ];

  const testimonials = [
    {
      name: "Assel Nurbekova",
      company: "Tech Solutions KZ",
      text: "FastTrack has been our go-to logistics partner for 2 years. Their reliability and customer service are exceptional.",
      rating: 5,
    },
    {
      name: "Dauren Suleimenov",
      company: "Online Retailer",
      text: "The tracking system is excellent and customers love the real-time updates. Highly recommended!",
      rating: 5,
    },
    {
      name: "Mira Omarova",
      company: "Fashion Brand",
      text: "Their international shipping service has helped us expand to new markets. Professional and efficient.",
      rating: 5,
    },
  ];

  const partners = [
    "Kazakhstan Post",
    "Alibaba Express",
    "DHL Partner",
    "FedEx Network",
    "UPS Alliance",
    "Qazaq Air Cargo",
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">
                Fast, Reliable Parcel Delivery Across Kazakhstan and Beyond
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Track, ship, and insure your packages with confidence. From local to international, FastTrack delivers excellence every time.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/create-order">
                  <Button size="lg" className="bg-accent-600 hover:bg-accent-700">
                    Create Delivery Order
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/track">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-900">
                    Track Parcel
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-primary-600">
                <div>
                  <div className="text-accent-400">1M+</div>
                  <p className="text-primary-200">Deliveries</p>
                </div>
                <div>
                  <div className="text-accent-400">200+</div>
                  <p className="text-primary-200">Countries</p>
                </div>
                <div>
                  <div className="text-accent-400">98%</div>
                  <p className="text-primary-200">On-Time</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760662052295-f84068499a03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWxpdmVyeSUyMHRydWNrJTIwbG9naXN0aWNzfGVufDF8fHx8MTc2NDAwMzcxNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Delivery truck"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-8 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Link to="/create-order" className="no-underline">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-accent-500">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-primary-900">New Order</h4>
                    <p className="text-gray-600">Create shipment</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/track" className="no-underline">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-accent-500">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="text-primary-900">Track</h4>
                    <p className="text-gray-600">Find your parcel</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/calculator" className="no-underline">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-accent-500">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="text-primary-900">Calculate</h4>
                    <p className="text-gray-600">Get price quote</p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link to="/login" className="no-underline">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-accent-500">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <ArrowRight className="w-6 h-6 text-primary-700" />
                  </div>
                  <div>
                    <h4 className="text-primary-900">Login</h4>
                    <p className="text-gray-600">Access account</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive logistics solutions tailored to your business and personal needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-14 h-14 bg-accent-100 rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-7 h-7 text-accent-600" />
                  </div>
                  <h4 className="text-primary-900 mb-3">{service.title}</h4>
                  <p className="text-gray-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">
              Four simple steps to deliver your package anywhere
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-accent-600 rounded-full flex items-center justify-center mb-4">
                    <span className="text-white">{item.step}</span>
                  </div>
                  <h4 className="text-primary-900 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-8 left-3/4 w-1/2 h-0.5 bg-accent-200" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-primary-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">
              Trusted by thousands of businesses and individuals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent-500 text-accent-500" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
                  <div>
                    <div className="text-primary-900">{testimonial.name}</div>
                    <p className="text-gray-600">{testimonial.company}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-primary-900 mb-2">Our Partners</h3>
            <p className="text-gray-600">Working with leading logistics networks worldwide</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className="text-gray-400 text-center p-4 border rounded-lg hover:border-accent-500 hover:text-primary-700 transition-colors">
                  {partner}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-700 to-primary-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Ship Your Package?</h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of satisfied customers who trust FastTrack for their delivery needs
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/create-order">
              <Button size="lg" className="bg-accent-600 hover:bg-accent-700">
                Create Your First Order
              </Button>
            </Link>
            <Link to="/calculator">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary-900">
                Calculate Shipping Cost
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
