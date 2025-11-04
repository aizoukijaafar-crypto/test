import { StyleSheet, Text, View, Image, Button } from "react-native";
import React from "react";
import img1 from '../assets/img/vecteezy_cheerful-3d-avatar-with-glasses-for-digital-marketing_57357660.png'
import { Link } from 'expo-router'
import { useNavigation } from '@react-navigation/native';
const Home = () => {
    const navigation = useNavigation ()
return (
<View style={styles.container}>
    <Image source={img1} style={styles.img}/>

    <Button
        title="Start"
        onPress={() => navigation.navigate('about')}
    />
    <Image source={img1} style={styles.img}/>
</View>
);
};

export default Home;

const styles = StyleSheet.create({
    container : {
        flexDirection:'row',
        gap:20,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom:80,
        marginTop:250,
    },

    // title: {
    //     fontWeight:'bold',
    //     fontSize: 30,
        
    // },
    img:{
        marginVertical:20,
        width:100,
        height:100,
        borderRadius:200,
        marginBottom:50,
    },

//     link:{
//     marginVertical:10,
//     borderBottomWidth:1,
// },

    // card: {
    //     backgroundColor: '#eee',
    //     color: '#b91818ff',
    //     padding:20,
    //     borderRadius: 5,
    //     boxShadow: '4px 4px rgba(0,0,0,0.1)',
    // }
});
