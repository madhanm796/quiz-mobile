import { Dimensions } from "react-native";

const styles = {
    banner: {
        width:Dimensions.get('screen').width,
        height: Dimensions.get('screen').height * .35,
        backgroundColor:'black',
        borderBottomLeftRadius:25,
        borderBottomRightRadius:25,
        justifyContent: 'space-evenly',
        alignCenter: 'center',
    },
    bannerText: {
        textAlign: 'center',
        fontSize:32,
        fontWeight: 600,
        color: 'white',
        textTransform: 'captalize',
    },
    questionSection: {
        flex: 1,
        // backgroundColor: 'yellow',
        // padding:16,
        marginTop: 8,
    },
    header: {
        width: Dimensions.get('screen').width - 32,
        paddingHorizontal: 16,
        // backgroundColor: 'red',
        justifyContent: 'center',
        alignItems: 'flex-start',
        alignSelf: 'center',
        flexDirection: 'row',
        paddingVertical: 20,

        heading: {
            fontSize: 18,
            fontWeight: 600,
        },
        questionNo:{
            fontSize:32, backgroundColor: 'hotpink',
        },
        question: {
            fontSize:20,
            fontWeight: 600,
            padding:10,
            // backgroundColor: 'whitesmoke',

        }
    }
};

export default styles;