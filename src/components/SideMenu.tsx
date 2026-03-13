import React from 'react';
import {
  IonMenu, IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonIcon, IonLabel, IonMenuToggle, IonNote, IonText
} from '@ionic/react';
import { 
  grid, time, person, people, hardwareChip, logOut, settings, leaf
} from 'ionicons/icons';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SideMenu: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const isAdmin = user?.roles?.includes('ADMIN');

  const menuItems = [
    { title: 'Dashboard', path: '/dashboard', icon: grid, show: true },
    { title: 'Historial', path: '/history', icon: time, show: true },
    { title: 'Mi Perfil', path: '/profile', icon: person, show: true },
    { title: 'Gestión Usuarios', path: '/admin/users', icon: people, show: isAdmin },
    { title: 'Dispositivos IoT', path: '/admin/devices', icon: hardwareChip, show: isAdmin },
  ];

  return (
    <IonMenu contentId="main" type="overlay" style={{ '--width': '280px' }}>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--padding-top': '40px', '--padding-bottom': '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '0 20px' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)',
              width: '45px',
              height: '45px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px'
            }}>
              <IonIcon icon={leaf} style={{ color: '#fff', fontSize: '24px' }} />
            </div>
            <div>
              <IonText color="dark">
                <h2 style={{ margin: 0, fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.5px' }}>WeatherCorp</h2>
              </IonText>
              <IonNote style={{ fontSize: '0.8rem' }}>v2.4.0 High-Safety</IonNote>
            </div>
          </div>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding-top">
        <IonList lines="none" style={{ background: 'transparent' }}>
          {menuItems.filter(item => item.show).map((item, index) => (
            <IonMenuToggle key={index} autoHide={false}>
              <IonItem 
                button 
                routerLink={item.path} 
                routerDirection="none"
                detail={false}
                style={{
                  '--background': location.pathname === item.path ? 'rgba(79, 70, 229, 0.08)' : 'transparent',
                  '--border-radius': '12px',
                  'margin': '4px 15px',
                  '--color': location.pathname === item.path ? 'var(--ion-color-primary)' : 'var(--ion-color-dark)',
                }}
              >
                <IonIcon 
                  slot="start" 
                  icon={item.icon} 
                  color={location.pathname === item.path ? 'primary' : 'medium'}
                  style={{ fontSize: '20px' }}
                />
                <IonLabel style={{ fontWeight: location.pathname === item.path ? 700 : 500 }}>
                  {item.title}
                </IonLabel>
              </IonItem>
            </IonMenuToggle>
          ))}
        </IonList>

        <div style={{ position: 'absolute', bottom: '20px', width: '100%', padding: '0 15px' }}>
          <IonItem 
            button 
            onClick={logout} 
            lines="none" 
            style={{ 
              '--background': 'rgba(239, 68, 68, 0.05)', 
              '--border-radius': '12px',
              '--color': 'var(--ion-color-danger)'
            }}
          >
            <IonIcon slot="start" icon={logOut} color="danger" />
            <IonLabel style={{ fontWeight: 600 }}>Cerrar Sesión</IonLabel>
          </IonItem>
        </div>
      </IonContent>
    </IonMenu>
  );
};

export default SideMenu;
