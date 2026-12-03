import { colors, radius, spacing } from '@/shared/constants/theme';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { textoPrecio } from '../services/publicacionService';
import { PublicacionDto } from '../types';

interface PublicacionCardProps {
  publicacion: PublicacionDto;
  onPress: () => void;
}

/** Tarjeta de una publicación en la lista de Explorar. */
const PublicacionCard = ({ publicacion, onPress }: PublicacionCardProps) => {
  const { jersey, vendedor } = publicacion;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        {jersey.fotoUrl ? <Image source={{ uri: jersey.fotoUrl }} style={styles.photo} /> : null}
        <View style={styles.info}>
          <Text style={styles.title}>{jersey.equipo}</Text>
          <Text style={styles.text}>
            {jersey.temporada} · {jersey.tipo} · Talla {jersey.talla}
          </Text>
          <Text style={styles.text}>
            {jersey.version} · {jersey.estado}
          </Text>
        </View>
      </View>
      <Text style={styles.precio}>{textoPrecio(publicacion.tipo, publicacion.precio)}</Text>
      <Text style={styles.vendedor}>Vendedor: {vendedor.nombre}</Text>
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
  },
  header: { flexDirection: 'row', gap: spacing.md },
  photo: { width: 72, height: 72, borderRadius: radius.md, backgroundColor: colors.border },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  text: { fontSize: 14, color: colors.textSecondary },
  precio: { fontSize: 18, fontWeight: '700', color: colors.primary, marginTop: spacing.sm },
  vendedor: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.xs },
});

export default PublicacionCard;
