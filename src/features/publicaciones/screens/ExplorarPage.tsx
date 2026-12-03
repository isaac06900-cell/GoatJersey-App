import { ApiError, toApiError } from '@/shared/api/ApiError';
import { colors, spacing } from '@/shared/constants/theme';
import ErrorBanner from '@/shared/ui/ErrorBanner';
import PrimaryButton from '@/shared/ui/PrimaryButton';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import FiltrosPanel, { FILTROS_VACIOS, FiltrosForm } from '../components/FiltrosPanel';
import PublicacionCard from '../components/PublicacionCard';
import { explorar } from '../services/publicacionService';
import { PublicacionDto } from '../types';

/** Explorar: publicaciones activas de otros usuarios con filtros (RF-06). */
const ExplorarPage = () => {
  const router = useRouter();
  const [publicaciones, setPublicaciones] = useState<PublicacionDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ApiError | null>(null);
  const [mostrarFiltros, setMostrarFiltros] = useState(false);
  const [borrador, setBorrador] = useState<FiltrosForm>(FILTROS_VACIOS); // lo que se escribe
  const [aplicados, setAplicados] = useState<FiltrosForm>(FILTROS_VACIOS); // lo que ya se buscó

  const cargar = useCallback(async (filtros: FiltrosForm) => {
    setLoading(true);
    try {
      setPublicaciones(await explorar(filtros));
      setError(null);
    } catch (e) {
      setError(toApiError(e));
    } finally {
      setLoading(false);
    }
  }, []);

  // Recarga al entrar a la pantalla y cada vez que cambian los filtros aplicados.
  useFocusEffect(
    useCallback(() => {
      cargar(aplicados);
    }, [cargar, aplicados]),
  );

  const buscar = () => setAplicados({ ...borrador });

  const limpiar = () => {
    setBorrador(FILTROS_VACIOS);
    setAplicados(FILTROS_VACIOS);
  };

  const hayFiltros = Object.values(aplicados).some((v) => v.trim() !== '');

  const encabezado = (
    <View>
      <Text style={styles.title}>Explorar</Text>
      <PrimaryButton
        label={mostrarFiltros ? 'Ocultar filtros' : hayFiltros ? 'Filtros (activos)' : 'Filtros'}
        variant="secondary"
        onPress={() => setMostrarFiltros((v) => !v)}
      />
      {mostrarFiltros ? (
        <FiltrosPanel valores={borrador} onChange={setBorrador} onBuscar={buscar} onLimpiar={limpiar} />
      ) : null}
      {error ? (
        <View style={{ marginTop: spacing.lg }}>
          <ErrorBanner message={error.message} details={error.errors} />
        </View>
      ) : null}
      {loading ? (
        <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.xl }} />
      ) : (
        <Text style={styles.contador}>
          {publicaciones.length} {publicaciones.length === 1 ? 'publicación' : 'publicaciones'}
        </Text>
      )}
    </View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={loading ? [] : publicaciones}
        keyExtractor={(p) => String(p.idPublicacion)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={
          loading ? undefined : (
            <Text style={styles.empty}>
              {hayFiltros ? 'No hay publicaciones con esos filtros.' : 'Todavía no hay publicaciones de otros usuarios.'}
            </Text>
          )
        }
        renderItem={({ item }) => (
          <PublicacionCard
            publicacion={item}
            onPress={() => router.push({ pathname: '/publicacion/[id]', params: { id: String(item.idPublicacion) } })}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.xl, paddingTop: spacing.xxl * 2 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: spacing.md },
  contador: { fontSize: 14, color: colors.textSecondary, marginVertical: spacing.md },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
});

export default ExplorarPage;
