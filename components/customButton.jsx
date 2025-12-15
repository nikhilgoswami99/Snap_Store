import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, StyleSheet } from "react-native";

const CustomButton = ({ title, handlePress, containerStyles, textStyles, isLoading }) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[
        styles.buttonContainer,
        isLoading && styles.buttonDisabled,
        containerStyles
      ]}
      disabled={isLoading}
    >
      <Text style={[styles.buttonText, textStyles]}>
        {title}
      </Text>

      {isLoading && (
        <ActivityIndicator
          animating={isLoading}
          color="#fff"
          size="small"
          style={styles.activityIndicator}
        />
      )}
    </TouchableOpacity>
  );
};


const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: "#FF9C01", 
    borderRadius: 10,         
    minHeight: 62,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#161622",          
    fontSize: 18,               
    fontFamily: "PSemiBold",
    fontWeight:"bold"  
  },
  activityIndicator: {
    marginLeft: 8,
  },
});

export default CustomButton;
