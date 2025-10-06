import { Dimensions, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { MaterialIcons } from "@expo/vector-icons";
import { Image, ImageBackground } from "expo-image";
import Avatar from "../../components/Avatar";
import HomeSectionTitle from "../../components/HomeSectionTitle";
import Spacer from "../../components/Spacer";
import styles from '../../styles/(home)/Home.Screen';
import { useAppContext } from "../context/ContextProvider";

import React from "react";
import HomeQuizModal from "../../components/Modal";
import QuizCard from "../../components/QuizCard";
import quizzes from '../../data/quizzes.json';

function Home() {

    const scoreCard = require('../../assets/images/scorecard.png');
    const [selectedQuiz, setSelectedQuiz] = React.useState({});
    const [showOptions, setShowOptions] = React.useState(false);

    const handleQuizSelection = (id)=> {
        setSelectedQuiz(quizzes.find((item) => item.quizId == id));
        setShowOptions(true);

        // console.log(selectedQuiz[0].title);
    }
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Header></Header>
                <Spacer size={8}></Spacer>
                <View style={styles.search}>
                    <MaterialIcons color={'lightgray'} name="search" size={28}></MaterialIcons>
                    <TextInput
                        placeholder={'Search quiz, category...'}
                        style={styles.search.field}
                        cursorColor={'red'}
                    ></TextInput>
                </View>

                {/* <Spacer size={8}></Spacer> */}
                {/* <HomeSectionTitle title={'Learning progress'}></HomeSectionTitle> */}
                <View style={styles.scoreCardContainer}>
                    <ImageBackground blurRadius={5}  style={styles.scoreCard}>
                        <Text style={styles.cardScore}>{243}</Text>
                        <Text style={styles.cardTitle}>
                            Your score
                        </Text>
                    </ImageBackground>
                    {/* <ImageBackground blurRadius={5} style={styles.scoreCard}>
                        <Text style={styles.cardScore}>{11}</Text>
                        <Text style={styles.cardTitle}>
                            In Progress
                        </Text>
                    </ImageBackground> */}
                </View>


                <HomeSectionTitle title={'Practice more'}></HomeSectionTitle>

                <Spacer size={8}/>

                <FlatList style={styles.quizzesContainer} data={quizzes} renderItem={({index, item})=>(                   
                    
                        <QuizCard item={item} key={index} onPress={handleQuizSelection}></QuizCard>
                )}>
                    
                </FlatList>
                
                {/* Bottom Sheet Modal */}
                
                {
                    (showOptions && selectedQuiz != undefined) ? 

                    <HomeQuizModal isVisible={true} setIsVisible={setShowOptions}>
                        <View style={styles.quizModalContainer}>
                            <View style={styles.modalTitleContainer}>
                                <Text style={styles.modalTitle}>{selectedQuiz.title}</Text>
                                <Pressable onPress={()=>setShowOptions(false)} style={styles.modalCloseBtn}>
                                    <MaterialIcons name={'close'} size={24} color={'#181818ff'}></MaterialIcons>
                                </Pressable>
                            </View>
                            <View style={{flex:1, padding:0,}}>

                                <View style={styles.modalContent}>
                                    <Image 
                                    style={{marginBottom:10, borderRadius:12,}}
                                    source={{uri: 'https://miro.medium.com/v2/resize:fit:720/format:webp/1*4ZcW5tSdizlbtDQyVpRTuA.jpeg'}} width={
                                        Dimensions.get('screen').width - 32
                                    } height={200}
                                        contentFit='fill'
                                    ></Image>
                                </View>
                                <Pressable style={styles.startQuizBtn}>
                                    
                                        <Text style={styles.startQuizBtn.text}>Start Quiz</Text>
                                    
                                </Pressable>
                            </View>
                        </View>
                    </HomeQuizModal>

                    :

                    <></>
                }

            </View>
        </SafeAreaView>
    )

}


function Header() {

    const { user } = useAppContext();
    const avatar = require('../../assets/images/icon.png');

    return (
        <View style={styles.header}>
            <View style={styles.usernameContainer}>
                <Text style={styles.welcomeText}>
                    welcome back,
                </Text>
                <Text style={styles.welcomeUsername}>{user.username}</Text>
            </View>
            <Avatar width={48} height={48} imgSrc={avatar}></Avatar>
        </View>
    )
}

export default Home;