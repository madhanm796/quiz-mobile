import {View, Text} from 'react-native';

function ButtonWithText (props) {

    const styles = {
        container: {
            height:58,
            backgroundColor:'royalblue',
            // flex:1,
            justifyContent: 'center',
            alignItems: 'center',
            padding:16,
            borderRadius: 12,
        },
        text: {
            fontSize:16,
            fontWeight: 500,
            color: 'white',
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>{props.text}</Text>
        </View>
    )

}

export default ButtonWithText;