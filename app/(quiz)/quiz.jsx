import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconButton } from "../../components/IconButton";
import styles from '../../styles/(quiz)/Quiz.Screen';

export default function Test () {

    // const bannerImageUrl = require('../../assets/images/')

    return (
        // <ImageBackground>
        <View style={{flex: 1, backgroundColor: 'white'}}>
            <LinearGradient style={styles.banner} colors={
                ['#833AB4', '#FD1D1D', '#FCB045']
            }>
                    <IconButton name={'arrow-back'} size={24} color={'white'} bgColor={'#ffffff20'}></IconButton>
                    <Text style={styles.bannerText}>Data structures and algorithms</Text>
            </LinearGradient>
            <View style={styles.questionSection}>
                <View style={styles.header}>
                    <Text style={styles.header.questionNo}>Q1</Text>
                    <Text style={styles.header.question}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Libero quaerat culpa optio suscipit?</Text>
                </View>
                <View>
                    <Text>Options</Text>

                </View>
            </View>
        </View>
    )

}