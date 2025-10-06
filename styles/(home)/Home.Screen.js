import { Dimensions } from "react-native";

const styles = {
    safeArea: {
        flex:1,
        backgroundColor: 'white',
    },

    container: {
        flex:1,
        padding:16,
    },

    header: {
        width: Dimensions.get('screen').width - 32,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    usernameContainer: {
        flexDirection: 'column',
    },

    welcomeText: {
        fontSize: 24,
        textTransform: 'capitalize',
    },

    welcomeUsername: {
        fontSize: 36,
        fontWeight: 600,
    },

    search: {
        height: 50,
        backgroundColor:'white',
        borderWidth:2,
        borderColor: 'whitesmoke',
        borderRadius:12,
        justifyContent: 'flex-start',
        alignItems:'center',
        paddingHorizontal: 12,
        flexDirection: 'row',

        field: {
            color: 'black',
            fontSize:16,
            fontWeight: 500,
        }

    },


    scoreCardContainer: {
        marginVertical: 16,
        flexDirection: 'row',
        justifyContent:'center',
        alignItems:'center',
        borderRadius: 12,
    },
    scoreCard: {
        backgroundColor:'#0bd49127',
        borderRadius:12,
        width:Dimensions.get('screen').width - 20,
        height:160,
        marginHorizontal:4,
        alignItems:'center',
        justifyContent:'center',
        flexDirection:'column',
        overflow:'hidden'
    },
    cardTitle: {
        fontSize:18,
        fontWeight:400,
        color: '#03aa43a9'
    },
    cardScore: {
        fontSize:48,
        fontWeight: 600,
        color: '#03aa43a9'
    },
    quizzesContainer: {
        // backgroundColor:'red',
    },


    quizModalContainer: {
        flex:1,
        // backgroundColor:'red',
        padding:16,
    },


    modalTitleContainer: {
        justifyContent:'space-between',
        alignItems:'center',
        flexDirection:'row',
    },

    modalTitle: {
        fontSize:18,
        fontWeight:600,
        textTransform: 'capitalize',

    },

    modalCloseBtn: {
        width:42,
        height:42,
        // padding:8,
        backgroundColor:'whitesmoke',
        justifyContent:'center',
        alignItems:'center',
        borderRadius:25,

    },

    modalContent: {
        // minHeight: 100,
        paddingVertical:16,
        // marginVertical: 10,
        overflowY:'scroll',
    },  


    startQuizBtn: {
        backgroundColor:'lightgreen',
        padding:16,
        borderRadius:12,        
        borderWidth:2,
        borderColor:'green',

        text: {
            fontSize:14,
            fontWeight: 600,
            color: 'black',
            textAlign: 'center',
            textTransform: 'uppercase',
        }
    },


}

export default styles;