import { ApiError, toApiError } from '@/shared/api/ApiError';
import { colors, radius, spacing } from '@/shared/constants/theme';
import EmptyState from '@/shared/ui/EmptyState';
import ErrorBanner from '@/shared/ui/ErrorBanner';
import PrimaryButton from '@/shared/ui/PrimaryButton';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, StyleSheet, Text, View } from 'react-native';
import FiltrosPanel, { FILTROS_VACIOS, FiltrosForm } from '../components/FiltrosPanel';
import PublicacionCard from '../components/PublicacionCard';
import { explorar } from '../services/publicacionService';
import { PublicacionDto } from '../types';

const ETIQUETAS: Record<keyof FiltrosForm, string> = {
  equipo: 'Equipo',
  temporada: 'Temporada',
  talla: 'Talla',
  tipo: 'Oferta',
  version: 'Versión',
};

/** Explorar: publicaciones activas de otros usuarios con filtros (RF-06). */
const ExplorarPage = () => {
  const router = useRouter();
  const [publicaciones, setPublicaciones] = useState<PublicacionDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [refrescando, setRefrescando] = useState(false);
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

  // Jalar hacia abajo para refrescar (sin ocultar la lista).
  const refrescar = async () => {
    setRefrescando(true);
    try {
      setPublicaciones(await explorar(aplicados));
      setError(null);
    } catch (e) {
      setError(toApiError(e));
    } finally {
      setRefrescando(false);
    }
  };

  const buscar = () => setAplicados({ ...borrador });

  const limpiar = () => {
    setBorrador(FILTROS_VACIOS);
    setAplicados(FILTROS_VACIOS);
  };

  // Quita un solo filtro desde su etiqueta.
  const quitar = (campo: keyof FiltrosForm) => {
    setBorrador((v) => ({ ...v, [campo]: '' }));
    setAplicados((v) => ({ ...v, [campo]: '' }));
  };

  const activos = (Object.keys(aplicados) as (keyof FiltrosForm)[]).filter((k) => aplicados[k].trim() !== '');
  const hayFiltros = activos.length > 0;

  const encabezado = (
    <View>
      <Text style={styles.title}>Explorar</Text>
      <PrimaryButton
        label={mostrarFiltros ? 'Ocultar filtros' : hayFiltros ? `Filtros (${activos.length})` : 'Filtros'}
        variant="secondary"
        onPress={() => setMostrarFiltros((v) => !v)}
      />
      {mostrarFiltros ? (
        <FiltrosPanel valores={borrador} onChange={setBorrador} onBuscar={buscar} onLimpiar={limpiar} />
      ) : null}

      {hayFiltros ? (
        <View style={styles.chips}>
          {activos.map((campo) => (
            <Pressable key={campo} onPress={() => quitar(campo)} style={styles.chip}>
              <Text style={styles.chipTexto}>
                {ETIQUETAS[campo]}: {aplicados[campo]}
              </Text>
              <Ionicons name="close-circle" size={16} color={colors.textOnPrimary} />
            </Pressable>
          ))}
        </View>
      ) : null}

      {error ? (
        <View style={{ marginTop: spacing.lg }}>
          <ErrorBanner message={error.message} details={error.errors} />
        </View>
      ) : null}
      {loading && !refrescando ? (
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
        data={loading && !refrescando ? [] : publicaciones}
        keyExtractor={(p) => String(p.idPublicacion)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: spacing.xxl }}
        refreshControl={<RefreshControl refreshing={refrescando} onRefresh={refrescar} tintColor={colors.primary} />}
        ListHeaderComponent={encabezado}
        ListEmptyComponent={
          loading ? undefined : (
            <EmptyState
              icon={hayFiltros ? 'search-outline' : 'shirt-outline'}
              title={hayFiltros ? 'Sin resultados' : 'Todavía no hay publicaciones'}
              message={
                hayFiltros
                  ? 'No hay publicaciones con esos filtros. Prueba quitando alguno.'
                  : 'Cuando otros usuarios publiquen jerseys, aparecerán aquí.'
              }
            />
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
  title: { fontSize: 28, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  contador: { fontSize: 14, color: colors.textSecondary, marginVertical: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginTop: spacing.md },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: 6,
    paddingHorizontal: spacing.md,
  },
  chipTexto: { color: colors.textOnPrimary, fontSize: 13, fontWeight: '600' },
});

export default ExplorarPage;
