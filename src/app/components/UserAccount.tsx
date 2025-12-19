import { motion } from "motion/react";
import { User, MapPin, Calendar, CreditCard, Heart, Settings, LogOut, Clock, CheckCircle, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";

interface UserAccountProps {
  onBack: () => void;
}

const userBookings = [
  {
    id: "BK001",
    tour: "Bali Paradise",
    location: "Bali, Indonesia",
    date: "June 15, 2025",
    status: "Confirmed",
    amount: "$1,299",
    image: "https://images.unsplash.com/photo-1714412192114-61dca8f15f68?w=400&h=300&fit=crop",
  },
  {
    id: "BK002",
    tour: "Swiss Alps Adventure",
    location: "Switzerland",
    date: "July 20, 2025",
    status: "Pending",
    amount: "$2,499",
    image: "https://images.unsplash.com/photo-1631684181713-e697596d2165?w=400&h=300&fit=crop",
  },
  {
    id: "BK003",
    tour: "Rome Historic Tour",
    location: "Rome, Italy",
    date: "March 10, 2025",
    status: "Completed",
    amount: "$899",
    image: "https://images.unsplash.com/photo-1725806760874-96040618865c?w=400&h=300&fit=crop",
  },
];

const wishlist = [
  {
    id: 1,
    title: "African Safari",
    location: "Kenya & Tanzania",
    price: "$3,199",
    image: "https://images.unsplash.com/photo-1729359035276-189519a4b072?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Kyoto Cultural Experience",
    location: "Kyoto, Japan",
    price: "$1,799",
    image: "https://images.unsplash.com/photo-1585797972613-45e1ece55d98?w=400&h=300&fit=crop",
  },
];

export function UserAccount({ onBack }: UserAccountProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmed":
        return <CheckCircle className="w-4 h-4" />;
      case "Pending":
        return <Clock className="w-4 h-4" />;
      case "Completed":
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <XCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "bg-green-500";
      case "Pending":
        return "bg-yellow-500";
      case "Completed":
        return "bg-blue-500";
      default:
        return "bg-red-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white hover:bg-white/20"
            >
              ← Back to Home
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
          
          <div className="flex items-center gap-6">
            <Avatar className="w-24 h-24 border-4 border-white">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl mb-2">Sarah Johnson</h1>
              <p className="text-white/90">sarah.johnson@email.com</p>
              <div className="flex gap-4 mt-3">
                <div className="text-sm">
                  <span className="text-white/70">Member since:</span> Jan 2024
                </div>
                <div className="text-sm">
                  <span className="text-white/70">Trips:</span> 8
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <Tabs defaultValue="bookings" className="space-y-8">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl mb-6">My Bookings</h2>
              <div className="space-y-4">
                {userBookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex flex-col md:flex-row gap-6">
                        <img
                          src={booking.image}
                          alt={booking.tour}
                          className="w-full md:w-48 h-32 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl mb-1">{booking.tour}</h3>
                              <div className="flex items-center gap-2 text-gray-600 text-sm">
                                <MapPin className="w-4 h-4" />
                                {booking.location}
                              </div>
                            </div>
                            <Badge className={`${getStatusColor(booking.status)} text-white border-0`}>
                              <span className="flex items-center gap-1">
                                {getStatusIcon(booking.status)}
                                {booking.status}
                              </span>
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-6 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {booking.date}
                            </div>
                            <div className="flex items-center gap-2">
                              <CreditCard className="w-4 h-4" />
                              Booking ID: {booking.id}
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-2xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                              {booking.amount}
                            </span>
                            <div className="flex gap-2">
                              <Button variant="outline">View Details</Button>
                              {booking.status === "Confirmed" && (
                                <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                                  Manage Booking
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Wishlist Tab */}
          <TabsContent value="wishlist" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl mb-6">My Wishlist</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {wishlist.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-48 object-cover"
                        />
                        <Button
                          size="icon"
                          className="absolute top-4 right-4 bg-white/90 hover:bg-white text-red-500"
                        >
                          <Heart className="w-5 h-5 fill-red-500" />
                        </Button>
                      </div>
                      <div className="p-6">
                        <h3 className="text-xl mb-2">{item.title}</h3>
                        <div className="flex items-center gap-2 text-gray-600 mb-4">
                          <MapPin className="w-4 h-4" />
                          {item.location}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                            {item.price}
                          </span>
                          <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                            Book Now
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl mb-6">Profile Settings</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl">Personal Information</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm text-gray-600">Full Name</label>
                      <p className="text-lg">Sarah Johnson</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Email</label>
                      <p className="text-lg">sarah.johnson@email.com</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-600">Phone</label>
                      <p className="text-lg">+1 (555) 123-4567</p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                      Edit Profile
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                      <Settings className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl">Preferences</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Email Notifications</span>
                      <Button size="sm" variant="outline">Enabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>SMS Alerts</span>
                      <Button size="sm" variant="outline">Disabled</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Newsletter</span>
                      <Button size="sm" variant="outline">Enabled</Button>
                    </div>
                    <Button className="w-full" variant="outline">
                      Change Password
                    </Button>
                  </div>
                </Card>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
