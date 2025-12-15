import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  Image,
  StyleSheet,
  Alert,
} from "react-native";
import { Link, router } from "expo-router";

import images from "../../constants/images";
import CustomButton from "../../components/customButton";
import FormField from "../../components/formField";

import { createUser } from "../../lib/appwrite";
import { useState } from "react";

const SignUp = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setSubmitting] = useState(false);

  const submitDetails = async () => {
    // if (form.username === "" || form.email === "" || form.password === "") {
    //   Alert.alert("Please fill in all fields");
    // }

    setSubmitting(true);

    try {
      const result = await createUser(form);
      Alert.alert("Account created successfully please sign in now");

      console.log(result);
      

      router.replace('/sign-In');

    } catch (error) {
      console.log(error);
    } finally {
      setForm({
        username: "",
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

          <Text style={styles.title}>Sign Up to Aora</Text>

          <FormField
            title="Username"
            value={form.username}
            handleChangeText={(e) => setForm({ ...form, username: e })}
            otherStyles={styles.formField}
          />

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
            title="Sign Up"
            handlePress={submitDetails}
            containerStyles={styles.button}
            isLoading={isSubmitting}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <Link href="/sign-In" style={styles.footerLink}>
              SignIn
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
    marginTop: 30,
    textAlign: "center",
  },
  formField: {
    marginTop: 12,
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

export default SignUp;
