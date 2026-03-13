import React from 'react';
import { 
  IonContent, IonPage, IonButton, IonList, IonItem, 
  IonLabel, IonInput, IonText, IonIcon, IonGrid, IonRow, IonCol 
} from '@ionic/react';
import { logInOutline, lockClosedOutline, mailOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';

const Login: React.FC = () => {
  const { login } = useAuth();
  const history = useHistory();

  const handleLogin = () => {
    login('fake-jwt-token');
    history.push('/dashboard');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="ion-padding" style={{ 
        '--background': 'linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)' 
      }}>
        <IonGrid style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <IonRow className="ion-justify-content-center">
            <IonCol size="12" sizeMd="6" sizeLg="4">
              <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '40px' }}>
                <div style={{ 
                  background: 'rgba(255, 255, 255, 0.2)', 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '20px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  margin: '0 auto 20px',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
                }}>
                  <IonIcon icon={logInOutline} style={{ fontSize: '40px', color: '#fff' }} />
                </div>
                <IonText color="light">
                  <h1 style={{ fontWeight: 800, fontSize: '2.5rem', margin: '0' }}>WeatherCorp</h1>
                  <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>Sistemas de Control Climático</p>
                </IonText>
              </div>

              <div className="glass-card ion-padding animate-fade-in">
                <div style={{ padding: '20px 10px' }}>
                  <IonList lines="none" style={{ background: 'transparent' }}>
                    <IonItem style={{ '--background': 'rgba(255,255,255,0.5)', borderRadius: '15px', marginBottom: '15px' }}>
                      <IonIcon icon={mailOutline} slot="start" color="primary" />
                      <IonInput 
                        type="email" 
                        placeholder="Correo Corporativo" 
                        value="admin@weather.corp"
                      />
                    </IonItem>
                    
                    <IonItem style={{ '--background': 'rgba(255,255,255,0.5)', borderRadius: '15px', marginBottom: '20px' }}>
                      <IonIcon icon={lockClosedOutline} slot="start" color="primary" />
                      <IonInput 
                        type="password" 
                        placeholder="Contraseña" 
                        value="********"
                      />
                    </IonItem>
                  </IonList>

                  <IonButton expand="block" onClick={handleLogin} style={{ height: '55px', '--border-radius': '15px' }}>
                    Iniciar Sesión
                  </IonButton>
                  
                  <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <IonText color="medium">
                      <p style={{ fontSize: '0.9rem' }}>¿Problemas para entrar? <strong>Contacta a IT</strong></p>
                    </IonText>
                  </div>
                </div>
              </div>
            </IonCol>
          </IonRow>
        </IonGrid>
      </IonContent>
    </IonPage>
  );
};

export default Login;
