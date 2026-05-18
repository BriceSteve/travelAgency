Voici les dépendances nécessaires pour utiliser une API Spring Boot dans React.js :

## Dépendances principales

### 1. **Axios** (Recommandé)
```bash
npm install axios
```
ou
```bash
yarn add axios
```

### 2. **Fetch API** (Native - pas d'installation nécessaire)
Déjà incluse dans les navigateurs modernes.

## Dépendances optionnelles utiles

### 3. **Gestion d'état**
```bash
# Pour la gestion d'état global
npm install @reduxjs/toolkit react-redux

# Ou pour un state management plus simple
npm install zustand

# Ou pour le contexte React
npm install react-query @tanstack/react-query
```

### 4. **Gestion des formulaires**
```bash
npm install react-hook-form
npm install yup @hookform/resolvers
```

### 5. **Gestion des dates**
```bash
npm install date-fns
# ou
npm install moment
```

### 6. **Notifications/toasts**
```bash
npm install react-toastify
# ou
npm install sonner
```

### 7. **Routing**
```bash
npm install react-router-dom
```

### 8. **Types TypeScript** (si vous utilisez TypeScript)
```bash
npm install @types/react @types/react-dom
```

## Exemple de configuration Axios

```javascript
// src/api/axiosConfig.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // URL de votre API Spring Boot
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour les requêtes
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour les réponses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Rediriger vers la page de login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

## Exemple d'utilisation

```javascript
// src/services/userService.js
import api from '../api/axiosConfig';

export const userService = {
  // GET
  getUsers: () => api.get('/users'),
  
  // GET by ID
  getUserById: (id) => api.get(`/users/${id}`),
  
  // POST
  createUser: (userData) => api.post('/users', userData),
  
  // PUT
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  
  // DELETE
  deleteUser: (id) => api.delete(`/users/${id}`),
};
```

## Exemple de composant React

```jsx
// src/components/UserList.js
import React, { useState, useEffect } from 'react';
import { userService } from '../services/userService';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await userService.getUsers();
      setUsers(response.data);
    } catch (err) {
      setError('Erreur lors du chargement des utilisateurs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div>Erreur: {error}</div>;

  return (
    <div>
      <h2>Liste des utilisateurs</h2>
      {users.map(user => (
        <div key={user.id}>
          <p>{user.name} - {user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
```

## package.json typique

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "axios": "^1.6.0",
    "react-router-dom": "^6.8.0",
    "react-hook-form": "^7.47.0",
    "react-toastify": "^9.1.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0"
  }
}
```

Ces dépendances vous permettront de communiquer efficacement avec votre API Spring Boot depuis votre application React.js.