import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
const Contact = () => {
return (
    <View style={styles.container}>
        <Link href="/" style={styles.link}>Back Home</Link>
    <Text style={styles.title}>Contact page</Text>
    </View>
);
};

export default Contact;

const styles = StyleSheet.create({
container: {
    flex: 1,
    alignItems: "center",
    // justifyContent: "center",
    marginTop:50,
},
link:{
    marginVertical:10,
    borderBottomWidth:1,
},

title: {
    fontWeight: "bold",
    fontSize: 30,
    marginTop:200,
},
});
