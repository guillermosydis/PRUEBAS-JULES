import React from 'react';
import { 
  IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, 
  IonGrid, IonRow, IonCol, IonIcon, IonBadge, IonText, IonNote
} from '@ionic/react';
import { 
  thermometerOutline, waterOutline, leafOutline, sunnyOutline, 
  timeOutline, businessOutline 
} from 'ionicons/icons';
import type { WeatherData } from '../hooks/useRealTimeWeather';
import './WeatherCard.css';

interface WeatherCardProps {
  data: WeatherData;
  onRefresh: () => Promise<void>;
}

const formatTimestamp = (ts: string) => {
  try {
    const date = new Date(ts);
    return isNaN(date.getTime()) ? ts : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return ts;
  }
};

const WeatherCard: React.FC<WeatherCardProps> = ({ data }) => {
  return (
    <IonCard className="glass-card main-weather-card animate-fade-in">
      <div className="card-gradient-overlay"></div>
      
      <IonCardHeader>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
              <IonIcon icon={businessOutline} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }} />
              <IonCardSubtitle style={{ color: 'rgba(255,255,255,0.8)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                Estación Digital
              </IonCardSubtitle>
            </div>
            <IonCardTitle style={{ color: '#fff', fontSize: '1.8rem', fontWeight: 800 }}>
              {data.locationName || 'Estación Central'}
            </IonCardTitle>
          </div>
          <div className="weather-icon-wrapper">
            <IonIcon icon={sunnyOutline} className="big-weather-icon" />
          </div>
        </div>
      </IonCardHeader>

      <IonCardContent>
        <div className="temperature-hero">
          <span className="temp-value">{data.temperature.toFixed(1)}</span>
          <span className="temp-unit">°C</span>
        </div>

        <IonGrid className="ion-no-padding">
          <IonRow>
            <IonCol size="4" className="weather-stat-col">
              <div className="stat-module">
                <IonIcon icon={waterOutline} color="secondary" />
                <IonText color="medium" style={{ fontSize: '0.75rem' }}>Humedad</IonText>
                <div className="stat-value">{data.humidity}%</div>
              </div>
            </IonCol>
            <IonCol size="4" className="weather-stat-col">
              <div className="stat-module">
                <IonIcon icon={leafOutline} color="success" />
                <IonText color="medium" style={{ fontSize: '0.75rem' }}>Viento</IonText>
                <div className="stat-value">{data.windSpeed} <span style={{fontSize: '0.7rem'}}>km/h</span></div>
              </div>
            </IonCol>
            <IonCol size="4" className="weather-stat-col">
              <div className="stat-module">
                <IonIcon icon={thermometerOutline} color="warning" />
                <IonText color="medium" style={{ fontSize: '0.75rem' }}>Índice UV</IonText>
                <div className="stat-value">{data.uvIndex}</div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>

        <div className="card-footer-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <IonIcon icon={timeOutline} color="medium" />
            <IonNote color="medium">Sincronizado: {formatTimestamp(data.timestamp)}</IonNote>
          </div>
          <IonBadge color="success" mode="ios" style={{ fontWeight: 700 }}>REAL-TIME</IonBadge>
        </div>
      </IonCardContent>
    </IonCard>
  );
};

export default WeatherCard;
