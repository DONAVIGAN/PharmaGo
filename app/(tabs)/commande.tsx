import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Commande() {
  const [methode, setMethode] = useState('');
  const [medicament, setMedicament] = useState('');
  const [envoye, setEnvoye] = useState(false);

  const envoyerCommande = () => {
    if (methode === '' || (methode === 'nom' && medicament === '')) return;
    setEnvoye(true);
  };

  if (envoye) {
    return (
      <View style={styles.confirmation}>
        <Text style={styles.confirmationIcone}>✅</Text>
        <Text style={styles.confirmationTitre}>Demande envoyée !</Text>
        <Text style={styles.confirmationTexte}>
          Notre équipe recherche votre médicament.{'\n'}
          Vous recevrez une réponse dans moins de 30 minutes.
        </Text>
        <View style={styles.delai}>
          <Text style={styles.delaiTexte}>⏱ Délai maximum : 30 minutes</Text>
        </View>
        <TouchableOpacity style={styles.boutonRetour} onPress={() => { setEnvoye(false); setMethode(''); setMedicament(''); }}>
          <Text style={styles.boutonRetourTexte}>Nouvelle commande</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>

      {/* En-tête */}
      <View style={styles.entete}>
        <Text style={styles.titre}>💊 Commander</Text>
        <Text style={styles.sousTitre}>Médicament ou ordonnance</Text>
      </View>

      {/* Avertissement */}
      <View style={styles.avertissement}>
        <Text style={styles.avertissementTexte}>
          ⚠️ Tout paiement effectué est définitif et ne peut être remboursé.
        </Text>
      </View>

      {/* Choix de méthode */}
      <Text style={styles.sectionTitre}>Comment souhaitez-vous commander ?</Text>

      <TouchableOpacity
        style={[styles.choix, methode === 'nom' && styles.choixActif]}
        onPress={() => setMethode('nom')}
      >
        <Text style={styles.choixIcone}>✏️</Text>
        <View>
          <Text style={styles.choixTitre}>Écrire le nom du médicament</Text>
          <Text style={styles.choixTexte}>Tapez le nom et le dosage</Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.choix, methode === 'ordonnance' && styles.choixActif]}
        onPress={() => setMethode('ordonnance')}
      >
        <Text style={styles.choixIcone}>📷</Text>
        <View>
          <Text style={styles.choixTitre}>Envoyer une ordonnance</Text>
          <Text style={styles.choixTexte}>Photo de votre ordonnance</Text>
        </View>
      </TouchableOpacity>

      {/* Formulaire selon méthode */}
      {methode === 'nom' && (
        <View style={styles.formulaire}>
          <Text style={styles.label}>Nom du médicament</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Paracétamol 500mg..."
            value={medicament}
            onChangeText={setMedicament}
          />
          <Text style={styles.label}>Adresse de livraison</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Quartier Plateau, Rue 12..."
          />
          <TouchableOpacity style={styles.boutonEnvoyer} onPress={envoyerCommande}>
            <Text style={styles.boutonEnvoyerTexte}>📤 Envoyer la demande</Text>
          </TouchableOpacity>
        </View>
      )}

      {methode === 'ordonnance' && (
        <View style={styles.formulaire}>
          <TouchableOpacity style={styles.zonePhoto}>
            <Text style={styles.zonePhotoIcone}>📷</Text>
            <Text style={styles.zonePhotoTexte}>Appuyer pour prendre une photo</Text>
            <Text style={styles.zonePhotoSous}>ou choisir dans la galerie</Text>
          </TouchableOpacity>
          <Text style={styles.label}>Adresse de livraison</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Quartier Plateau, Rue 12..."
          />
          <TouchableOpacity style={styles.boutonEnvoyer} onPress={envoyerCommande}>
            <Text style={styles.boutonEnvoyerTexte}>📤 Envoyer l'ordonnance</Text>
          </TouchableOpacity>
        </View>
      )}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  entete: { backgroundColor: '#1565C0', padding: 30, paddingTop: 60, alignItems: 'center' },
  titre: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  sousTitre: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  avertissement: { backgroundColor: '#FFF3E0', margin: 16, padding: 12, borderRadius: 12 },
  avertissementTexte: { fontSize: 12, color: '#E65100', textAlign: 'center', fontWeight: '600' },
  sectionTitre: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', marginHorizontal: 16, marginBottom: 12 },
  choix: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 10, borderRadius: 16, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 14, borderWidth: 2, borderColor: 'transparent' },
  choixActif: { borderColor: '#1565C0', backgroundColor: '#E3F2FD' },
  choixIcone: { fontSize: 30 },
  choixTitre: { fontSize: 14, fontWeight: 'bold', color: '#1a1a2e' },
  choixTexte: { fontSize: 12, color: '#888', marginTop: 2 },
  formulaire: { margin: 16 },
  label: { fontSize: 13, fontWeight: '600', color: '#333', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: 'white', borderRadius: 12, padding: 14, fontSize: 14, borderWidth: 1, borderColor: '#e0e0e0' },
  zonePhoto: { backgroundColor: 'white', borderRadius: 16, padding: 30, alignItems: 'center', borderWidth: 2, borderColor: '#e0e0e0', borderStyle: 'dashed' },
  zonePhotoIcone: { fontSize: 48, marginBottom: 8 },
  zonePhotoTexte: { fontSize: 14, fontWeight: '600', color: '#333' },
  zonePhotoSous: { fontSize: 12, color: '#888', marginTop: 4 },
  boutonEnvoyer: { backgroundColor: '#006B5E', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 20 },
  boutonEnvoyerTexte: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  confirmation: { flex: 1, backgroundColor: '#f0f4f8', alignItems: 'center', justifyContent: 'center', padding: 30 },
  confirmationIcone: { fontSize: 72, marginBottom: 16 },
  confirmationTitre: { fontSize: 22, fontWeight: 'bold', color: '#006B5E', marginBottom: 12 },
  confirmationTexte: { fontSize: 14, color: '#555', textAlign: 'center', lineHeight: 22 },
  delai: { backgroundColor: '#E8F5E9', borderRadius: 12, padding: 12, marginTop: 20 },
  delaiTexte: { fontSize: 13, color: '#2E7D32', fontWeight: '600' },
  boutonRetour: { backgroundColor: '#006B5E', borderRadius: 14, padding: 16, marginTop: 24, paddingHorizontal: 40 },
  boutonRetourTexte: { color: 'white', fontWeight: 'bold', fontSize: 15 },
});
