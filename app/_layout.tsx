import React, { Component, ReactNode, Suspense } from 'react';
import { Platform, ActivityIndicator, View, Text, TouchableOpacity } from 'react-native';
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SQLiteProvider } from 'expo-sqlite';
import { migrateDbIfNeeded } from '../src/architecture/core/database';
import { theme } from '../src/architecture/core/theme';

class WebHMRDatabaseBoundary extends Component<{children: ReactNode}, {hasError: boolean}> {
  constructor(props: {children: ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    if (Platform.OS === 'web' && (error.name === 'NoModificationAllowedError' || error.message?.includes('createSyncAccessHandle'))) {
      return { hasError: true };
    }
    // Propagate the error if it's not the specific OPFS Web locking error
    return { hasError: false };
  }

  componentDidCatch(error: Error) {
    if (Platform.OS === 'web' && (error.name === 'NoModificationAllowedError' || error.message?.includes('createSyncAccessHandle'))) {
      console.warn('OPFS Locked. The browser has locked the SQLite file.');
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={{ flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', padding: 30 }}>
          <Text style={{ color: theme.colors.error, fontSize: 22, fontWeight: '900', marginBottom: 15 }}>Bloqueo de Base de Datos</Text>
          <Text style={{ color: theme.colors.text, fontSize: 16, textAlign: 'center', marginBottom: 10 }}>
            El sistema de archivos local de tu navegador (OPFS) está bloqueado.
          </Text>
          <Text style={{ color: theme.colors.primary, fontSize: 15, textAlign: 'center', marginBottom: 30, fontWeight: 'bold' }}>
            Esto pasa cuando tienes MÁS DE UNA PESTAÑA abierta apuntando al mismo proyecto (localhost:8081).
          </Text>
          
          <View style={{ backgroundColor: theme.colors.surface, padding: 20, borderRadius: 16 }}>
            <Text style={{ color: theme.colors.textMuted, fontSize: 14, textAlign: 'center', marginBottom: 20 }}>
              1. Cierra todas las pestañas de San Alejo.{"\n"}
              2. Abre solo UNA pestaña nueva.{"\n"}
              o haz clic abajo para forzar la recarga:
            </Text>
            
            <TouchableOpacity 
              onPress={() => window.location.reload()}
              style={{ backgroundColor: theme.colors.primary, padding: 15, borderRadius: 10, alignItems: 'center' }}
            >
              <Text style={{ color: theme.colors.black, fontWeight: 'bold', fontSize: 16 }}>Recargar Pestaña</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }
    return this.props.children;
  }
}

export default function RootLayout() {
  return (
    <WebHMRDatabaseBoundary>
      <Suspense fallback={<LoadingScreen />}>
        <SQLiteProvider databaseName="sanalejo_v3.db" onInit={migrateDbIfNeeded}>
          <ThemeProvider value={CustomDarkTheme}>
            <Stack screenOptions={{
              headerStyle: { backgroundColor: theme.colors.background },
              headerTintColor: theme.colors.text,
              headerTitleStyle: { fontWeight: 'bold' },
              contentStyle: { backgroundColor: theme.colors.background },
            }}>
              <Stack.Screen name="index" options={{ title: 'San Alejo' }} />
              <Stack.Screen name="container/[id]" options={{ title: 'Inventario' }} />
            </Stack>
            <StatusBar style="light" />
          </ThemeProvider>
        </SQLiteProvider>
      </Suspense>
    </WebHMRDatabaseBoundary>
  );
}

function LoadingScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
}

const CustomDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: theme.colors.primary,
    background: theme.colors.background,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.accent,
  },
};
