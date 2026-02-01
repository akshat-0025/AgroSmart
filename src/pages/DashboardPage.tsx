import { useNavigate } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl text-white mb-2 font-bold">Dashboard</h1>
          <p className="text-gray-400">Welcome back, Farmer! Here's an overview of your operations.</p>
        </div>

        {/* Success Message */}
        <div className="bg-[#48D87D]/10 border border-[#48D87D]/20 rounded-lg p-6 text-center mb-6">
          <h2 className="text-xl text-white mb-2">
            🎉 Successfully Logged In!
          </h2>
          <p className="text-gray-400 mb-4">
            Your AgroSmart dashboard is ready. Start monitoring your farm with intelligent IoT solutions.
          </p>
          <Button
            onClick={() => navigate('/farms')}
            className="bg-[#48D87D] hover:bg-[#3bc56d] text-black"
          >
            Manage My Farms
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[
            { label: 'Active Sensors', value: '12', path: '/sensors' },
            { label: 'Soil Moisture', value: '68%', path: '/analysis' },
            { label: 'Temperature', value: '24°C', path: '/weather' },
          ].map((stat) => (
            <div
              key={stat.label}
              onClick={() => navigate(stat.path)}
              className="bg-[#1a1a1a] border border-gray-800 rounded-lg p-6 hover:border-green-500/50 transition-all cursor-pointer hover:shadow-lg hover:shadow-green-500/5"
            >
              <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl text-white">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}