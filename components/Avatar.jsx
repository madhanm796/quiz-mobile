import { Image } from "expo-image";
import { View } from "react-native";

function Avatar (props) {

    const width = props?.width || 32;
    const height = props?.height || 32;

    const defaultPic = require('../assets/images/react-logo.png');
    const avatar = props?.imgSrc || defaultPic;

    const styles = {
        container: {
            width:width,
            height: height,
            borderRadius: width * 0.5,
        }
    }

    return (
        <View style={styles.container}> 
            <Image source={avatar} style={styles.container}></Image>
        </View>
    )
}

export default Avatar;