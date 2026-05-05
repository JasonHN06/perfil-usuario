import { StyleSheet, Text, View } from "react-native";
import UserProfile from "./components/UserProfile";

export default function App() {
  const users = [
    {
      name: "Jason",
      age: 19,
      city: "El Progreso, Yoro",
      occupation: "Desarrollador",
    },
    {
      name: "John",
      age: 25,
      city: "Tegucigalpa, FM",
      occupation: "Diseñador",
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil de Usuario</Text>
      {users.map((user, index) => (
        <UserProfile key={index} {...user} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
});
