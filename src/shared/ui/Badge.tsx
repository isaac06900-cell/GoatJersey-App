import { StyleSheet, Text, View } from 'react-native';

export type BadgeTone = 'neutral' | 'success' | 'info' | 'accent' | 'warning' | 'danger';

const TONOS: Record<BadgeTone, { fondo: string; texto: string }> = {
  neutral: { fondo: '#E6E8EA', texto: '#444A51' },
  success: { fondo: '#DCEFE3', texto: '#1F6B43' },
  info: { fondo: '#E1E5EA', texto: '#2F3A46' },
  accent: { fondo: '#2B2E32', texto: '#F2F3F4' },
  warning: { fondo: '#FBEBCF', texto: '#8A5A00' },
  danger: { fondo: '#F9DEDC', texto: '#A12622' },
};

interface BadgeProps {
  label: string;
  tone?: BadgeTone;
}

/** Etiqueta pequeña de color para estados, versión y tipo de oferta. */
const Badge = ({ label, tone = 'neutral' }: BadgeProps) => {
  const { fondo, texto } = TONOS[tone];
  return (
    <View style={[styles.badge, { backgroundColor: fondo }]}>
      <Text style={[styles.texto, { color: texto }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: { paddingVertical: 3, paddingHorizontal: 10, borderRadius: 999 },
  texto: { fontSize: 12, fontWeight: '700' },
});

export default Badge;
