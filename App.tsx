import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Unidad Educativa Tecnico Salesiano</Text>
      <Text>Bienvenido</Text>
      <Button title="Oferta academica"
        onPress={() => Alert.alert('Oferta académica', '¿Quieres unirte a esta institución?')} />
      <Button title="Horarios"
        onPress={() => Alert.alert('Horarios', 'Te esperamos')} />
      <Button title="Contactos"
        onPress={() => Alert.alert('Contactos', '¡Contactanos!')} />
    </View>
  );
}