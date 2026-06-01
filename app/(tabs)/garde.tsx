import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const pharmaciesGarde = [
  { id: 1, nom: 'Pharmacie Centrale', quartier: 'Plateau', telephone: '+227 20 31 14 00', distance: '0.3 km' },
  { id: 2, nom: 'Pharmacie Niamey 2000', quartier: 'Yantala', telephone: '+227 20 74 23 11', distance: '0.8 km' },
  { id: 3, nom: 'Pharmacie El Nasr', quartier: 'Libéré', telephone: '+227 20 73 44 55', distance: '1.2 km' },
  { id: 4, nom: 'Pharmacie Sahel', quartier: 'Kouara Kano', telephone: '+227 20 31 89 00', distance: '2.1 km' },
];

export default function Garde() {
  return (
    <ScrollView style={styles.container}>

      {/* En-tête */}
      <View style={styles.entete}>
        <Text style={styles.titre}>🌙 Pharmacies de garde</Text>
        <Text style={styles.sousTitre}>Ouvertes cette nuit — 24h/24</Text>
      </View>

      {/* Alerte */}
      <View style={styles.alerte}>
        <Text style={styles.alerteTexte}>
          ✅ {pharmaciesGarde.length} pharmacies disponibles maintenant
        </Text>
      </View>

      {/* Liste des pharmacies */}
      {pharmaciesGarde.map((pharmacie) => (
        <View key={pharmacie.id} style={styles.carte}>
          <View style={styles.carteEntete}>
            <Text style={styles.nom}>{pharmacie.nom}</Text>
            <View style={styles.badgeGarde}>
              <Text style={styles.badgeTexte}>GARDE</Text>
            </View>
          </View>
          <Text style={styles.quartier}>📍 {pharmacie.quartier}</Text>
          <Text style={styles.distance}>🚶 {pharmacie.distance}</Text>
          <TouchableOpacity style={styles.boutonAppel}>
            <Text style={styles.boutonTexte}>📞 Appeler</Text>
          </TouchableOpacity>
        </View>
      ))}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  entete: {
    backgroundColor: '#FF6B35',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  titre: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  sousTitre: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  alerte: {
    backgroundColor: '#E8F5E9',
    margin: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  alerteTexte: { fontSize: 14, color: '#2E7D32', fontWeight: '600' },
  carte: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
  },
  carteEntete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  nom: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', flex: 1 },
  badgeGarde: { backgroundColor: '#FF6B35', borderRadius: 50, paddingHorizontal: 10, paddingVertical: 3 },
  badgeTexte: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  quartier: { fontSize: 13, color: '#888', marginBottom: 4 },
  distance: { fontSize: 13, color: '#888', marginBottom: 12 },
  boutonAppel: {
    backgroundColor: '#006B5E',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  boutonTexte: { color: 'white', fontWeight: 'bold', fontSize: 14 },
});