import { StatusBar } from "expo-status-bar";
import { Image, Text, TextInput, View } from "react-native";


import { ImageBackground } from "expo-image";
import { Link, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAppContext } from '../context/ContextProvider';

import ButtonWithText from "../../components/ButtonWithText";
import Spacer from "../../components/Spacer";
import styles from '../../styles/(auth)/Login.Screen';



function LoginScreen() {

    const appLogo = require('../../assets/images/react-logo.png');
    const background = require('../../assets/images/background-login.jpg');

    const navigator = useRouter();
    const {user} = useAppContext();

    const handleLogin = ()=> {

        console.log("Button Pressed");

        
        if (user && user?.loggedIn)
            navigator.navigate('/(home)/');
        
        else
            alert("Login failed");

    }

    return (
        <ImageBackground source={background} style={styles.container}>
            <SafeAreaView style={styles.foregroundContainer}>
                <StatusBar style="dark" backgroundColor="tranparent"></StatusBar>
                <Image style={styles.logo} source={appLogo}></Image>
                <View style={styles.headingContainer}>
                    <Text style={styles.heading}>Let's pick up where you left off</Text>
                </View>
                <Text style={styles.subheading}>We're happy to see you again!</Text>

                <View style={styles.form}>
                    <TextInput style={styles.inputField} placeholder={'Email Address'} placeholderTextColor={'#ffffff90'} cursorColor={'white'}></TextInput>
                    <TextInput style={styles.inputField} placeholder={'Enter Password'} placeholderTextColor={'#ffffff90'} cursorColor={'white'}></TextInput>

                    <Link href={'/'} style={styles.forgotPassword}>
                        <Text>
                            Forgot Password?
                        </Text>
                    </Link>

                    <Spacer size={16}></Spacer>

                    <ButtonWithText text={'Sign In'} onPress={()=>handleLogin()}></ButtonWithText>
                </View>

                <Text style={styles.alternate}>Don't have an account?
                    <Link dismissTo href={'/'}>
                        <Text style={styles.link}>&nbsp; Create new.</Text>
                    </Link>
                </Text>
            </SafeAreaView>
        </ImageBackground>
    )

}


export default LoginScreen;