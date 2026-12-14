import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

// Colores de fondo para cuando el jersey no tiene foto; el color depende del nombre del equipo.
const PALETA = ['#2B2E32', '#4A5058', '#1B1D1F', '#3A3F45', '#5B6168', '#25282B', '#464B52'];

function colorDe(texto: string): string {
  let suma = 0;
  for (let i = 0; i < texto.length; i++) suma += texto.charCodeAt(i);
  return PALETA[suma % PALETA.length];
}

function iniciales(equipo: string): string {
  const palabras = equipo.trim().split(/\s+/).filter(Boolean);
  if (palabras.length === 0) return '?';
  if (palabras.length === 1) return palabras[0].slice(0, 2).toUpperCase();
  return (palabras[0][0] + palabras[1][0]).toUpperCase();
}

interface JerseyAvatarProps {
  equipo: string;
  fotoUrl?: string | null;
  size?: number;
  /** Para el detalle: ocupa todo el ancho en vez de ser cuadrado. */
  ancho?: boolean;
}

/** Foto del jersey o, si no tiene, un recuadro de color con las iniciales del equipo. */
const JerseyAvatar = ({ equipo, fotoUrl, size = 72, ancho = false }: JerseyAvatarProps) => {
  // Si el enlace no es una imagen o está roto, se muestran las iniciales.
  const [fallo, setFallo] = useState(false);
  useEffect(() => setFallo(false), [fotoUrl]);

  const medidas = ancho ? { width: '100%' as const, height: size } : { width: size, height: size };

  if (fotoUrl && !fallo) {
    return <Image source={{ uri: fotoUrl }} style={[styles.base, medidas]} onError={() => setFallo(true)} />;
  }
  return (
    <View style={[styles.base, medidas, { backgroundColor: colorDe(equipo) }]}>
      <Text style={[styles.iniciales, { fontSize: ancho ? 44 : size * 0.34 }]}>{iniciales(equipo)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  base: { borderRadius: 14, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  iniciales: { color: '#FFFFFF', fontWeight: '800', letterSpacing: 1 },
});

export default JerseyAvatar;
