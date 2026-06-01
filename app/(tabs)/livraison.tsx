import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Livraison() {
  const [etape, setEtape] = useState('devis');

  if (etape === 'paiement') {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.entete}>
          <Text style={styles.titre}>💳 Paiement</Text>
          <Text style={styles.sousTitre}>Choisissez votre mode de paiement</Text>
        </View>
        <View style={styles.avertissement}>
          <Text style={styles.avertissementTexte}>
            ⚠️ Tout paiement est définitif et ne peut être remboursé.
          </Text>
        </View>
        <Text style={styles.sectionTitre}>Payez via Mobile Money</Text>
        <View style={styles.carte}>
          <Text style={styles.carteIcone}>📱</Text>
          <Text style={styles.carteTitre}>Nita Money</Text>
          <Text style={styles.carteNumero}>Numéro : 96 XX XX XX</Text>
          <Text style={styles.carteMontant}>Montant à envoyer : 5 500 FCFA</Text>
        </View>
        <View style={styles.carte}>
          <Text style={styles.carteIcone}>📱</Text>
          <Text style={styles.carteTitre}>Amana Mobile</Text>
          <Text style={styles.carteNumero}>Numéro : 91 XX XX XX</Text>
          <Text style={styles.carteMontant}>Montant à envoyer : 5 500 FCFA</Text>
        </View>
        <View style={styles.carteQR}>
          <Text style={styles.qrIcone}>▦</Text>
          <Text style={styles.qrTexte}>QR Code de paiement</Text>
          <Text style={styles.qrSous}>Scannez avec votre application mobile money</Text>
        </View>
        <View style={styles.instruction}>
          <Text style={styles.instructionTexte}>
            📸 Après le paiement, prenez une capture d'écran de la confirmation et envoyez-la à notre équipe via WhatsApp.
          </Text>
        </View>
        <TouchableOpacity style={styles.boutonConfirmer} onPress={() => setEtape('suivi')}>
          <Text style={styles.boutonTexte}>✅ J'ai effectué le paiement</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.boutonAnnuler} onPress={() => setEtape('devis')}>
          <Text style={styles.boutonAnnulerTexte}>← Retour au devis</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  if (etape === 'suivi') {
    return (
      <ScrollView style={styles.container}>
        <View style={[styles.entete, { backgroundColor: '#006B5E' }]}>
          <Text style={styles.titre}>🛵 Livraison en cours</Text>
          <Text style={styles.sousTitre}>Votre commande est confirmée</Text>
        </View>
        <View style={styles.suivi}>
          {[
            { label: 'Commande confirmée', fait: true, icone: '✅' },
            { label: 'Médicament préparé', fait: true, icone: '💊' },
            { label: 'Livreur en route', fait: false, icone: '🛵' },
            { label: 'Livré', fait: false, icone: '📦' },
          ].map((s, i) => (
            <View key={i} style={styles.etapeSuivi}>
              <Text style={styles.etapeIcone}>{s.icone}</Text>
              <Text style={[styles.etapeLabel, s.fait && styles.etapeFait]}>
                {s.label}
              </Text>
              {s.fait && <Text style={styles.checkmark}>✓</Text>}
            </View>
          ))}
        </View>
        <View style={styles.carteInfo}>
          <Text style={styles.carteInfoTitre}>📦 Détails de la commande</Text>
          <Text style={styles.carteInfoTexte}>Médicament : Paracétamol 500mg</Text>
          <Text style={styles.carteInfoTexte}>Pharmacie : Pharmacie Centrale</Text>
          <Text style={styles.carteInfoTexte}>Adresse : Quartier Plateau</Text>
          <Text style={styles.carteInfoTexte}>Délai estimé : 20-30 minutes</Text>
        </View>
        <TouchableOpacity style={styles.boutonConfirmer} onPress={() => setEtape('devis')}>
          <Text style={styles.boutonTexte}>🏠 Retour à l'accueil</Text>
        </TouchableOpacity>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.entete, { backgroundColor: '#AD1457' }]}>
        <Text style={styles.titre}>🛵 Livraison</Text>
        <Text style={styles.sousTitre}>Votre devis est prêt</Text>
      </View>
      <View style={styles.delaiInfo}>
        <Text style={styles.delaiTexte}>⏱ Réponse reçue en 18 minutes</Text>
      </View>
      <View style={styles.carteDevis}>
        <Text style={styles.devisTitre}>📋 Récapitulatif de votre commande</Text>
        <View style={styles.devisLigne}>
          <Text style={styles.devisLabel}>Médicament</Text>
          <Text style={styles.devisValeur}>Paracétamol 500mg</Text>
        </View>
        <View style={styles.devisLigne}>
          <Text style={styles.devisLabel}>Pharmacie</Text>
          <Text style={styles.devisValeur}>Pharmacie Centrale</Text>
        </View>
        <View style={styles.devisLigne}>
          <Text style={styles.devisLabel}>Prix médicament</Text>
          <Text style={styles.devisValeur}>4 000 FCFA</Text>
        </View>
        <View style={styles.devisLigne}>
          <Text style={styles.devisLabel}>Frais de livraison</Text>
          <Text style={styles.devisValeur}>1 500 FCFA</Text>
        </View>
        <View style={[styles.devisLigne, styles.devisTotal]}>
          <Text style={styles.devisTotalLabel}>TOTAL</Text>
          <Text style={styles.devisTotalValeur}>5 500 FCFA</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.boutonPayer} onPress={() => setEtape('paiement')}>
        <Text style={styles.boutonTexte}>💳 Procéder au paiement</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.boutonRefuser} onPress={() => setEtape('devis')}>
        <Text style={styles.boutonRefuserTexte}>❌ Refuser le devis</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  entete: { backgroundColor: '#AD1457', padding: 30, paddingTop: 60, alignItems: 'center' },
  titre: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  sousTitre: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  avertissement: { backgroundColor: '#FFF3E0', margin: 16, padding: 12, borderRadius: 12 },
  avertissementTexte: { fontSize: 12, color: '#E65100', textAlign: 'center', fontWeight: '600' },
  sectionTitre: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', marginHorizontal: 16, marginBottom: 12 },
  delaiInfo: { backgroundColor: '#E8F5E9', margin: 16, padding: 12, borderRadius: 12, alignItems: 'center' },
  delaiTexte: { fontSize: 13, color: '#2E7D32', fontWeight: '600' },
  carteDevis: { backgroundColor: 'white', margin: 16, borderRadius: 16, padding: 16 },
  devisTitre: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 14 },
  devisLigne: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  devisLabel: { fontSize: 13, color: '#888' },
  devisValeur: { fontSize: 13, color: '#1a1a2e', fontWeight: '500' },
  devisTotal: { borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 10, marginTop: 4 },
  devisTotalLabel: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e' },
  devisTotalValeur: { fontSize: 16, fontWeight: 'bold', color: '#006B5E' },
  carte: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 12, borderRadius: 16, padding: 16, alignItems: 'center' },
  carteIcone: { fontSize: 36, marginBottom: 6 },
  carteTitre: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e' },
  carteNumero: { fontSize: 14, color: '#006B5E', marginTop: 4, fontWeight: '600' },
  carteMontant: { fontSize: 13, color: '#888', marginTop: 4 },
  carteQR: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 12, borderRadius: 16, padding: 24, alignItems: 'center' },
  qrIcone: { fontSize: 72, color: '#1a1a2e' },
  qrTexte: { fontSize: 14, fontWeight: 'bold', color: '#1a1a2e', marginTop: 8 },
  qrSous: { fontSize: 12, color: '#888', marginTop: 4, textAlign: 'center' },
  instruction: { backgroundColor: '#E3F2FD', marginHorizontal: 16, marginBottom: 16, borderRadius: 12, padding: 14 },
  instructionTexte: { fontSize: 13, color: '#1565C0', lineHeight: 20 },
  boutonPayer: { backgroundColor: '#006B5E', margin: 16, borderRadius: 14, padding: 16, alignItems: 'center' },
  boutonConfirmer: { backgroundColor: '#006B5E', margin: 16, borderRadius: 14, padding: 16, alignItems: 'center' },
  boutonTexte: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  boutonRefuser: { marginHorizontal: 16, marginBottom: 16, borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  boutonRefuserTexte: { color: '#888', fontWeight: '600', fontSize: 14 },
  boutonAnnuler: { marginHorizontal: 16, marginBottom: 30, alignItems: 'center' },
  boutonAnnulerTexte: { color: '#888', fontSize: 14 },
  suivi: { backgroundColor: 'white', margin: 16, borderRadius: 16, padding: 16 },
  etapeSuivi: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  etapeIcone: { fontSize: 24 },
  etapeLabel: { fontSize: 14, color: '#ccc', flex: 1 },
  etapeFait: { color: '#1a1a2e', fontWeight: '600' },
  checkmark: { color: '#006B5E', fontWeight: 'bold', fontSize: 16 },
  carteInfo: { backgroundColor: 'white', marginHorizontal: 16, marginBottom: 16, borderRadius: 16, padding: 16 },
  carteInfoTitre: { fontSize: 15, fontWeight: 'bold', color: '#1a1a2e', marginBottom: 12 },
  carteInfoTexte: { fontSize: 13, color: '#555', marginBottom: 6 },
});
