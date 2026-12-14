import { colors, radius, spacing } from '@/shared/constants/theme';
import Badge from '@/shared/ui/Badge';
import JerseyAvatar from '@/shared/ui/JerseyAvatar';
import { formatoPrecio } from '@/shared/utils/formato';
import { StyleSheet, Text, View } from 'react-native';
import { JerseyDto } from '../types';

interface JerseyCardProps {
  jersey: JerseyDto;
  children?: React.ReactNode; // botones de acción
}

const JerseyCard = ({ jersey, children }: JerseyCardProps) => {
  const publicado = jersey.disponibilidad === 'Publicado';

  return (
    <View style={styles.card}>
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
            <Badge label={publicado ? 'Publicado' : 'En colección'} tone={publicado ? 'success' : 'neutral'} />
            <Badge label={jersey.version} />
            <Badge label={jersey.estado} />
          </View>
          {jersey.valorEstimado != null ? (
            <Text style={styles.valor}>Valor estimado: {formatoPrecio(jersey.valorEstimado)}</Text>
          ) : null}
        </View>
      </View>
      {children ? <View style={styles.acciones}>{children}</View> : null}
    </View>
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
  header: { flexDirection: 'row', gap: spacing.md },
  info: { flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, marginBottom: spacing.xs },
  text: { fontSize: 14, color: colors.textSecondary },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: spacing.sm },
  valor: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.sm },
  acciones: { marginTop: spacing.md },
});

export default JerseyCard;
