import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity,
  Button,
  ScrollView,
} from "react-native";
import { useState } from "react";

export default function App() {
  // Form states
  const [Name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [Hoddy, setHoddy] = useState("");

  // Users list
  const [users, setUsers] = useState([]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Users Form</Text>
      <StatusBar style="light" />

      {/* FORM */}
      <View style={styles.form}>
        <TextInput
          placeholder="Enter Name"
          placeholderTextColor="#aaa"
          value={Name}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput
          placeholder="Course"
          placeholderTextColor="#aaa"
          value={course}
          onChangeText={setCourse}
          style={styles.input}
        />

        <TextInput
          placeholder="Hoddy"
          placeholderTextColor="#aaa"
          value={Hoddy}
          onChangeText={setHoddy}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={() => {
            if (!Name || !course || !Hoddy) return;

            const newUser = {
              id: Date.now().toString(),
              name: Name,
              course: course,
              hoddy: Hoddy,
            };

            setUsers([...users, newUser]);

            setName("");
            setCourse("");
            setHoddy("");
          }}
        >
          <Text style={{ fontSize: 20, textAlign: "center", color: "white" }}>
            Submit
          </Text>
        </TouchableOpacity>
      </View>

      {/* USERS LIST */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {users.map((user) => (
          <Card
            key={user.id}
            name={user.name}
            course={user.course}
            hoddy={user.hoddy}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const Card = ({ name, course, hoddy }) => {
  return (
    <View style={styles.card}>
      <Image
        style={styles.image}
        source={{
          uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
        }}
      />
      <View style={styles.cardDetail}>
        <Text style={styles.CardText}>Name : {name}</Text>
        <Text style={styles.CardText}>Course : {course}</Text>
        <Text style={styles.CardText}>Hoddy : {hoddy}</Text>
        <Button title="Call Me" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#030303ff",
    alignItems: "center",
    paddingTop: 70,
  },
  text: {
    color: "white",
    fontSize: 20,
    marginBottom: 10,
  },
  input: {
    borderColor: "white",
    borderWidth: 1,
    width: 150,
    height: 50,
    borderRadius: 10,
    color: "white",
    paddingHorizontal: 10,
  },
  form: {
    rowGap: 20,
    columnGap: 10,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 350,
    marginBottom: 20,
  },
  card: {
    height: 300,
    width: 250,
    backgroundColor: "white",
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  image: {
    height: 100,
    width: 100,
    borderRadius: 50,
    resizeMode: "cover",
    marginTop: 10,
  },
  cardDetail: {
    padding: 10,
  },
  CardText: {
    fontSize: 18,
    padding: 4,
  },
  btn: {
    backgroundColor: "#0d81ceff",
    paddingVertical: 10,
    width: 100,
    borderRadius: 10,
  },
});
