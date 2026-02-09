import { useState, useMemo } from 'react';
import { Plus, Search, Filter, Sprout } from 'lucide-react';
import FarmCard, { type Farm } from './FarmCard';
import AddFarmModal from './AddFarmModal';
import FarmMap from './FarmMap';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';

// Mock data
const INITIAL_FARMS: Farm[] = [
  {
    id: '1',
    name: 'Awadh Sona Farm',
    location: 'Lucknow, UP',
    fields: [
      { fieldName: 'North Zone', cropType: 'Wheat', fieldArea: 3.5, soilType: 'Alluvial' },
      { fieldName: 'East Zone', cropType: 'Rice', fieldArea: 1.5, soilType: 'Alluvial' },
    ],
    health: 'healthy',
    soilMoisture: 68,
    temperature: 24,
    humidity: 65,
    lastUpdated: '2 hours ago',
    coordinates: [26.8467, 80.9462],
  },
  {
    id: '2',
    name: 'Gomti Organic Fields',
    location: 'Sitapur, UP',
    fields: [
      { fieldName: 'Block A', cropType: 'Sugarcane', fieldArea: 2, soilType: 'Loamy' },
      { fieldName: 'Block B', cropType: 'Barley', fieldArea: 1, soilType: 'Loamy' },
    ],
    health: 'warning',
    soilMoisture: 45,
    temperature: 28,
    humidity: 58,
    lastUpdated: '5 hours ago',
    coordinates: [27.5614, 80.6778],
  },
  {
    id: '3',
    name: 'Sitapur Harvest',
    location: 'Kanpur, UP',
    fields: [
      { fieldName: 'Main Plot', cropType: 'Wheat', fieldArea: 2.5, soilType: 'Clay' },
      { fieldName: 'Side Plot', cropType: 'Potato', fieldArea: 1.5, soilType: 'Clay' },
    ],
    health: 'critical',
    soilMoisture: 32,
    temperature: 31,
    humidity: 45,
    lastUpdated: '1 hour ago',
    coordinates: [26.4499, 80.3319],
  },
  {
    id: '4',
    name: 'Lakhnawi Field',
    location: 'Barabanki, UP',
    fields: [
      { fieldName: 'Sector 1', cropType: 'Rice', fieldArea: 4, soilType: 'Black' },
      { fieldName: 'Sector 2', cropType: 'Mentha', fieldArea: 2, soilType: 'Black' },
    ],
    health: 'healthy',
    soilMoisture: 72,
    temperature: 22,
    humidity: 70,
    lastUpdated: '30 minutes ago',
    coordinates: [26.9189, 81.1895],
  },
];

export default function FarmsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingFarm, setEditingFarm] = useState<Farm | null>(null);
  const [farms, setFarms] = useState<Farm[]>(INITIAL_FARMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCrop, setFilterCrop] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Get unique crops for filter
  const allCrops = useMemo(() => {
    const crops = new Set<string>();
    farms.forEach((farm) => farm.fields.forEach((field) => crops.add(field.cropType)));
    return Array.from(crops).sort();
  }, [farms]);

  // Filter and sort farms
  const filteredFarms = useMemo(() => {
    let result = [...farms];

    // Search filter
    if (searchQuery) {
      result = result.filter((farm) =>
        farm.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Crop filter
    if (filterCrop !== 'all') {
      result = result.filter((farm) => farm.fields.some(field => field.cropType === filterCrop));
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'health':
          const healthOrder = { critical: 0, warning: 1, healthy: 2 };
          return healthOrder[a.health as keyof typeof healthOrder] - healthOrder[b.health as keyof typeof healthOrder];
        case 'location':
          return a.location.localeCompare(b.location);
        default:
          return 0;
      }
    });

    return result;
  }, [farms, searchQuery, filterCrop, sortBy]);

  const handleAddFarm = (farmData: Omit<Farm, 'id' | 'lastUpdated'>) => {
    const newFarm: Farm = {
      ...farmData,
      id: Date.now().toString(),
      lastUpdated: 'Just now',
    };
    setFarms([...farms, newFarm]);
  };

  const handleEditFarm = (farm: Farm) => {
    setEditingFarm(farm);
    setIsAddModalOpen(true);
  };

  const handleUpdateFarm = (farmData: Omit<Farm, 'id' | 'lastUpdated'>) => {
    if (!editingFarm) return;

    setFarms(
      farms.map((f) =>
        f.id === editingFarm.id
          ? { ...farmData, id: f.id, lastUpdated: 'Just now' }
          : f
      )
    );
    setEditingFarm(null);
  };

  const handleDeleteFarm = (id: string) => {
    setFarms(farms.filter((f) => f.id !== id));
  };

  const handleCloseModal = () => {
    setIsAddModalOpen(false);
    setEditingFarm(null);
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
          <div>
            <h1 className="text-3xl text-white mb-2 font-bold leading-tight">My Farms</h1>
            <p className="text-gray-400">
              Manage all your farms, monitor crop health, and track sensors.
            </p>
          </div>
          <Button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-green-500 hover:bg-green-600 text-black sm:w-auto font-semibold shadow-lg shadow-green-500/20"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add New Farm
          </Button>
        </div>

        {/* Filters & Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {/* Search */}
          <div className="relative sm:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search farms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-900 border-gray-800 text-white placeholder:text-gray-500 focus:border-green-500"
            />
          </div>

          {/* Crop Filter */}
          <Select value={filterCrop} onValueChange={setFilterCrop}>
            <SelectTrigger className="bg-gray-900 border-gray-800 text-white focus:border-green-500">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by crop" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-gray-800 text-white">
              <SelectItem value="all">All Crops</SelectItem>
              {allCrops.map((crop) => (
                <SelectItem key={crop} value={crop}>{crop}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="bg-gray-900 border-gray-800 text-white focus:border-green-500">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-gray-900 border-gray-800 text-white">
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="health">Health Status</SelectItem>
              <SelectItem value="location">Location</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Farms Grid */}
      {filteredFarms.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
            {filteredFarms.map((farm) => (
              <FarmCard
                key={farm.id}
                farm={farm}
                onDelete={handleDeleteFarm}
                onEdit={handleEditFarm}
              />
            ))}
          </div>

          {/* Map Section */}
          <div className="mt-8">
            <h2 className="text-2xl text-white mb-4 font-semibold">Farm Locations</h2>
            <div className="rounded-xl overflow-hidden border border-gray-800 shadow-xl">
              <FarmMap farms={filteredFarms} />
            </div>
          </div>
        </>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-16 px-4">
          <div className="max-w-md w-full text-center">
            <div className="mb-6 opacity-20 flex justify-center">
              <Sprout size={120} className="text-gray-500" />
            </div>
            <h3 className="text-2xl text-white mb-2">
              {searchQuery || filterCrop !== 'all'
                ? 'No farms found'
                : "You haven't added any farms yet"}
            </h3>
            <p className="text-gray-400 mb-6">
              {searchQuery || filterCrop !== 'all'
                ? 'Try adjusting your search or filters '
                : 'Start monitoring your agricultural operations by adding your first farm'}
            </p>
            <Button
              onClick={() => {
                setSearchQuery('');
                setFilterCrop('all');
                if (farms.length === 0) {
                  setIsAddModalOpen(true);
                }
              }}
              className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold"
            >
              <Plus className="h-5 w-5 mr-2" />
              {farms.length === 0 ? 'Add Your First Farm' : 'Clear Filters'}
            </Button>
          </div>
        </div>
      )}

      {/* Add/Edit Farm Modal */}
      <AddFarmModal
        isOpen={isAddModalOpen}
        onClose={handleCloseModal}
        onSave={editingFarm ? handleUpdateFarm : handleAddFarm}
        editingFarm={editingFarm}
      />
    </div>
  );
}
