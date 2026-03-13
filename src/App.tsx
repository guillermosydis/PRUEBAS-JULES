import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

import ProfilePage from './pages/ProfilePage';
import UserManagementPage from './pages/admin/UserManagementPage';

import SideMenu from './components/SideMenu';

setupIonicReact();

const App: React.FC = () => (
  <IonApp>
    <AuthProvider>
      <IonReactRouter>
        <SideMenu />
        <IonRouterOutlet id="main">
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/dashboard" component={Dashboard} allowedRoles={['USER', 'ADMIN']} />
          <ProtectedRoute exact path="/history" component={History} allowedRoles={['USER', 'ADMIN']} />
          <ProtectedRoute exact path="/profile" component={ProfilePage} allowedRoles={['USER', 'ADMIN']} />
          <ProtectedRoute exact path="/admin/users" component={UserManagementPage} allowedRoles={['ADMIN']} />
          <Route exact path="/" render={() => <Redirect to="/dashboard" />} />
        </IonRouterOutlet>
      </IonReactRouter>
    </AuthProvider>
  </IonApp>
);

export default App;
