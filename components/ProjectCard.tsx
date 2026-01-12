import {Image, StyleSheet, Text, View} from "react-native";

interface Props {
    image: string;
    title: string;
}

function ProjectCard({image, title}: Props) {
    return (
        <View style={styles.container}>
            <Image style={styles.projectImage} source={{
                uri: image
            }} />
            <Text style={styles.projectName}>{title}</Text>

        </View>
    );
}

export default ProjectCard;

const styles = StyleSheet.create({
    container: {
        padding: 20
    },
    projectImage: {
        borderRadius: 10,
        height: 150,
        aspectRatio: 16 / 9,
    },
    projectName: {
        fontWeight: 'bold',
        fontSize: 16,
        color: 'dimgray',
        marginTop: 10,
        alignSelf: 'center'
    }
})