import { Image, Modal, Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface FotoCompletaProps {
  visible: boolean;
  uri: string;
  onClose: () => void;
}

/** Muestra la foto del jersey completa, a pantalla completa. Se cierra tocando la pantalla. */
const FotoCompleta = ({ visible, uri, onClose }: FotoCompletaProps) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
    <Pressable style={styles.fondo} onPress={onClose}>
      <SafeAreaView style={styles.area}>
        <Text style={styles.cerrar}>Cerrar</Text>
        <Image source={{ uri }} style={styles.imagen} resizeMode="contain" />
      </SafeAreaView>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: '#000000' },
  area: { flex: 1 },
  cerrar: { color: '#FFFFFF', fontSize: 16, fontWeight: '600', alignSelf: 'flex-end', padding: 16 },
  imagen: { flex: 1, width: '100%' },
});

export default FotoCompleta;
