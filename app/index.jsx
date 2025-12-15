import { useState } from "react";
import { StyleSheet, View, Text, ScrollView, Image } from "react-native";

import { StatusBar } from "expo-status-bar";

import images from "../constants/images";
import { Redirect, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "../components/customButton";

import { useGlobalContext } from "../context/globalProvider";

export default function App() {
  const {loading, isLogged} = useGlobalContext();

  if (!loading && isLogged) return <Redirect href="/home" />;

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerContainer}>
          <Image
            style={styles.logoImage}
            source={images.logo}
            resizeMode="contain"
          />

          <Image
            style={styles.cardsImage}
            source={images.cards}
            resizeMode="contain"
          />

          <View style={styles.discoverContainer}>
            <Text style={styles.discoverText}>
              Discover Endless{"\n"}
              Possibilities with <Text style={styles.highlightText}>Aora</Text>
            </Text>

            <Image
              source={images.path}
              style={styles.underlineImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.subtitleText}>
            Where Creativity Meets Innovation: Embark on a Journey of Limitless
            Exploration with Aora
          </Text>
          <CustomButton
            handlePress={() => router.push("/sign-In")}
            title="Continue with Email"
          />
        </View>
      </ScrollView>
      <StatusBar backgroundColor="#161622" style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: "#161622",
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerContainer: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    height: "100%",
  },
  logoImage: {
    width: 130,
    height: 84,
  },
  cardsImage: {
    width: "100%",
    maxWidth: 380,
    height: 298,
  },
  discoverContainer: {
    position: "relative",
    marginTop: 20,
    alignItems: "center",
  },
  discoverText: {
    fontSize: 24,
    color: "#FFFFFF",
    fontWeight: "bold",
    textAlign: "center",
  },
  highlightText: {
    color: "#FBC02D",
  },
  underlineImage: {
    width: 136,
    height: 15,
    position: "absolute",
    bottom: -8,
    right: -35,
  },
  subtitleText: {
    fontSize: 14,
    fontFamily: "PRegular",
    color: "#E5E5E5",
    marginTop: 28,
    marginBottom: 28,
    textAlign: "center",
    lineHeight: 20,
  },
});
