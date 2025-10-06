import { Dimensions } from "react-native";

import globStyles from '../glob';

const styles = {
    container: {
        flex:1,
        justifyContent:'center',
        alignItems: 'center',
    },
    
    foregroundContainer: {
        backgroundColor: '#00000020',
        flex:1, 
        paddingHorizontal: 16,
        justifyContent: 'center',
    },

    headingContainer: {
        alignSelf: 'left',
    },

    heading: {
        // fontFamily: 'poppins',
        fontSize:38,
        fontWeight:500,
        // textTransform:'capitalize',
        alignSelf:'left',
        color: 'white'
    },

    logo: {
        width:72,
        height:72,
        marginVertical:12,
    },

    subheading: {
        fontSize:24,
        textWrap: 'wrap',
        fontWeight: 500,
        // textAlign:'center',
        marginVertical: 12,
        alignSelf: 'left',
        color: '#FFFFFF',
    },

    form: {
        width: Dimensions.get('screen').width - 32,
        height: Dimensions.get('screen').height * 0.45,
        marginVertical: 16,
    },
    ...globStyles,

    forgotPassword: {
        textAlign:'right',
        marginTop: 16,
        color: 'royalblue',
        fontWeight: 600,
    },

    alternate: {
        color: 'white',
        fontSize:15,
        fontWegiht: 400,
        textAlign:'center',
    },

    link: {
        color: 'royalblue',
        fontWeight: 500,
    }

};

export default styles;