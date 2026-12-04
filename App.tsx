import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Daniel</Text>
      <Button title="Clases"
        onPress={() => Alert.alert('Clases', 'Revisa tu horario')} />
      <Button title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Ve las diferentes actividades del año')} />
      <Button title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', '¡No te olvides de estos mensajes!')} />
    </View>
  );
}