import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

interface DangerButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

/** Botón rojo para acciones destructivas (retirar una publicación). */
const DangerButton = ({ label, onPress, loading = false, disabled = false }: DangerButtonProps) => {
  const inactivo = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={inactivo}
      style={({ pressed }) => [styles.boton, (pressed || inactivo) && styles.apagado]}
    >
      {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.texto}>{label}</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  boton: {
    backgroundColor: '#C62F2A',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  apagado: { opacity: 0.6 },
  texto: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});

export default DangerButton;
