import { useEffect, useState } from "react";
import * as L from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";

import markerIcon from "../../assets/sr-marker.png";

const logoIcon = L.icon({
  iconUrl: markerIcon,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function FlyToLocation({
  lat,
  lng,
}: {
  lat: number;
  lng: number;
}) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([lat, lng], 16, {
      duration: 1.8,
    });
  }, [lat, lng, map]);

  return null;
}

export default function MapaUnidades({
  unidades,
  active,
}: any) {
  const [mapEnabled, setMapEnabled] = useState(false);

  const unidadeAtiva =
    unidades.find((u: any) => u.id === active) ||
    unidades[0];

  return (
    <div className="relative">
      {!mapEnabled && (
        <div
          onClick={() => setMapEnabled(true)}
          className="absolute inset-0 z-[1000] flex items-center justify-center bg-black/20 backdrop-blur-[2px] cursor-pointer"
        >
          <div className="bg-white/95 text-black px-6 py-3 rounded-full shadow-lg font-semibold">
            Clique para ativar o mapa
          </div>
        </div>
      )}

      <MapContainer
        center={[unidadeAtiva.lat, unidadeAtiva.lng]}
        zoom={7}
        dragging={mapEnabled}
        scrollWheelZoom={mapEnabled}
        doubleClickZoom={mapEnabled}
        touchZoom={mapEnabled}
        boxZoom={mapEnabled}
        keyboard={mapEnabled}
        style={{
          height: "400px",
          width: "100%",
        }}
        className="rounded-3xl"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToLocation
          lat={unidadeAtiva.lat}
          lng={unidadeAtiva.lng}
        />

        {unidades.map((u: any) => (
          <Marker
            key={u.id}
            position={[u.lat, u.lng]}
            icon={logoIcon}
          >
            <Popup>
              <strong>{u.nome}</strong>
              <br />
              {u.endereco}
              <br />
              {u.bairro}
              <br />
              <a
                href={u.maps}
                target="_blank"
                rel="noreferrer"
              >
                Traçar rota
              </a>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}