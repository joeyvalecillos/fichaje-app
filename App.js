// Importamos React (necesario para usar JSX, como <View>, <Text>, etc.)
import React from 'react';

// Proveedor de estilos de React Native Paper (tema, colores, componentes)
import { PaperProvider } from 'react-native-paper';

// Contenedor principal de navegación para gestionar todas las pantallas
import { NavigationContainer } from '@react-navigation/native';

// Importa el sistema de navegación (Stack Navigator)
import AppNavigator from './src/navigation/AppNavigator';

// Importa el contexto de autenticación, estado global del usuario
import { AuthProvider } from './src/context/AuthContext';

// Componente principal de la aplicación
export default function App() {
  return (

    // PaperProvider envuelve toda la app para aplicar estilos globales
    <PaperProvider>

      {/* AuthProvider permite compartir el estado del usuario en toda la app */}
      <AuthProvider>

        {/* NavigationContainer gestiona la navegación entre pantallas */}
        <NavigationContainer>

          {/* Aquí se renderizan las pantallas (Login, Home, etc.) */}
          <AppNavigator />

        </NavigationContainer>
      </AuthProvider>
    </PaperProvider>
  );
}