import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import type { Farm, FarmHealth } from './FarmCard';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Create custom colored markers
const createColoredIcon = (health: FarmHealth) => {
  const color =
    health === 'healthy' ? '#48D87D' : health === 'warning' ? '#eab308' : '#ef4444';

  const svgIcon = `
    <svg width="25" height="41" viewBox="0 0 25 41" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.5 0C5.596 0 0 5.596 0 12.5c0 9.375 12.5 28.125 12.5 28.125S25 21.875 25 12.5C25 5.596 19.404 0 12.5 0z" fill="${color}"/>
      <circle cx="12.5" cy="12.5" r="6" fill="white"/>
    </svg>
  `;

  return L.divIcon({
    html: svgIcon,
    className: 'custom-marker',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};

interface FarmMapProps {
  farms: Farm[];
}

// Component to update map view when farms change
function MapUpdater({ farms }: { farms: Farm[] }) {
  const map = useMap();

  useEffect(() => {
    if (farms.length > 0) {
      const bounds = L.latLngBounds(farms.map((f) => f.coordinates));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [farms, map]);

  return null;
}

export default function FarmMap({ farms }: FarmMapProps) {
  const navigate = useNavigate();

  // Default center (if no farms)
  const defaultCenter: [number, number] = [39.8283, -98.5795]; // Center of USA
  const center = farms.length > 0 ? farms[0].coordinates : defaultCenter;

  return (
    <div className="w-full h-[400px] rounded-xl overflow-hidden border border-gray-800">
      <MapContainer
        center={center}
        zoom={farms.length > 0 ? 6 : 4}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {farms.length > 0 && <MapUpdater farms={farms} />}

        {farms.map((farm) => (
          <Marker
            key={farm.id}
            position={farm.coordinates}
            icon={createColoredIcon(farm.health)}
            eventHandlers={{
              click: () => {
                navigate(`/farms/${farm.id}`);
              },
            }}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-base mb-1">{farm.name}</h3>
                <p className="text-sm text-gray-600 mb-1">{farm.location}</p>
                <p className="text-sm mb-1">
                  <strong>Crops:</strong> {farm.fields.map(f => f.cropType).join(', ')}
                </p>
                <p className="text-sm mb-2">
                  <strong>Status:</strong>{' '}
                  <span
                    className={
                      farm.health === 'healthy'
                        ? 'text-green-600'
                        : farm.health === 'warning'
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }
                  >
                    {farm.health === 'healthy'
                      ? 'Healthy'
                      : farm.health === 'warning'
                      ? 'Needs Attention'
                      : 'Critical'}
                  </span>
                </p>
                <p className="text-xs text-gray-500">Last updated: {farm.lastUpdated}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
