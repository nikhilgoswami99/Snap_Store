import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Create = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create</Text>
    </View>
  )
}

export default Create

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
