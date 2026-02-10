import { useNavigate, Link } from 'react-router-dom';
import { 
  Brain, CloudRain, Users, ShoppingCart,
  MapPin, Droplets, Thermometer, Wind,
  AlertTriangle, CheckCircle, MessageSquare, Package,
  ChevronRight, Leaf, Bug, Sprout, ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Separator } from '@/app/components/ui/separator';
import { useState, useEffect } from 'react';
import { WEATHER_CONFIG } from '@/config/weatherConfig';
import { Button } from '@/app/components/ui/button';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [weatherData, setWeatherData] = useState<any>(null);
  const [locationName, setLocationName] = useState('Lucknow');
  const [isWeatherLoading, setIsWeatherLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardWeather = async (query: string) => {
      try {
        const url = `${WEATHER_CONFIG.API_URL}?key=${WEATHER_CONFIG.API_KEY}&q=${query}&days=1&aqi=no&alerts=no`;
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          setWeatherData(data);
          setLocationName(data.location.name);
        }
      } catch (err) {
        console.error("Dashboard weather error:", err);
      } finally {
        setIsWeatherLoading(false);
      }
    };

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchDashboardWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
        () => fetchDashboardWeather('Lucknow'),
        WEATHER_CONFIG.GEOLOCATION_OPTIONS
      );
    } else {
      fetchDashboardWeather('Lucknow');
    }
  }, []);

  // Mock data for sensor charts
  const sensorData = [
    { time: '00:00', moisture: 65, temp: 24, humidity: 70 },
    { time: '04:00', moisture: 62, temp: 22, humidity: 75 },
    { time: '08:00', moisture: 58, temp: 26, humidity: 68 },
    { time: '12:00', moisture: 54, temp: 32, humidity: 55 },
    { time: '16:00', moisture: 52, temp: 30, humidity: 58 },
    { time: '20:00', moisture: 56, temp: 26, humidity: 65 },
    { time: '24:00', moisture: 60, temp: 24, humidity: 72 },
  ];

  const farms = [
    { 
      id: 1, 
      name: 'Awadh Sona Farm', 
      location: 'Lucknow, UP', 
      fields: [{ fieldName: 'Main Plot', cropType: 'Wheat', fieldArea: 5, soilType: 'Alluvial' }],
      health: 'healthy',
      moisture: 68,
      temp: 28,
      area: '5 acres'
    },
    { 
      id: 2, 
      name: 'Gomti Organic Fields', 
      location: 'Sitapur, UP', 
      fields: [{ fieldName: 'East Plot', cropType: 'Rice', fieldArea: 3, soilType: 'Loamy' }],
      health: 'attention',
      moisture: 45,
      temp: 32,
      area: '3 acres'
    },
    { 
      id: 3, 
      name: 'Golden Harvest', 
      location: 'Haryana', 
      fields: [{ fieldName: 'North Plot', cropType: 'Maize', fieldArea: 4, soilType: 'Clay' }],
      health: 'healthy',
      moisture: 72,
      temp: 26,
      area: '4 acres'
    },
  ];

  const aiRecommendations = [
    {
      icon: Droplets,
      title: 'Irrigation Needed',
      message: 'Irrigate Sunrise Fields within next 12 hours',
      confidence: 'High',
      type: 'warning',
      color: 'border-yellow-500'
    },
    {
      icon: Bug,
      title: 'Disease Alert',
      message: 'Early signs of Leaf Blight detected in Green Valley',
      confidence: 'Medium',
      type: 'critical',
      color: 'border-red-500'
    },
    {
      icon: Sprout,
      title: 'Crop Recommendation',
      message: 'Based on your soil and weather, maize is suitable for next season',
      confidence: 'High',
      type: 'success',
      color: 'border-green-500'
    },
  ];

  const alerts = [
    { id: 1, type: 'critical', icon: AlertTriangle, message: 'Low soil moisture detected in Farm 2', time: '10 min ago', color: 'text-red-400' },
    { id: 2, type: 'warning', icon: Thermometer, message: 'High temperature warning - 35°C expected', time: '1 hour ago', color: 'text-yellow-400' },
    { id: 3, type: 'success', icon: CheckCircle, message: 'Crop health improved in Farm 1', time: '3 hours ago', color: 'text-green-400' },
    { id: 4, type: 'info', icon: CloudRain, message: 'Rain expected in 48 hours', time: '5 hours ago', color: 'text-blue-400' },
  ];

  const communityPosts = [
    { title: 'Best organic fertilizers for wheat?', author: 'Sanjay Yadav', replies: 12 },
    { title: 'Dealing with pest control naturally', author: 'Neha Verma', replies: 8 },
    { title: 'Water conservation techniques', author: 'Rajesh Kumar', replies: 15 },
  ];

  const marketplaceItems = [
    { id: 1, name: 'Premium Sharbati Wheat', price: 450, seller: 'Awadh Agri', location: 'Lucknow' },
    { id: 2, name: 'Dussheri Mangoes', price: 120, seller: 'Malihabad Orchards', location: 'Lucknow' },
    { id: 3, name: 'Organic Fertilizer', price: 850, seller: 'Gomti Biotech', location: 'Unnao' },
  ];

  return (
    <div className="p-4 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2 font-bold">Dashboard Overview</h1>
          <p className="text-gray-400">Welcome back, Farmer! Here's a complete look at your agricultural operations.</p>
        </div>

        {/* Success Message Banner */}
        <div className="bg-[#48D87D]/10 border border-[#48D87D]/20 rounded-lg p-6 text-center mb-10 shadow-lg shadow-green-500/5">
          <h2 className="text-4xl md:text-5xl text-white mb-3 font-bold">
            Successfully Logged In!
          </h2>
          <p className="text-gray-400 mb-5 max-w-2xl mx-auto">
            Your AgroSmart dashboard is ready. monitor your farms with real-time IoT insights and AI-driven recommendations.
          </p>
          <Button
            onClick={() => navigate('/farms')}
            className="bg-[#48D87D] hover:bg-[#3bc56d] text-black font-bold h-12 px-8 rounded-full transition-all hover:scale-105"
          >
            Go to My Farms
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>

        {/* Overview Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card 
            onClick={() => navigate('/farms')}
            className="bg-[#111] border-gray-800 hover:border-blue-500/50 transition-all cursor-pointer hover:shadow-lg group"
          >
            <CardHeader className="pb-3 border-b border-gray-900 mb-3">
              <CardDescription className="text-gray-400">Total Farms</CardDescription>
              <CardTitle className="text-4xl text-white font-bold">3</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-blue-400 group-hover:translate-x-1 transition-transform">
                <Sprout className="w-4 h-4" />
                <span className="text-sm font-medium">12 acres total</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#111] border-gray-800 hover:border-green-500/50 transition-all cursor-pointer hover:shadow-lg group">
            <CardHeader className="pb-3 border-b border-gray-900 mb-3">
              <CardDescription className="text-gray-400">Active Crops</CardDescription>
              <CardTitle className="text-4xl text-white font-bold">5</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-green-400 group-hover:translate-x-1 transition-transform">
                <Leaf className="w-4 h-4" />
                <span className="text-sm font-medium">Growing well</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#111] border-gray-800 hover:border-emerald-500/50 transition-all cursor-pointer hover:shadow-lg group">
            <CardHeader className="pb-3 border-b border-gray-900 mb-3">
              <CardDescription className="text-gray-400">Health Status</CardDescription>
              <CardTitle className="text-4xl text-green-400 font-bold">Good</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-green-400 group-hover:translate-x-1 transition-transform">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Overall health</span>
              </div>
            </CardContent>
          </Card>

          <Card 
            onClick={() => navigate('/notifications')}
            className="bg-[#111] border-gray-800 hover:border-yellow-500/50 transition-all cursor-pointer hover:shadow-lg group"
          >
            <CardHeader className="pb-3 border-b border-gray-900 mb-3">
              <CardDescription className="text-gray-400">Active Alerts</CardDescription>
              <CardTitle className="text-4xl text-yellow-400 font-bold">2</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-yellow-400 group-hover:translate-x-1 transition-transform">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-medium">Needs attention</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-10">
          {/* Live Sensor Data - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card className="bg-gray-950 border-gray-800 h-full shadow-lg">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-white font-bold">Live Sensor Data</CardTitle>
                  <CardDescription className="text-gray-400">Last 24 hours analysis</CardDescription>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-sm border border-green-500/50 font-medium">24h</button>
                  <button className="px-3 py-1 bg-gray-900 text-gray-400 rounded-lg text-sm hover:bg-gray-800 hover:text-white transition-all">7d</button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={sensorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="time" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#030712', border: '1px solid #374151', borderRadius: '8px' }}
                      labelStyle={{ color: '#F3F4F6', fontWeight: 'bold' }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                    <Line type="monotone" dataKey="moisture" stroke="#3B82F6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} name="Moisture %" />
                    <Line type="monotone" dataKey="temp" stroke="#F59E0B" strokeWidth={3} dot={false} activeDot={{ r: 6 }} name="Temp °C" />
                    <Line type="monotone" dataKey="humidity" stroke="#10B981" strokeWidth={3} dot={false} activeDot={{ r: 6 }} name="Humidity %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Weather Risk Summary */}
          <div>
            <Card className="bg-gradient-to-br from-cyan-950 to-blue-950 border-cyan-500/30 h-full shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-white flex items-center gap-2 font-bold">
                  <CloudRain className="w-5 h-5 text-cyan-400" />
                  Weather Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-black/40 rounded-xl p-5 border border-white/5">
                  <p className="text-sm text-gray-400 mb-2 font-medium">Current Forecast: {locationName}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-4xl font-bold text-white">
                      {weatherData ? `${Math.round(weatherData.current.temp_c)}°C` : isWeatherLoading ? '...' : '28°C'}
                    </p>
                    <div className="text-right">
                      <p className="text-lg font-bold text-cyan-400">
                        {weatherData ? weatherData.current.condition.text : 'Partly Cloudy'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/20 rounded-lg p-4 border border-gray-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Droplets className="w-4 h-4 text-blue-400" />
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Humidity</span>
                    </div>
                    <p className="text-xl font-bold text-white">
                      {weatherData ? `${weatherData.current.humidity}%` : '64%'}
                    </p>
                  </div>
                  <div className="bg-black/20 rounded-lg p-4 border border-gray-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-bold">Wind</span>
                    </div>
                    <p className="text-xl font-bold text-white">
                      {weatherData ? `${Math.round(weatherData.current.wind_kph)} km/h` : '12 km/h'}
                    </p>
                  </div>
                </div>
                
                <div className="bg-yellow-500/10 border border-yellow-500/40 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-yellow-500">Upcoming Risk</p>
                      <p className="text-xs text-gray-300 mt-1">Moderate rainfall alert for Wednesday</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={() => navigate('/weather')}
                  variant="outline"
                  className="w-full h-12 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 font-bold"
                >
                  View Meteorologic Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Insights & Recommendations */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Brain className="w-6 h-6 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">AI-Powered Strategic Insights</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {aiRecommendations.map((rec, index) => (
              <Card 
                key={index} 
                className={`bg-[#0a0a0a] border-2 ${rec.color} hover:bg-[#111] transition-all cursor-pointer`}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      rec.type === 'warning' ? 'bg-yellow-500/20' :
                      rec.type === 'critical' ? 'bg-red-500/20' :
                      'bg-green-500/20'
                    }`}>
                      <rec.icon className={`w-6 h-6 ${
                        rec.type === 'warning' ? 'text-yellow-400' :
                        rec.type === 'critical' ? 'text-red-400' :
                        'text-green-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-white mb-1 font-bold">{rec.title}</CardTitle>
                      <Badge variant="secondary" className="text-[10px] font-bold uppercase">
                        {rec.confidence} Confidence
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{rec.message}</p>
                  <button className="text-xs text-green-400 hover:text-green-300 flex items-center gap-1 font-bold uppercase tracking-wider">
                    Full Report <ChevronRight className="w-3 h-3" />
                  </button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Bottom highlights - Community and Market */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="bg-[#111] border-gray-800 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-orange-400" />
                Community
              </h3>
              <Link to="/community" className="text-xs text-orange-400 hover:underline uppercase font-bold">View Forum</Link>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {communityPosts.map((post, i) => (
                <div key={i} className="p-3 bg-black/40 rounded-lg border border-gray-900 flex items-center justify-between">
                  <span className="text-sm text-gray-300 font-medium">{post.title}</span>
                  <Badge className="bg-orange-500/10 text-orange-400 border-0">{post.replies} replies</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-[#111] border-gray-800 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-yellow-400" />
                Marketplace
              </h3>
              <Link to="/marketplace" className="text-xs text-yellow-400 hover:underline uppercase font-bold">Storefront</Link>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {marketplaceItems.map((item, i) => (
                <div key={i} className="p-3 bg-black/40 rounded-lg border border-gray-900 flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-300 block font-medium">{item.name}</span>
                    <span className="text-[10px] text-gray-500 uppercase font-bold">{item.seller}</span>
                  </div>
                  <span className="text-green-400 font-bold">₹{item.price}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}