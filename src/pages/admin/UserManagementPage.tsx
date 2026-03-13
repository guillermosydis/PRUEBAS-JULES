import React, { useState, useEffect } from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonList, IonItem, IonLabel, IonButton, IonIcon,
  IonFab, IonFabButton, IonAlert, IonToast, IonBadge,
  IonButtons, IonMenuButton, IonModal, IonInput, IonSelect, IonSelectOption,
  IonNote, IonAvatar, IonSearchbar, IonGrid, IonRow, IonCol
} from '@ionic/react';
import { 
  add, pencil, trash, person, 
  close, save, peopleOutline 
} from 'ionicons/icons';

interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
}

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  
  const [formData, setFormData] = useState<User>({ name: '', email: '', role: 'USER' });
  const [isEditing, setIsEditing] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      setUsers(data || []);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  };

  const openAddModal = () => {
    setFormData({ name: '', email: '', role: 'USER' });
    setIsEditing(false);
    setShowUserModal(true);
  };

  const openEditModal = (user: User) => {
    setFormData({ ...user });
    setIsEditing(true);
    setShowUserModal(true);
  };

  const saveUser = async () => {
    if (!formData.name || !formData.email) {
      setToastMessage("Por favor rellena todos los campos");
      setShowToast(true);
      return;
    }

    try {
      const method = isEditing ? 'PUT' : 'POST';
      const url = isEditing ? `/api/users/${formData.id}` : '/api/users';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setToastMessage(isEditing ? `Usuario actualizado` : `Usuario creado`);
        setShowUserModal(false);
        setShowToast(true);
        fetchUsers();
      }
    } catch (error) {
      console.error("Error saving user", error);
    }
  };

  const confirmDelete = async () => {
    if (selectedUser) {
      try {
        await fetch(`/api/users/${selectedUser.id}`, { method: 'DELETE' });
        setUsers(users.filter(u => u.id !== selectedUser.id));
        setToastMessage(`Usuario eliminado`);
        setShowToast(true);
      } catch (error) {
        console.error("Error deleting user", error);
      }
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchText.toLowerCase()) || 
    u.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <IonPage>
      <IonHeader className="ion-no-border">
        <IonToolbar style={{ '--background': 'transparent' }}>
          <IonButtons slot="start">
            <IonMenuButton color="primary" />
          </IonButtons>
          <IonTitle>Equipo</IonTitle>
        </IonToolbar>
        <div style={{ padding: '0 16px 16px' }}>
          <h1 style={{ fontWeight: 800, fontSize: '2.2rem', margin: '0 0 10px 0' }}>Gestión</h1>
          <IonSearchbar 
            placeholder="Buscar colaborador..." 
            mode="ios"
            value={searchText}
            onIonInput={e => setSearchText(e.detail.value!)}
            style={{ '--border-radius': '15px', padding: 0 }}
          />
        </div>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        {filteredUsers.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '100px' }}>
            <IonIcon icon={peopleOutline} style={{ fontSize: '100px', opacity: 0.1 }} />
            <h3 style={{ opacity: 0.5 }}>No hay usuarios que coincidan</h3>
          </div>
        ) : (
          <IonGrid className="ion-no-padding">
            <IonRow>
              {filteredUsers.map(user => (
                <IonCol size="12" key={user.id} className="animate-fade-in">
                  <div className="glass-card ion-padding" style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <IonAvatar style={{ width: '45px', height: '45px', background: 'var(--ion-color-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <IonIcon icon={person} color="primary" style={{ fontSize: '24px' }} />
                      </IonAvatar>
                      <div>
                        <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.1rem' }}>{user.name}</h2>
                        <IonNote>{user.email}</IonNote>
                        <div style={{ marginTop: '4px' }}>
                          <IonBadge color={user.role === 'ADMIN' ? 'primary' : 'success'} mode="ios" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>
                            {user.role}
                          </IonBadge>
                        </div>
                      </div>
                    </div>
                    <IonButtons>
                      <IonButton color="primary" onClick={() => openEditModal(user)}>
                        <IonIcon icon={pencil} slot="icon-only" />
                      </IonButton>
                      <IonButton color="danger" onClick={() => { setSelectedUser(user); setShowDeleteAlert(true); }}>
                        <IonIcon icon={trash} slot="icon-only" />
                      </IonButton>
                    </IonButtons>
                  </div>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        )}

        <IonModal 
          isOpen={showUserModal} 
          onDidDismiss={() => setShowUserModal(false)}
          mode="ios"
          className="user-profile-modal"
        >
          <IonHeader className="ion-no-border">
            <IonToolbar>
              <IonTitle>{isEditing ? 'Editar Perfil' : 'Nuevo Colaborador'}</IonTitle>
              <IonButtons slot="end">
                <IonButton onClick={() => setShowUserModal(false)}>
                  <IonIcon icon={close} />
                </IonButton>
              </IonButtons>
            </IonToolbar>
          </IonHeader>
          <IonContent className="ion-padding">
            <div className="glass-card ion-padding">
              <IonList lines="none" style={{ background: 'transparent' }}>
                <IonItem style={{ '--background': 'transparent' }}>
                  <IonLabel position="stacked">Nombre</IonLabel>
                  <IonInput 
                    placeholder="Ej: Marc Zuckerberg" 
                    value={formData.name}
                    onIonInput={e => setFormData({ ...formData, name: e.detail.value! })}
                    style={{ '--padding-start': '0' }}
                  />
                </IonItem>
                <div style={{ height: '1px', background: 'var(--ion-color-light)', margin: '10px 0' }} />
                <IonItem style={{ '--background': 'transparent' }}>
                  <IonLabel position="stacked">Email</IonLabel>
                  <IonInput 
                    type="email" 
                    placeholder="mail@empresa.com" 
                    value={formData.email}
                    onIonInput={e => setFormData({ ...formData, email: e.detail.value! })}
                  />
                </IonItem>
                <div style={{ height: '1px', background: 'var(--ion-color-light)', margin: '10px 0' }} />
                <IonItem style={{ '--background': 'transparent' }}>
                  <IonLabel position="stacked">Rol</IonLabel>
                  <IonSelect 
                    value={formData.role} 
                    onIonChange={e => setFormData({ ...formData, role: e.detail.value! })}
                    interface="popover"
                  >
                    <IonSelectOption value="USER">Usuario (Lectura)</IonSelectOption>
                    <IonSelectOption value="ADMIN">Administrador</IonSelectOption>
                  </IonSelect>
                </IonItem>
              </IonList>
            </div>

            <IonButton expand="block" mode="ios" style={{ marginTop: '20px', height: '54px', '--border-radius': '15px' }} onClick={saveUser}>
              <IonIcon icon={save} slot="start" />
              {isEditing ? 'Guardar Cambios' : 'Crear Usuario'}
            </IonButton>
          </IonContent>
        </IonModal>

        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton color="primary" onClick={openAddModal} style={{ '--box-shadow': '0 8px 16px rgba(79, 70, 229, 0.4)' }}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

        <IonAlert
          isOpen={showDeleteAlert}
          onDidDismiss={() => setShowDeleteAlert(false)}
          header="Confirmar"
          message={`¿Seguro que deseas eliminar a ${selectedUser?.name}?`}
          buttons={[
            { text: 'Cancelar', role: 'cancel' },
            { text: 'Eliminar', cssClass: 'danger', handler: confirmDelete }
          ]}
        />

        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
          mode="ios"
          position="top"
        />
      </IonContent>
    </IonPage>
  );
};

export default UserManagementPage;
