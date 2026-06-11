import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  
} from "react-native";

import { Image } from "react-native";
import { router } from "expo-router";
import { tasks } from "../data/tasks";
import { Task } from "../types/Task";

export default function Home() {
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

  return (
    <View style={styles.container}>
     <View style={styles.bannerContainer}>
  <Image
    source={{
      uri: "https://www.sesisp.org.br/images/Sesi-SP.jpg",
    }}
    style={styles.banner}
  />
</View>
      <View style={styles.header}>
        <Text style={styles.title}>📚 Tarefas</Text>

        <Text style={styles.subtitle}>
          Você possui {tasks.length} tarefas cadastradas
        </Text>
      </View>
      
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          
          paddingBottom: 80,
        }}
        renderItem={({ item }: { item: Task }) => (
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.card}
            onPress={() =>
              router.push(`/details/${item.id}`)
            }
          >
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>
                {item.titulo}
              </Text>

              <Text style={styles.arrow}>›</Text>
            </View>

            <Text style={styles.date}>
              📅 {item.data}
            </Text>

            <View
              style={[
                styles.badge,
                getCategoryStyle(item.categoria),
              ]}
            >
              <Text style={styles.badgeText}>
                {item.categoria}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#98cce8ff",
    paddingHorizontal: 20,
    paddingTop: 25,
  },
  bannerContainer: {
   
  width: "35%",
  height: 40,
  borderRadius: 14,
  overflow: "hidden",
  marginBottom: 10,
  alignSelf: "center", // 👈 isso aqui resolve
  shadowColor: "#000",
  shadowOpacity: 0.3,
  shadowRadius: 10,
  elevation: 6,

},

banner: {
  width: "100%",
  height: "100%",
  resizeMode: "cover",
},

  header: {
    marginBottom: 25,
  },

  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1b2e4cff",
  },

  subtitle: {
    fontSize: 15,
    color: "#324667ff",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#35638bff",
    borderRadius: 25,
    padding: 20,
    marginBottom: 18,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    flex: 1,
  },

  arrow: {
    fontSize: 28,
    color: "#8B5CF6",
    marginLeft: 10,
  },

  date: {
    marginTop: 12,
    color: "#CBD5E1",
    fontSize: 15,
  },

  badge: {
    alignSelf: "flex-start",
    marginTop: 15,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 50,
  },

  badgeText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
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
});