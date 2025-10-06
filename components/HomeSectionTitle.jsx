import { Dimensions, Text, View } from "react-native";

function HomeSectionTitle (props) {

    const styles = {
        container: {
            width: Dimensions.get('window').width
        },
        title: {
            fontSize: 18,
            fontWeight: 600,
            color: 'black',
            textTransform: 'capitalize',
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{props?.title}</Text>
        </View>
    )
}

export default HomeSectionTitle;