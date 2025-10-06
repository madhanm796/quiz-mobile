import { MaterialIcons } from "@expo/vector-icons";
import { Pressable } from "react-native";

export function IconButton({ name, size, color, bgColor}) {
    return (
        <Pressable style={{
            width:38 + 16,
            height: 38 + 16,
            padding:8,
            backgroundColor: bgColor,
            borderRadius: 12,
            margin:16,
        }}>
            <MaterialIcons style={{padding:4,}} name={name} size={size} color={color}></MaterialIcons>
        </Pressable>
    )
}