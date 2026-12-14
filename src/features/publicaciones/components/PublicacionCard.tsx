import { colors, radius, spacing } from '@/shared/constants/theme';
import Badge, { BadgeTone } from '@/shared/ui/Badge';
import JerseyAvatar from '@/shared/ui/JerseyAvatar';
import { textoPrecio } from '@/shared/utils/formato';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PublicacionDto } from '../types';

interface PublicacionCardProps {
  publicacion: PublicacionDto;
  onPress: () => void;
}

const TONO_OFERTA: Record<string, BadgeTone> = { Venta: 'success', Intercambio: 'info', Ambos: 'accent' };

/** Tarjeta de una publicación en la lista de Explorar. */
const PublicacionCard = ({ publicacion, onPress }: PublicacionCardProps) => {
  const { jersey, vendedor } = publicacion;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.presionada]}>
      <View style={styles.header}>
        <JerseyAvatar equipo={jersey.equipo} fotoUrl={jersey.fotoUrl} size={72} />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {jersey.equipo}
          </Text>
          <Text style={styles.text}>
            {jersey.temporada} · {jersey.tipo} · Talla {jersey.talla}
          </Text>
          <View style={styles.badges}>
            <Badge label={publicacion.tipo} tone={TONO_OFERTA[publicacion.tipo] ?? 'neutral'} />
            <Badge label={jersey.version} />
            <Badge label={jersey.estado} />
          </View>
        </View>
      </View>
      <View style={styles.pie}>
        <View>
          <Text style={styles.precio}>{textoPrecio(publicacion.tipo, publicacion.precio)}</Text>
          <Text style={styles.vendedor}>Vendedor: {vendedor.nombre}</Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={colors.textSecondary} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  presionada: { opacity: 0.85 },
  header: { flexDirection: 'row', gap: spacing.md },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  text: { fontSize: 14, color: colors.textSecondary },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm },
  pie: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  precio: { fontSize: 18, fontWeight: '700', color: colors.primary },
  vendedor: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
});

export default PublicacionCard;
