import { Dimensions } from "react-native";

import globStyles from '../glob';

const styles = {
    container: {
        backgroundColor:'white',
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        paddingHorizontal: 16,
    },

    logo: {
        width:64,
        height:64,
        marginVertical:12,
    },

    subheading: {
        fontSize:16,
        fontWeight: 500,
        textAlign:'center',
        marginVertical: 12,
    },

    form: {
        width: Dimensions.get('screen').width - 32,
        height: Dimensions.get('screen').height * 0.6,
        backgroundColor: '#ffffff13',
        marginVertical: 16,
    },
    ...globStyles,

    alternate: {
        fontSize:15,
        fontWegiht: 400,
    },

    link: {
        color: 'royalblue',
        fontWeight: 500,
    }

};

export default styles;