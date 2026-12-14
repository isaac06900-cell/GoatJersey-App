import { colors } from '@/shared/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

type Icono = keyof typeof Ionicons.glyphMap;

const icono =
  (activo: Icono, inactivo: Icono) =>
  ({ color, size, focused }: { color: unknown; size: number; focused: boolean }) => (
    <Ionicons name={focused ? activo : inactivo} size={size} color={color as string} />
  );

// Pestañas con sesión iniciada: Inicio, Mi colección y Explorar.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#6B7177',
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Inicio', tabBarIcon: icono('home', 'home-outline') }} />
      <Tabs.Screen name="coleccion" options={{ title: 'Mi colección', tabBarIcon: icono('shirt', 'shirt-outline') }} />
      <Tabs.Screen name="explorar" options={{ title: 'Explorar', tabBarIcon: icono('search', 'search-outline') }} />
    </Tabs>
  );
}
