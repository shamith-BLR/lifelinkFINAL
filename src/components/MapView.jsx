import { MapContainer, TileLayer, Circle, CircleMarker, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

// Fix Leaflet's default marker icon path problem with Vite bundling
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow });
const bankPin = L.divIcon({ className: "bank-pin-wrap", html: '<span class="bank-pin"><span>✚</span></span>', iconSize: [34, 42], iconAnchor: [17, 39], popupAnchor: [0, -36] });

function Recenter({ center, zoom }) {
  const map = useMap();
  useEffect(() => { map.setView([center.lat, center.lng], zoom); }, [center.lat, center.lng, zoom, map]);
  return null;
}

/**
 * props:
 *  center    {lat,lng}   map centre (e.g. hospital / selected area)
 *  radiusKm  number      search radius ring
 *  donors    []          shown as APPROXIMATE area circles (never exact pins)
 *  banks     []          shown as normal markers (public facilities)
 *  zoom      number
 */
export default function MapView({ center, radiusKm, donors = [], banks = [], zoom = 12 }) {
  return (
    <MapContainer center={[center.lat, center.lng]} zoom={zoom} style={{ height: "100%", width: "100%" }}>
      <Recenter center={center} zoom={zoom} />
      {/* OpenStreetMap tiles - attribution is REQUIRED by the OSM licence */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker center={[center.lat, center.lng]} radius={8} pathOptions={{ color: "#1565c0", fillOpacity: 0.9 }}>
        <Popup>Search centre</Popup>
      </CircleMarker>
      {radiusKm && (
        <Circle center={[center.lat, center.lng]} radius={radiusKm * 1000} pathOptions={{ color: "#1565c0", weight: 1, fillOpacity: 0.05 }} />
      )}
      {donors.map((d) => (
        // Privacy: ~700 m fuzzy circle instead of an exact pin
        <Circle key={d.id} center={[d.lat, d.lng]} radius={700} pathOptions={{ color: "#c62828", fillColor: "#c62828", fillOpacity: 0.3 }}>
          <Popup>
            <strong>{d.group}</strong> donor<br />near {d.area}<br />
            <em>Approximate area only</em>
          </Popup>
        </Circle>
      ))}
      {banks.map((b) => (
        <Marker key={b.id} position={[b.lat, b.lng]} icon={bankPin}>
          <Popup>
            <strong>{b.name}</strong><br />{b.area}<br /><em>Approximate map location</em>{b.phone && <><br />{b.phone}</>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
