import{ StyleSheet, View, Image, Text } from 'react-native';

export default function App() {
    return (
        <View style={styles.container}>
            <Image
                source={require("@/assets/logo_teste.png")}
                style={styles.image}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: 900,
    },
    image: {
        width: "100%",
        height: 50,
        resizeMode: "contain",
    }
})
