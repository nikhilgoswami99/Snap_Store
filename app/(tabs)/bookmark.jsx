import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Bookmark = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookmark</Text>
    </View>
  )
}

export default Bookmark

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});