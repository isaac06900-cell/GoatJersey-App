import DetallePublicacionPage from '@/features/publicaciones/screens/DetallePublicacionPage';
import { useLocalSearchParams } from 'expo-router';

export default function DetallePublicacion() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <DetallePublicacionPage id={Number(id)} />;
}
