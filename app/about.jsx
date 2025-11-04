import { StyleSheet, Text, View, useColorScheme, Image, Button } from "react-native";
import React from "react";
import { Link } from "expo-router";
import { useNavigation } from '@react-navigation/native';
import img1 from '../assets/img/toyota.webp'
import img2 from '../assets/img/mercedes.jpg'
import { Colors } from "../constants/Colors"

const About = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light
    const navigation = useNavigation()
return (
    <View style={[styles.container, { backgroundColor: theme.background } ]}>
        <Image source={img1} style={styles.img}/>
    <Text style={styles.title}>Details</Text>
    <Image source={img2} style={styles.img}/>
    <Text style={styles.title}>Details</Text>
    <Button
            title="back"
            onPress={() => navigation.navigate('index')}
        />
    </View>
);
};

export default About;

const styles = StyleSheet.create({
container: {
    flexDirection:'column',
    gap:20,
    alignItems: "center",
    marginTop:50,
},

img:{
    width:300,
    height:200,
}

// title: {
//     fontWeight: "bold",
//     fontSize: 30,
//     marginTop:200,
// },
});
