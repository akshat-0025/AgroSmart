import { useState } from 'react';
import { MapPin, Droplets, Thermometer, Wind, Edit, Trash2, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/app/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/app/components/ui/alert-dialog';

export type FarmHealth = 'healthy' | 'warning' | 'critical';

export interface CropField {
  fieldName: string;
  cropType: string;
  fieldArea: number;
  soilType: string;
}

export interface Farm {
  id: string;
  name: string;
  location: string;
  fields: CropField[];
  health: FarmHealth;
  soilMoisture: number;
  temperature: number;
  humidity: number;
  lastUpdated: string;
  coordinates: [number, number];
}

interface FarmCardProps {
  farm: Farm;
  onDelete: (id: string) => void;
  onEdit: (farm: Farm) => void;
}

export default function FarmCard({ farm, onDelete, onEdit }: FarmCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const navigate = useNavigate();

  const getHealthColor = (health: FarmHealth) => {
    switch (health) {
      case 'healthy':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
    }
  };

  const getHealthText = (health: FarmHealth) => {
    switch (health) {
      case 'healthy':
        return 'Healthy';
      case 'warning':
        return 'Needs Attention';
      case 'critical':
        return 'Critical';
    }
  };

  const getHealthBorderColor = (health: FarmHealth) => {
    switch (health) {
      case 'healthy':
        return 'border-green-500/20';
      case 'warning':
        return 'border-yellow-500/20';
      case 'critical':
        return 'border-red-500/20';
    }
  };

  const handleDelete = () => {
    onDelete(farm.id);
    setShowDeleteDialog(false);
  };

  return (
    <>
      <div
        className={`group relative bg-[#1a1a1a] border ${getHealthBorderColor(
          farm.health
        )} rounded-xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer`}
      >
        {/* Health Indicator */}
        <div className="absolute top-4 right-4">
          <div
            className={`${getHealthColor(
              farm.health
            )} rounded-full h-3 w-3 animate-pulse`}
          />
        </div>

        <div className="block" onClick={() => navigate(`/farms/${farm.id}`)}>
          {/* Farm Name */}
          <h3 className="text-xl text-white mb-2 pr-8">{farm.name}</h3>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-400 mb-4">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{farm.location}</span>
          </div>

          <div className="mb-4">
            <p className="text-gray-400 text-sm mb-2">Fields ({farm.fields.length}):</p>
            <div className="flex flex-wrap gap-2">
              {farm.fields.slice(0, 3).map((field, idx) => (
                <span
                  key={idx}
                  className="bg-[#2a2a2a] text-gray-300 text-xs px-3 py-1 rounded-full"
                  title={`${field.fieldName}: ${field.cropType} (${field.fieldArea} acres, ${field.soilType})`}
                >
                  {field.cropType}
                </span>
              ))}
              {farm.fields.length > 3 && (
                <span className="text-gray-500 text-xs py-1">+ {farm.fields.length - 3} more</span>
              )}
            </div>
          </div>

          {/* Health Status */}
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <div className={`${getHealthColor(farm.health)} h-2 w-2 rounded-full`} />
              <span className="text-sm text-gray-300">{getHealthText(farm.health)}</span>
            </div>
          </div>

          {/* Sensor Data */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-[#0a0a0a] rounded-lg p-3">
              <Droplets className="h-4 w-4 text-blue-400 mb-1" />
              <p className="text-xs text-gray-400">Moisture</p>
              <p className="text-sm text-white">{farm.soilMoisture}%</p>
            </div>
            <div className="bg-[#0a0a0a] rounded-lg p-3">
              <Thermometer className="h-4 w-4 text-orange-400 mb-1" />
              <p className="text-xs text-gray-400">Temp</p>
              <p className="text-sm text-white">{farm.temperature}°C</p>
            </div>
            <div className="bg-[#0a0a0a] rounded-lg p-3">
              <Wind className="h-4 w-4 text-cyan-400 mb-1" />
              <p className="text-xs text-gray-400">Humidity</p>
              <p className="text-sm text-white">{farm.humidity}%</p>
            </div>
          </div>

          {/* Last Updated */}
          <p className="text-xs text-gray-500">Last updated: {farm.lastUpdated}</p>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 pt-4 border-t border-gray-800 flex items-center justify-between gap-2 opacity-100 transition-opacity">
          <div className="flex-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate(`/farms/${farm.id}`)}
              className="w-full border-gray-700 hover:bg-[#2a2a2a] hover:text-[#48D87D]"
            >
              <Eye className="h-4 w-4 mr-1" />
              View
            </Button>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onEdit(farm);
            }}
            className="border-gray-700 text-green-400 hover:bg-[#2a2a2a] hover:text-[#48D87D]"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowDeleteDialog(true);
            }}
            className="border-gray-700 text-red-400 hover:bg-red-500/10 hover:text-red-400"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="bg-[#1a1a1a] border-gray-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Delete Farm
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              Are you sure you want to delete "{farm.name}"? This action cannot be
              undone and will remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-[#2a2a2a] border-gray-700 text-gray-300 hover:bg-[#3a3a3a]">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-500 text-white hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
