 import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Accueil() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.entete}>
        <Text style={styles.titre}>🏥 PharmaGo</Text>
        <Text style={styles.sousTitre}>Votre pharmacie à portée de main</Text>
        <Text style={styles.ville}>📍 Niamey, Niger</Text>
      </View>
      <View style={styles.grille}>
        <TouchableOpacity style={[styles.carte, styles.carteGarde]} onPress={() => router.push('/(tabs)/garde')}>
          <Text style={styles.icone}>🌙</Text>
          <Text style={styles.carteTitre}>Pharmacies de garde</Text>
          <Text style={styles.carteTexte}>Ouvertes 24h/24</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.carte, styles.carteProche]} onPress={() => router.push('/(tabs)/proche')}>
          <Text style={styles.icone}>📍</Text>
          <Text style={styles.carteTitre}>Près de moi</Text>
          <Text style={styles.carteTexte}>Pharmacies à proximité</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.carte, styles.carteCommande]} onPress={() => router.push('/(tabs)/commande')}>
          <Text style={styles.icone}>💊</Text>
          <Text style={styles.carteTitre}>Commander</Text>
          <Text style={styles.carteTexte}>Ordonnance ou médicament</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.carte, styles.carteLivraison]} onPress={() => router.push('/(tabs)/livraison')}>
          <Text style={styles.icone}>🛵</Text>
          <Text style={styles.carteTitre}>Livraison</Text>
          <Text style={styles.carteTexte}>Suivi de commande</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text style={styles.infoTexte}>⏱ Réponse garantie en moins de 30 minutes</Text>
        <Text style={styles.infoTexte}>💳 Paiement via Nita ou Amana</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  entete: { backgroundColor: '#006B5E', padding: 30, paddingTop: 60, alignItems: 'center' },
  titre: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  sousTitre: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  ville: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 6 },
  grille: { flexDirection: 'row', flexWrap: 'wrap', padding: 16, gap: 12 },
  carte: { width: '47%', borderRadius: 16, padding: 20, alignItems: 'center' },
  carteGarde: { backgroundColor: '#FFF3E0' },
  carteProche: { backgroundColor: '#E8F5E9' },
  carteCommande: { backgroundColor: '#E3F2FD' },
  carteLivraison: { backgroundColor: '#FCE4EC' },
  icone: { fontSize: 36, marginBottom: 8 },
  carteTitre: { fontSize: 13, fontWeight: 'bold', color: '#1a1a2e', textAlign: 'center' },
  carteTexte: { fontSize: 11, color: '#888', textAlign: 'center', marginTop: 4 },
  info: { margin: 16, backgroundColor: 'white', borderRadius: 16, padding: 16, gap: 8 },
  infoTexte: { fontSize: 13, color: '#555', textAlign: 'center' },
});
