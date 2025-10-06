import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";

function QuizCard ({item, onPress }) {

    const router = useRouter()

    const styles = {
        container: {
            width: Dimensions.get('screen').width - 32,
            // backgroundColor: 'yellow',
            marginBottom:5,
            paddingVertical:10,
            paddingHorizontal: 8,
            flexDirection:'row',
            justifyContent:'start',
            alignItems:'center',
            borderWidth:2,
            borderColor:'whitesmoke',
            borderRadius:8,
        },
        img: {
            width:48,
            height:48,
            backgroundColor:'#03aa43a9',
            borderRadius: 12,
        },
        right_col: {
            flexDirection: 'column',
            marginLeft:12,

        },
        title: {
            fontSize:18,
            fontWeight:600,
        },
        description: {
            fontSize:16,
            fontWeight:500,
        }
    }

    return (
        <TouchableOpacity style={styles.container} onPress={()=>onPress(item.quizId)}>
            <Image style={styles.img}></Image>
            <View style={styles.right_col}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.description}>{item.description.length > 25 ? item.description.substring(0, 25) + '...' : item.description}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default QuizCard;