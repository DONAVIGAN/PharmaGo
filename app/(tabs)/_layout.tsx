 import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { backgroundColor: '#006B5E' }, tabBarActiveTintColor: 'white', tabBarInactiveTintColor: 'rgba(255,255,255,0.5)' }}>
      <Tabs.Screen name="index" options={{ title: 'Accueil', tabBarIcon: () => null }} />
      <Tabs.Screen name="garde" options={{ title: 'Garde', tabBarIcon: () => null }} />
      <Tabs.Screen name="proche" options={{ title: 'Près de moi', tabBarIcon: () => null }} />
      <Tabs.Screen name="commande" options={{ title: 'Commander', tabBarIcon: () => null }} />
      <Tabs.Screen name="livraison" options={{ title: 'Livraison', tabBarIcon: () => null }} />
    </Tabs>
  );
}