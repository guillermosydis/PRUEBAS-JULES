import React, { useState } from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonList, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
  IonToggle, IonButton, IonListHeader, IonIcon,
  IonButtons, IonMenuButton, IonModal, IonToast
} from '@ionic/react';
import { personCircle, lockClosed, logOut, save, chevronForward } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const [units, setUnits] = useState('Celsius');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  const history = useHistory();

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => {
      history.push('/dashboard');
    }, 1000);
  };

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton color="primary" />
          </IonButtons>
          <IonTitle>Configuración</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent fullscreen className="ion-padding">
        <div className="animate-fade-in" style={{ textAlign: 'center', padding: '30px 0' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <IonIcon icon={personCircle} style={{ fontSize: '100px' }} color="primary" />
            <div style={{ 
              position: 'absolute', bottom: '5px', right: '5px', 
              background: 'var(--ion-color-success)', width: '20px', height: '20px', 
              borderRadius: '50%', border: '3px solid #fff' 
            }} />
          </div>
          <h2 style={{ fontWeight: 800, margin: '10px 0 5px' }}>Administrador</h2>
          <p style={{ color: 'var(--ion-color-medium)', margin: 0 }}>admin@weather.corp</p>
        </div>

        <div className="glass-card ion-margin-bottom animate-fade-in" style={{ padding: '10px' }}>
          <IonList lines="none" style={{ background: 'transparent' }}>
            <IonListHeader style={{ paddingStart: '10px' }}>
              <IonLabel style={{ fontWeight: 700, color: 'var(--ion-color-primary)' }}>PREFERENCIAS</IonLabel>
            </IonListHeader>

            <IonItem style={{ '--background': 'transparent' }}>
              <IonLabel>Unidades</IonLabel>
              <IonSelect value={units} onIonChange={e => setUnits(e.detail.value)} interface="popover">
                <IonSelectOption value="Celsius">Celsius (°C)</IonSelectOption>
                <IonSelectOption value="Fahrenheit">Fahrenheit (°F)</IonSelectOption>
              </IonSelect>
            </IonItem>

            <IonItem style={{ '--background': 'transparent' }}>
              <IonLabel>Notificaciones Push</IonLabel>
              <IonToggle 
                checked={notificationsEnabled} 
                onIonChange={e => setNotificationsEnabled(e.detail.checked)} 
                slot="end"
              />
            </IonItem>
          </IonList>
        </div>

        <div className="glass-card animate-fade-in" style={{ padding: '10px' }}>
          <IonList lines="none" style={{ background: 'transparent' }}>
            <IonListHeader style={{ paddingStart: '10px' }}>
              <IonLabel style={{ fontWeight: 700, color: 'var(--ion-color-primary)' }}>SEGURIDAD</IonLabel>
            </IonListHeader>
            <IonItem button onClick={() => setShowPasswordModal(true)} style={{ '--background': 'transparent' }}>
              <IonIcon icon={lockClosed} slot="start" color="primary" />
              <IonLabel>Cambiar Contraseña</IonLabel>
              <IonIcon icon={chevronForward} slot="end" color="medium" style={{ fontSize: '14px' }} />
            </IonItem>
          </IonList>
        </div>

        <div style={{ padding: '30px 10px' }}>
          <IonButton expand="block" mode="ios" style={{ height: '54px', '--border-radius': '15px' }} onClick={handleSave}>
            <IonIcon icon={save} slot="start" />
            Guardar Cambios
          </IonButton>
          <IonButton expand="block" fill="clear" color="danger" style={{ marginTop: '10px' }}>
            <IonIcon icon={logOut} slot="start" />
            Cerrar Sesión
          </IonButton>
        </div>

        {/* Password Modal */}
        <IonModal 
          isOpen={showPasswordModal} 
          onDidDismiss={() => setShowPasswordModal(false)}
          initialBreakpoint={0.5}
          breakpoints={[0, 0.5, 0.8]}
          className="glass-card"
        >
          <IonHeader className="ion-no-border">
            <IonToolbar>
              <IonTitle>Cambiar Contraseña</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowPasswordModal(false)}>Cerrar</IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="glass-card ion-padding">
              <IonList lines="full" style={{ background: 'transparent' }}>
                <IonItem style={{ '--background': 'transparent' }}>
                  <IonLabel position="stacked">Contraseña Actual</IonLabel>
                  <IonInput type="password" placeholder="••••••••" />
                </IonItem>
                <IonItem style={{ '--background': 'transparent' }}>
                  <IonLabel position="stacked">Nueva Contraseña</IonLabel>
                  <IonInput type="password" placeholder="Mínimo 8 caracteres" />
                </IonItem>
              </IonList>
              <IonButton expand="block" mode="ios" style={{ marginTop: '20px', height: '50px', '--border-radius': '12px' }} onClick={() => setShowPasswordModal(false)}>
                Actualizar Seguridad
              </IonButton>
            </div>
          </IonContent>
        </IonModal>

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message="Perfil actualizado correctamente"
          duration={2000}
          color="success"
          mode="ios"
          position="top"
        />
      </IonContent>
    </IonPage>
  );
};

export default ProfilePage;
