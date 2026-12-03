import { useAuth } from '@/features/auth/context/AuthContext';
import { ApiError, toApiError } from '@/shared/api/ApiError';
import { colors, radius, spacing } from '@/shared/constants/theme';
import ErrorBanner from '@/shared/ui/ErrorBanner';
import PrimaryButton from '@/shared/ui/PrimaryButton';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { detalle, retirar, textoPrecio } from '../services/publicacionService';
import { PublicacionDto } from '../types';

interface DetallePublicacionPageProps {
  id: number;
}

/** Detalle de una publicación: datos del jersey y del vendedor (RF-07) y retiro (RF-08). */
const DetallePublicacionPage = ({ id }: DetallePublicacionPageProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const [publicacion, setPublicacion] = useState<PublicacionDto | null>(null);
  const [cargando, setCargando] = useState(true);
  const [retirando, setRetirando] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  useEffect(() => {
    detalle(id)
      .then(setPublicacion)
      .catch((e) => setError(toApiError(e)))
      .finally(() => setCargando(false));
  }, [id]);

  const confirmarRetiro = () => {
    Alert.alert('Retirar publicación', '¿Seguro que quieres retirar esta publicación?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Retirar',
        style: 'destructive',
        onPress: async () => {
          setRetirando(true);
          setError(null);
          try {
            await retirar(id);
            router.back(); // Explorar se recarga solo al volver a mostrarse
          } catch (e) {
            setError(toApiError(e));
          } finally {
            setRetirando(false);
          }
        },
      },
    ]);
  };

  if (cargando) {
    return <ActivityIndicator color={colors.primary} style={{ flex: 1 }} />;
  }

  if (!publicacion) {
    return (
      <View style={styles.screen}>
        {error ? <ErrorBanner message={error.message} details={error.errors} /> : null}
        <PrimaryButton label="Volver" variant="secondary" onPress={() => router.back()} />
      </View>
    );
  }

  const { jersey, vendedor } = publicacion;
  // Si puedo retirar una publicación que no es mía, es porque soy Admin (moderación).
  const esModeracion = user?.email?.toLowerCase() !== vendedor.correo.toLowerCase();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>
        {jersey.equipo} {jersey.temporada}
      </Text>
      {publicacion.estatus !== 'Activa' ? <Text style={styles.retirada}>Publicación {publicacion.estatus}</Text> : null}

      {error ? <ErrorBanner message={error.message} details={error.errors} /> : null}

      {jersey.fotoUrl ? <Image source={{ uri: jersey.fotoUrl }} style={styles.photo} /> : null}

      <Text style={styles.precio}>{textoPrecio(publicacion.tipo, publicacion.precio)}</Text>
      <Text style={styles.oferta}>Oferta: {publicacion.tipo}</Text>

      <View style={styles.bloque}>
        <Text style={styles.bloqueTitulo}>Jersey</Text>
        <Fila etiqueta="Tipo" valor={jersey.tipo} />
        <Fila etiqueta="Talla" valor={jersey.talla} />
        <Fila etiqueta="Versión" valor={jersey.version} />
        <Fila etiqueta="Estado" valor={jersey.estado} />
        {jersey.valorEstimado != null ? (
          <Fila etiqueta="Valor estimado" valor={`$${jersey.valorEstimado.toFixed(2)}`} />
        ) : null}
      </View>

      {publicacion.descripcion ? (
        <View style={styles.bloque}>
          <Text style={styles.bloqueTitulo}>Descripción</Text>
          <Text style={styles.texto}>{publicacion.descripcion}</Text>
        </View>
      ) : null}

      <View style={styles.bloque}>
        <Text style={styles.bloqueTitulo}>Vendedor</Text>
        <Fila etiqueta="Nombre" valor={vendedor.nombre} />
        <Fila etiqueta="Correo" valor={vendedor.correo} />
        <Fila etiqueta="Publicado" valor={new Date(publicacion.fechaPublicacion).toLocaleDateString('es-MX')} />
      </View>

      {publicacion.puedeRetirar ? (
        <PrimaryButton
          label={esModeracion ? 'Retirar publicación (moderación)' : 'Retirar publicación'}
          onPress={confirmarRetiro}
          loading={retirando}
        />
      ) : null}
      <PrimaryButton label="Volver" variant="secondary" onPress={() => router.back()} disabled={retirando} />
    </ScrollView>
  );
};

const Fila = ({ etiqueta, valor }: { etiqueta: string; valor: string }) => (
  <View style={styles.fila}>
    <Text style={styles.etiqueta}>{etiqueta}</Text>
    <Text style={styles.valor}>{valor}</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: spacing.xxl * 2 },
  content: { paddingBottom: spacing.xxl * 2 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  retirada: { color: colors.textSecondary, fontWeight: '600', marginBottom: spacing.sm },
  photo: { width: '100%', height: 220, borderRadius: radius.lg, backgroundColor: colors.border, marginBottom: spacing.md },
  precio: { fontSize: 24, fontWeight: '700', color: colors.primary },
  oferta: { fontSize: 14, color: colors.textSecondary, marginBottom: spacing.lg },
  bloque: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  bloqueTitulo: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: spacing.sm },
  texto: { fontSize: 14, color: colors.text },
  fila: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 2 },
  etiqueta: { fontSize: 14, color: colors.textSecondary },
  valor: { fontSize: 14, color: colors.text, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
});

export default DetallePublicacionPage;
