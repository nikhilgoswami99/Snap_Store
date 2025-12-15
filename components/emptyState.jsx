import { router } from "expo-router";
import { View, Text, Image, StyleSheet } from "react-native";

import { images } from "../constants";
import CustomButton from "./customButton";

const EmptyState = ({ title, subtitle }) => {
  return (
    <View style={styles.container}>
      <Image
        source={images.empty}
        resizeMode="contain"
        style={styles.image}
      />

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>

      <CustomButton
        title="Create Videos"
        // handlePress={() => router.push("/home")}
        containerStyles={styles.button}
      />
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  image: {
    width: 250,
    height: 180,
  },
  title: {
    fontSize: 14,
    fontFamily: "Poppins-Medium",
    color: "#CDCDE0",
  },
  subtitle: {
    fontSize: 16, 
    textAlign: "center",
    fontFamily: "Poppins-SemiBold",
    color: "#FFFFFF",
    marginTop: 8,
  },
  button: {
    marginTop:20,
    marginBottom:50
  }
});
