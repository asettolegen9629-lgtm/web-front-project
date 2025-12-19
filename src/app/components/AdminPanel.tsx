import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Users, 
  MapPin, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  Package,
  Settings,
  LogOut,
  Search,
  MoreVertical,
  Plus,
  Eye,
  Edit,
  Trash2
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

interface AdminPanelProps {
  onBack: () => void;
}

const stats = [
  { title: "Total Revenue", value: "$124,500", change: "+12.5%", icon: DollarSign, color: "from-green-500 to-emerald-600" },
  { title: "Active Tours", value: "42", change: "+3", icon: Package, color: "from-blue-500 to-cyan-600" },
  { title: "Total Bookings", value: "1,234", change: "+18.2%", icon: Calendar, color: "from-purple-500 to-pink-600" },
  { title: "Active Users", value: "8,492", change: "+24.1%", icon: Users, color: "from-orange-500 to-red-600" },
];

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 15000 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 16000 },
  { month: "May", revenue: 22000 },
  { month: "Jun", revenue: 25000 },
];

const bookingsData = [
  { month: "Jan", bookings: 120 },
  { month: "Feb", bookings: 150 },
  { month: "Mar", bookings: 180 },
  { month: "Apr", bookings: 160 },
  { month: "May", bookings: 210 },
  { month: "Jun", bookings: 240 },
];

const recentBookings = [
  { id: "BK1234", customer: "John Doe", tour: "Bali Paradise", date: "2025-06-15", amount: "$1,299", status: "Confirmed" },
  { id: "BK1235", customer: "Jane Smith", tour: "Swiss Alps", date: "2025-07-20", amount: "$2,499", status: "Pending" },
  { id: "BK1236", customer: "Mike Wilson", tour: "Rome Tour", date: "2025-05-10", amount: "$899", status: "Confirmed" },
  { id: "BK1237", customer: "Sarah Brown", tour: "African Safari", date: "2025-08-05", amount: "$3,199", status: "Pending" },
  { id: "BK1238", customer: "Tom Anderson", tour: "Kyoto Experience", date: "2025-06-25", amount: "$1,799", status: "Confirmed" },
];

const tours = [
  { id: 1, name: "Bali Paradise", location: "Indonesia", price: "$1,299", bookings: 245, status: "Active" },
  { id: 2, name: "Swiss Alps Adventure", location: "Switzerland", price: "$2,499", bookings: 189, status: "Active" },
  { id: 3, name: "Rome Historic Tour", location: "Italy", price: "$899", bookings: 312, status: "Active" },
  { id: 4, name: "African Safari", location: "Kenya", price: "$3,199", bookings: 167, status: "Active" },
  { id: 5, name: "Kyoto Cultural", location: "Japan", price: "$1,799", bookings: 203, status: "Inactive" },
];

export function AdminPanel({ onBack }: AdminPanelProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white p-6">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">W</span>
          </div>
          <span className="text-xl font-semibold">Admin Panel</span>
        </div>

        <nav className="space-y-2">
          <Button variant="ghost" className="w-full justify-start text-white bg-white/10 hover:bg-white/20">
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white/70 hover:bg-white/10 hover:text-white">
            <Package className="w-5 h-5 mr-3" />
            Tours
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white/70 hover:bg-white/10 hover:text-white">
            <Calendar className="w-5 h-5 mr-3" />
            Bookings
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white/70 hover:bg-white/10 hover:text-white">
            <Users className="w-5 h-5 mr-3" />
            Users
          </Button>
          <Button variant="ghost" className="w-full justify-start text-white/70 hover:bg-white/10 hover:text-white">
            <Settings className="w-5 h-5 mr-3" />
            Settings
          </Button>
        </nav>

        <div className="absolute bottom-6 left-6 right-6">
          <Button 
            onClick={onBack}
            variant="ghost" 
            className="w-full justify-start text-white/70 hover:bg-white/10 hover:text-white"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Back to Site
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl mb-1">Dashboard</h1>
            <p className="text-gray-600">Welcome back, Admin!</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input placeholder="Search..." className="pl-10 w-64" />
            </div>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
              <Plus className="w-5 h-5 mr-2" />
              New Tour
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge className="bg-green-100 text-green-700 border-0">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">{stat.title}</p>
                  <h3 className="text-3xl">{stat.value}</h3>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="p-6">
              <h3 className="text-xl mb-6">Revenue Overview</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="revenue" fill="url(#colorRevenue)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card className="p-6">
              <h3 className="text-xl mb-6">Bookings Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={bookingsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="bookings" stroke="#06b6d4" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        {/* Tabs for detailed data */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="bookings">Recent Bookings</TabsTrigger>
            <TabsTrigger value="tours">Manage Tours</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <Card>
              <div className="p-6">
                <h3 className="text-xl mb-6">Recent Bookings</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Tour</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.id}</TableCell>
                        <TableCell>{booking.customer}</TableCell>
                        <TableCell>{booking.tour}</TableCell>
                        <TableCell>{booking.date}</TableCell>
                        <TableCell>{booking.amount}</TableCell>
                        <TableCell>
                          <Badge className={booking.status === "Confirmed" ? "bg-green-500 border-0" : "bg-yellow-500 border-0"}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="tours">
            <Card>
              <div className="p-6">
                <h3 className="text-xl mb-6">Manage Tours</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Tour Name</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Bookings</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {tours.map((tour) => (
                      <TableRow key={tour.id}>
                        <TableCell className="font-medium">{tour.id}</TableCell>
                        <TableCell>{tour.name}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {tour.location}
                          </div>
                        </TableCell>
                        <TableCell>{tour.price}</TableCell>
                        <TableCell>{tour.bookings}</TableCell>
                        <TableCell>
                          <Badge className={tour.status === "Active" ? "bg-green-500 border-0" : "bg-gray-500 border-0"}>
                            {tour.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button size="sm" variant="ghost">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
