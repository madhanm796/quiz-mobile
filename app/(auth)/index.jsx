import { StatusBar } from "expo-status-bar";
import { Image, Text, TextInput, View } from "react-native";


import { Link } from "expo-router";
import styles from '../../styles/(auth)/Register.Screen';
import ButtonWithText from "../../components/ButtonWithText";
import Spacer from "../../components/Spacer";



function RegisterScreen() {

    const appLogo = require('../../assets/images/react-logo.png');

    return (
        <View style={styles.container}>
            <StatusBar style="dark"></StatusBar>
            <Image style={styles.logo} source={appLogo}></Image>
            <Text style={styles.subheading}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</Text>

            <View style={styles.form}>
                <TextInput style={styles.inputField} placeholder={'First Name'}></TextInput>
                <TextInput style={styles.inputField} placeholder={'Last Name'}></TextInput>
                <TextInput style={styles.inputField} placeholder={'Email Address'}></TextInput>

                <Spacer></Spacer>

                <ButtonWithText text={'Create account'}></ButtonWithText>
            </View>

            <Text style={styles.alternate}>Already have an account?
                <Link href={'/login'}>
                    <Text style={styles.link}>&nbsp; Sign In</Text>
                </Link>
            </Text>

        </View>
    )

}


export default RegisterScreen;