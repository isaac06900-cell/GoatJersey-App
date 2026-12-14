import { colors, spacing } from '@/shared/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
}

/** Mensaje con ícono para listas vacías. */
const EmptyState = ({ icon = 'search-outline', title, message }: EmptyStateProps) => (
  <View style={styles.contenedor}>
    <Ionicons name={icon} size={48} color={colors.textSecondary} />
    <Text style={styles.titulo}>{title}</Text>
    {message ? <Text style={styles.mensaje}>{message}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  contenedor: { alignItems: 'center', paddingVertical: spacing.xxl, paddingHorizontal: spacing.xl, gap: spacing.sm },
  titulo: { fontSize: 16, fontWeight: '700', color: colors.text, textAlign: 'center' },
  mensaje: { fontSize: 14, color: colors.textSecondary, textAlign: 'center' },
});

export default EmptyState;
