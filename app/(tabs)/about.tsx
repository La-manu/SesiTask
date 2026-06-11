import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>L</Text>
        </View>

        <Text style={styles.name}>
          Lay
        </Text>

        <Text style={styles.role}>
          Estudante de Desenvolvimento de Sistemas
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>
          📖 Informações
        </Text>

        <Text style={styles.info}>
          🎓 Curso: Desenvolvimento de Sistemas
        </Text>

        <Text style={styles.info}>
          💻 Disciplina: PPDM
        </Text>

        <Text style={styles.info}>
          🚀 Projeto desenvolvido com Expo Router
        </Text>

        <Text style={styles.info}>
          🔷 Linguagem: TypeScript
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#98cce8ff",
    padding: 20,
    justifyContent: "center",
  },

  profileCard: {
    backgroundColor: "#35638bff",
    borderRadius: 30,
    padding: 25,
    alignItems: "center",
    marginBottom: 20,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#1b4c63ff",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 15,
  },

  avatarText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
  },

  name: {
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
  },

  role: {
    color: "#94A3B8",
    marginTop: 6,
    textAlign: "center",
  },

  infoCard: {
    backgroundColor: "#35638bff",
    borderRadius: 30,
    padding: 25,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 15,
  },

  info: {
    color: "#CBD5E1",
    fontSize: 16,
    marginBottom: 12,
    lineHeight: 24,
  },
});