import { TALLAS, VERSIONES } from '@/features/jerseys/types';
import { colors, radius, spacing } from '@/shared/constants/theme';
import AuthTextField from '@/shared/ui/AuthTextField';
import OptionSelector from '@/shared/ui/OptionSelector';
import PrimaryButton from '@/shared/ui/PrimaryButton';
import { StyleSheet, View } from 'react-native';
import { FiltrosPublicaciones } from '../api/publicacionesApi';

export type FiltrosForm = Required<FiltrosPublicaciones>;
export const FILTROS_VACIOS: FiltrosForm = { equipo: '', temporada: '', talla: '', tipo: '', version: '' };

interface FiltrosPanelProps {
  valores: FiltrosForm;
  onChange: (valores: FiltrosForm) => void;
  onBuscar: () => void;
  onLimpiar: () => void;
}

const TODOS = 'Todos';
// En Explorar se filtra por Venta o Intercambio; las publicaciones "Ambos" salen en las dos.
const TIPOS_FILTRO = [TODOS, 'Venta', 'Intercambio'] as const;
const TALLAS_FILTRO = [TODOS, ...TALLAS] as const;
const VERSIONES_FILTRO = [TODOS, ...VERSIONES] as const;

/** Panel de filtros de Explorar: equipo, temporada, talla, tipo y versión (RF-06). */
const FiltrosPanel = ({ valores, onChange, onBuscar, onLimpiar }: FiltrosPanelProps) => {
  const cambiar = (campo: keyof FiltrosForm, valor: string) => onChange({ ...valores, [campo]: valor });
  // "Todos" se guarda como texto vacío = sin filtro.
  const elegir = (campo: keyof FiltrosForm) => (valor: string) => cambiar(campo, valor === TODOS ? '' : valor);

  return (
    <View style={styles.panel}>
      <AuthTextField
        label="Equipo"
        value={valores.equipo}
        onChangeText={(t) => cambiar('equipo', t)}
        placeholder="Ej. Barcelona"
      />
      <AuthTextField
        label="Temporada"
        value={valores.temporada}
        onChangeText={(t) => cambiar('temporada', t)}
        placeholder="Formato 2009/10"
        autoCapitalize="none"
      />
      <OptionSelector label="Talla" options={TALLAS_FILTRO} value={valores.talla || TODOS} onChange={elegir('talla')} />
      <OptionSelector label="Tipo de oferta" options={TIPOS_FILTRO} value={valores.tipo || TODOS} onChange={elegir('tipo')} />
      <OptionSelector
        label="Versión"
        options={VERSIONES_FILTRO}
        value={valores.version || TODOS}
        onChange={elegir('version')}
      />
      <PrimaryButton label="Buscar" onPress={onBuscar} />
      <PrimaryButton label="Limpiar filtros" variant="secondary" onPress={onLimpiar} />
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
});

export default FiltrosPanel;
