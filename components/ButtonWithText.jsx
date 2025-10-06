import { Pressable, Text } from 'react-native';

function ButtonWithText(props) {

    const styles = {
        container: {
            height: 58,
            backgroundColor: 'black',
            // flex:1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 16,
            borderRadius: 12,
        },
        text: {
            fontSize: 16,
            fontWeight: 500,
            color: 'white',
        }
    }

    return (
        <Pressable style={styles.container} onPress={props.onPress}>
            <Text style={styles.text}>{props.text}</Text>
        </Pressable >
    )

}

export default ButtonWithText;