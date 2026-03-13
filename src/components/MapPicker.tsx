import React, { useEffect, useRef } from 'react';
import { IonButton, IonIcon } from '@ionic/react';
import { closeCircle } from 'ionicons/icons';

interface MapPickerProps {
  onLocationSelect: (lat: number, lon: number, name: string) => void;
  onClose: () => void;
  initialLat?: number;
  initialLon?: number;
}

declare const L: any;

const MapPicker: React.FC<MapPickerProps> = ({ onLocationSelect, onClose, initialLat = 40.4168, initialLon = -3.7038 }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Inicializar mapa si no existe
    if (!mapRef.current) {
      mapRef.current = L.map(mapContainerRef.current).setView([initialLat, initialLon], 6);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapRef.current);

      markerRef.current = L.marker([initialLat, initialLon], { draggable: true }).addTo(mapRef.current);

      mapRef.current.on('click', (e: any) => {
        const { lat, lng } = e.latlng;
        markerRef.current.setLatLng([lat, lng]);
        updateLocation(lat, lng);
      });

      markerRef.current.on('dragend', (e: any) => {
        const { lat, lng } = e.target.getLatLng();
        updateLocation(lat, lng);
      });
    }

    // Limpieza
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const updateLocation = async (lat: number, lon: number) => {
    try {
      // Intento de geocodificación inversa simple para dar un nombre
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await res.json();
      const name = data.display_name.split(',')[0] || "Ubicación Seleccionada";
      onLocationSelect(lat, lon, name);
    } catch (e) {
      onLocationSelect(lat, lon, `${lat.toFixed(2)}, ${lon.toFixed(2)}`);
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '20px', overflow: 'hidden', border: '2px solid var(--ion-color-primary)' }}>
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
      <IonButton 
        fill="clear" 
        onClick={onClose} 
        style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 1000, '--color': '#000' }}
      >
        <IonIcon icon={closeCircle} style={{ fontSize: '30px' }} />
      </IonButton>
      <div style={{ 
        position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', 
        zIndex: 1000, background: 'rgba(255,255,255,0.9)', padding: '10px 20px', 
        borderRadius: '15px', fontWeight: 700, pointerEvents: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' 
      }}>
        Toca el mapa para elegir sitio
      </div>
    </div>
  );
};

export default MapPicker;
