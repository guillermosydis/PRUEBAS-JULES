import React, { useState, useRef } from 'react';
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, 
  IonGrid, IonRow, IonCol, IonButton, IonIcon,
  IonButtons, IonMenuButton, IonText, IonNote, IonSpinner, IonModal, IonToast
} from '@ionic/react';
import { person, locationOutline, mapOutline, settingsOutline, chevronDownOutline } from 'ionicons/icons';
import WeatherCard from '../components/WeatherCard';
import MapPicker from '../components/MapPicker';
import { useRealTimeWeather } from '../hooks/useRealTimeWeather';
import { useHistory } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState({
    name: 'Madrid, ES',
    lat: 40.4168,
    lon: -3.7038
  });
  
  const [showMap, setShowMap] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const { weather } = useRealTimeWeather(10000, selectedLocation.lat, selectedLocation.lon);
  const history = useHistory();

  const handleLocationSelect = (lat: number, lon: number, name: string) => {
    setSelectedLocation({ name, lat, lon });
    setShowToast(true);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton color="primary" />
          </IonButtons>
          <IonTitle>Resumen Global</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <div className="animate-fade-in" style={{ marginBottom: '20px' }}>
          <IonText color="dark">
            <h1 style={{ fontWeight: 800, fontSize: '2.2rem', margin: '0 0 5px 0' }}>Hola, Admin</h1>
          </IonText>
          <div 
            onClick={() => setShowMap(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
          >
            <IonIcon icon={locationOutline} color="primary" />
            <IonText style={{ fontWeight: 600, fontSize: '1.2rem', color: 'var(--ion-color-dark)' }}>
              {selectedLocation.name}
            </IonText>
            <IonIcon icon={chevronDownOutline} color="medium" style={{ fontSize: '1rem' }} />
          </div>
        </div>

        <IonGrid className="ion-no-padding">
          <IonRow>
            <IonCol size="12">
              {weather ? (
                <WeatherCard data={{...weather, locationName: selectedLocation.name}} onRefresh={async () => {}} />
              ) : (
                <div style={{ textAlign: 'center', padding: '50px', background: 'rgba(255,255,255,0.5)', borderRadius: '30px' }} className="glass-card">
                  <IonSpinner name="crescent" color="primary"></IonSpinner>
                  <p style={{ marginTop: '10px', fontWeight: 500 }}>Sincronizando con satélites...</p>
                </div>
              )}
            </IonCol>
          </IonRow>

          <IonRow style={{ marginTop: '20px' }}>
            <IonCol size="12">
              <div 
                className="glass-card ion-padding animate-fade-in" 
                onClick={() => setShowMap(true)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                  borderRadius: '25px',
                  boxShadow: '0 10px 20px rgba(79, 70, 229, 0.3)',
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                  <div style={{ background: 'rgba(255,255,255,0.2)', padding: '12px', borderRadius: '15px' }}>
                    <IonIcon icon={mapOutline} style={{ fontSize: '1.8rem', color: '#fff' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontWeight: 700, color: '#fff' }}>Selector de Sitio</h3>
                    <IonNote style={{ color: 'rgba(255,255,255,0.8)' }}>Toca para elegir cualquier punto</IonNote>
                  </div>
                </div>
                <IonButton fill="clear" style={{ '--color': '#fff', fontWeight: 800 }}>
                  MAPA
                </IonButton>
              </div>
            </IonCol>
          </IonRow>

          <IonRow style={{ marginTop: '20px' }}>
            <IonCol size="6">
              <div className="glass-card ion-padding" style={{ height: '100%', textAlign: 'center' }}>
                <IonButton fill="clear" onClick={() => history.push('/profile')} style={{ height: 'auto', width: '100%' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0' }}>
                    <div style={{ background: 'var(--ion-color-light)', padding: '15px', borderRadius: '20px', marginBottom: '10px' }}>
                      <IonIcon icon={settingsOutline} style={{ fontSize: '2rem' }} color="medium" />
                    </div>
                    <IonText style={{ fontWeight: 700, color: 'var(--ion-color-dark)' }}>Ajustes</IonText>
                  </div>
                </IonButton>
              </div>
            </IonCol>
            
            <IonCol size="6">
              <div className="glass-card ion-padding" style={{ height: '100%', textAlign: 'center' }}>
                <IonButton fill="clear" onClick={() => history.push('/profile')} style={{ height: 'auto', width: '100%' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 0' }}>
                    <div style={{ background: 'var(--ion-color-light)', padding: '15px', borderRadius: '20px', marginBottom: '10px' }}>
                      <IonIcon icon={person} style={{ fontSize: '2rem' }} color="primary" />
                    </div>
                    <IonText style={{ fontWeight: 700, color: 'var(--ion-color-dark)' }}>Mi Perfil</IonText>
                  </div>
                </IonButton>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        <IonModal 
          isOpen={showMap} 
          onDidDismiss={() => setShowMap(false)}
          mode="ios"
          breakpoints={[0, 0.7, 0.9]}
          initialBreakpoint={0.7}
        >
          <IonContent className="ion-padding">
            <h2 style={{ fontWeight: 800, textAlign: 'center', marginBottom: '20px' }}>Selecciona Ubicación</h2>
            <MapPicker 
              initialLat={selectedLocation.lat}
              initialLon={selectedLocation.lon}
              onLocationSelect={handleLocationSelect} 
              onClose={() => setShowMap(false)} 
            />
            <IonButton expand="block" mode="ios" style={{ marginTop: '20px', height: '54px', '--border-radius': '15px' }} onClick={() => setShowMap(false)}>
              Confirmar Sitio
            </IonButton>
          </IonContent>
        </IonModal>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={`Ubicación actualizada a: ${selectedLocation.name}`}
          duration={2000}
          mode="ios"
          color="primary"
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default Dashboard;
