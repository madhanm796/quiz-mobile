import { Dimensions, Modal, View } from "react-native";

export default function HomeQuizModal ({children, setIsVisible, isVisible}) {

    const styles = {
        modalContent: {
            width:Dimensions.get('screen').width,
            // height:Dimensions.get('screen').height * .30,
            position:'absolute',
            bottom:0,
            // left:0,
            // transform: 'translate(-50%, -50%)',
            // flex:1,
            alignSelf: 'center',
            borderTopRightRadius: 25,
            borderTopLeftRadius: 25,
            borderWidth:1,
            borderColor:'whitesmoke',
            overflow:'hidden',
            backgroundColor:'white',
            // padding:16,
        },
    };

    return (

        <Modal transparent={true} animationType={'slide'} visible={isVisible} onRequestClose={()=>setIsVisible(false)}>
            <View style={styles.modalContent}>
                {children}
            </View>
        </Modal>
    )
}