import { View, Text, StyleSheet } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { tasks } from "../data/tasks";

export default function Details() {
  const { id } = useLocalSearchParams();

  const task = tasks.find(
    (item) => item.id === id
  );

  const getCategoryStyle = (categoria: string) => {
    switch (categoria) {
      case "Prova":
        return styles.prova;

      case "Trabalho":
        return styles.trabalho;

      default:
        return styles.atividade;
    }
  };

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>
          Tarefa não encontrada 😢
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.pageTitle}>
          Detalhes da Tarefa
        </Text>

        <Text style={styles.title}>
          {task.titulo}
        </Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            📅 Data
          </Text>

          <Text style={styles.value}>
            {task.data}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            📚 Categoria
          </Text>

          <View
            style={[
              styles.badge,
              getCategoryStyle(task.categoria),
            ]}
          >
            <Text style={styles.badgeText}>
              {task.categoria}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#98cce8ff",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#35638bff",
    borderRadius: 30,
    padding: 25,

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  pageTitle: {
    color: "#5ccaf6ff",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    textTransform: "uppercase",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginBottom: 30,
  },

  infoBox: {
    backgroundColor: "#7eb1cdff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,
  },

  label: {
    color: "#0d2129ff",
    fontSize: 14,
    marginBottom: 5,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  badge: {
    alignSelf: "flex-start",
    marginTop: 5,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 50,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  prova: {
    backgroundColor: "#EF4444",
  },

  trabalho: {
    backgroundColor: "#3B82F6",
  },

  atividade: {
    backgroundColor: "#10B981",
  },

  error: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 20,
  },
});