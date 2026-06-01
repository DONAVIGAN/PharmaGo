import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const pharmaciesProches = [
  { id: 1, nom: 'Pharmacie Centrale', quartier: 'Plateau', distance: '0.3 km', ouvert: true, telephone: '+227 20 31 14 00' },
  { id: 2, nom: 'Pharmacie Niamey 2000', quartier: 'Yantala', distance: '0.8 km', ouvert: true, telephone: '+227 20 74 23 11' },
  { id: 3, nom: 'Pharmacie El Nasr', quartier: 'Libéré', distance: '1.2 km', ouvert: true, telephone: '+227 20 73 44 55' },
  { id: 4, nom: 'Pharmacie Sahel', quartier: 'Kouara Kano', distance: '2.1 km', ouvert: false, telephone: '+227 20 31 89 00' },
  { id: 5, nom: 'Pharmacie Maourey', quartier: 'Maourey', distance: '2.8 km', ouvert: true, telephone: '+227 20 73 22 44' },
];

export default function Proche() {
  return (
    <ScrollView style={styles.container}>

      {/* En-tête */}
      <View style={styles.entete}>
        <Text style={styles.titre}>📍 Près de moi</Text>
        <Text style={styles.sousTitre}>Pharmacies à proximité de votre position</Text>
      </View>

      {/* Position */}
      <View style={styles.position}>
        <Text style={styles.positionTexte}>📡 Position détectée : Niamey, Niger</Text>
      </View>

      {/* Liste */}
      {pharmaciesProches.map((pharmacie) => (
        <View key={pharmacie.id} style={styles.carte}>
          <View style={styles.carteEntete}>
            <Text style={styles.nom}>{pharmacie.nom}</Text>
            <View style={[styles.badge, pharmacie.ouvert ? styles.badgeOuvert : styles.badgeFerme]}>
              <Text style={styles.badgeTexte}>
                {pharmacie.ouvert ? 'Ouverte' : 'Fermée'}
              </Text>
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
    backgroundColor: '#2E7D32',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  titre: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  sousTitre: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4, textAlign: 'center' },
  position: {
    backgroundColor: '#E8F5E9',
    margin: 16,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  positionTexte: { fontSize: 13, color: '#2E7D32', fontWeight: '600' },
  carte: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
  },
  carteEntete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  nom: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', flex: 1 },
  badge: { borderRadius: 50, paddingHorizontal: 10, paddingVertical: 3 },
  badgeOuvert: { backgroundColor: '#E8F5E9' },
  badgeFerme: { backgroundColor: '#FFEBEE' },
  badgeTexte: { fontSize: 11, fontWeight: 'bold', color: '#333' },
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
