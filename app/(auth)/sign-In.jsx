import { SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ScrollView, Dimensions, Image, StyleSheet, Alert } from "react-native";
import { Link, router } from "expo-router";

import images  from "../../constants/images";
import  CustomButton from "../../components/customButton";
import  FormField  from "../../components/formField";

import {loginUser} from '../../lib/appwrite'
import { useState } from "react";

const SignIn = () => {
  const [isSubmitting, setSubmitting] = useState(false);
    const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submitDetails = async () => {
  
      setSubmitting(true);
  
      try {
        const result = await loginUser(form);
        Alert.alert("Logged in successfully");
  
        console.log(result);
        
  
        router.replace('/home');
  
      } catch (error) {
        console.log(error);
      } finally {
        setForm({
          email: "",
          password: "",
        });
        setSubmitting(false);
      }
    };
  

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.innerContainer}>
          <Image
            source={images.logo}
            resizeMode="contain"
            style={styles.logo}
          />

          <Text style={styles.title}>Log in to Aora</Text>

          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({ ...form, email: e })}
            otherStyles={styles.formField}
            keyboardType="email-address"
          />

          <FormField
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({ ...form, password: e })}
            otherStyles={styles.formField}
          />

          <CustomButton
            title="Sign In"
            handlePress={submitDetails}
            containerStyles={styles.button}
            isLoading={isSubmitting}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account?</Text>
            <Link href="/sign-Up" style={styles.footerLink}>
              SignUp
            </Link>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#161622", 
  },
  innerContainer: {
    width: "100%",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 16,
    marginVertical: 5,
    minHeight: Dimensions.get("window").height - 100,
  },
  logo: {
    width: 115,
    height: 34,
    alignSelf: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    color: "#FFFFFF",
    marginTop: 40,
    textAlign: "center",
  },
  formField: {
    marginTop: 28,
  },
  button: {
    marginTop: 28,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 20,
    gap: 8,
  },
  footerText: {
    fontSize: 16,
    color: "#E5E5E5",
  },
  footerLink: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FF9C01", 
  },
});

export default SignIn;
