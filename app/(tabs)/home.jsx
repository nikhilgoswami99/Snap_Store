import { SafeAreaView } from "react-native-safe-area-context";
import { FlatList, Image, Text, View, StyleSheet, RefreshControl } from "react-native";

import { images } from "../../constants";

import {
  SearchInput,
  VideoCard,
  EmptyState,
  Trending,
} from "../../components/index";
import { useState } from "react";

const Home = () => {
  const [refreshing, setRefreshing] = useState(false);
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={[]}
        keyExtractor={(item) => ""}
        renderItem={({item}) => {
          <VideoCard title="" thumbnail="" video="" creator="" avatar="" />
        }}
        ListHeaderComponent={() => (
          <View style={styles.headerWrapper}>
            <View style={styles.topRow}>
              <View>
                <Text style={styles.welcomeText}>Welcome Back</Text>
                <Text style={styles.userName}>Nikhil Goswami</Text>
              </View>

              <View style={styles.logoWrapper}>
                <Image
                  source={images.logoSmall}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
            </View>

            <SearchInput />

            <View style={styles.latestWrapper}>
              <Text style={styles.latestTitle}>Latest Videos</Text>
              <Trending posts={[{id:1}, {id:2}, {id:3}] ?? []} />
            </View>
          </View>
        )}
        ListEmptyComponent={() => (
          <EmptyState
            title="No Videos Found"
            subtitle="No videos created yet"
          />
        )}

        refreshControl={
          <RefreshControl refreshing={refreshing}  />
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#161622",
    flex: 1,
  },
  headerWrapper: {
    marginVertical: 24,
    paddingHorizontal: 16,
    gap: 24,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  welcomeText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#CDCDE0",
  },
  userName: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 24,
    color: "#FFFFFF",
  },
  logoWrapper: {
    marginTop: 6,
  },
  logo: {
    width: 36,
    height: 40,
  },
  latestWrapper: {
    width: "100%",
    paddingTop: 20,
    paddingBottom: 32,
  },
  latestTitle: {
    fontSize: 18,
    fontFamily: "Poppins-Regular",
    color: "#CDCDE0",
    marginBottom: 12,
  },
});

export default Home;
