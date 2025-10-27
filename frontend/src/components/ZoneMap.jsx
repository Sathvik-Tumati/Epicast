import React from 'react';
import { MapContainer, TileLayer, Circle, Popup } from 'react-leaflet';

const zoneStyles = {
  Red: { color: '#d9534f', fillColor: '#d9534f' },
  Yellow: { color: '#f0ad4e', fillColor: '#f0ad4e' },
  Green: { color: '#5cb85c', fillColor: '#5cb85c' },
};

function ZoneMap({ zones }) {
  const mapCenter = [17.3850, 78.4867]; // Hyderabad

  // Ensure zones is always an array before mapping
  const validZones = Array.isArray(zones) ? zones : [];

  return (
    <MapContainer center={mapCenter} zoom={11} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {validZones.map((zone) => (
        <Circle
          key={zone.area_id}
          center={[zone.lat, zone.lon]}
          pathOptions={zoneStyles[zone.zone_color] || { color: 'gray' }}
          radius={1500}
          fillOpacity={0.5}
        >
          <Popup>
            <b>{zone.area_name}</b><br />
            Status: <b>{zone.zone_color} Zone</b><br />
            Cluster Disease: {zone.disease_in_cluster}<br />
            Nearby Clinics Reporting: {zone.nearby_reporting_clinics}
          </Popup>
        </Circle>
      ))}
    </MapContainer>
  );
}

export default ZoneMap;