import { StatusBar } from "expo-status-bar";
import { Image, Text, TextInput, View } from "react-native";


import { ImageBackground } from "expo-image";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import ButtonWithText from "../../components/ButtonWithText";
import Spacer from "../../components/Spacer";
import styles from '../../styles/(auth)/Register.Screen';



function RegisterScreen() {

    const appLogo = require('../../assets/images/react-logo.png');
    const background = require('../../assets/images/background-register.jpg');

    return (
        <ImageBackground source={background} style={styles.container}>
            <SafeAreaView style={styles.foregroundContainer}>
                    <StatusBar style="dark" backgroundColor="tranparent"></StatusBar>
                    <Image style={styles.logo} source={appLogo}></Image>
                    <View style={styles.headingContainer}>
                        <Text style={styles.heading}>Your journey starts here</Text>
                        {/* <Text style={styles.heading}>starts here</Text> */}
                    </View>
                    <Text style={styles.subheading}>It's fast, free, and we'll never share your data.</Text>

                    <View style={styles.form}>
                        <TextInput style={styles.inputField} placeholder={'First Name'} placeholderTextColor={'#ffffff90'} cursorColor={'white'}></TextInput>
                        <TextInput style={styles.inputField} placeholder={'Last Name'}  placeholderTextColor={'#ffffff90'} cursorColor={'white'}></TextInput>
                        <TextInput style={styles.inputField} placeholder={'Email Address'}  placeholderTextColor={'#ffffff90'} cursorColor={'white'}></TextInput>

                        <Spacer size={16}></Spacer>

                        <ButtonWithText text={'Create account'}></ButtonWithText>
                    </View>

                    <Text style={styles.alternate}>Already have an account?
                        <Link href={'/login'}>
                            <Text style={styles.link}>&nbsp; Sign In</Text>
                        </Link>
                    </Text>
            </SafeAreaView>
        </ImageBackground>
    )

}


export default RegisterScreen;