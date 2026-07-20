import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    button: {
        borderRadius: 5,
        borderWidth: 1,
    },

    default: {
        borderColor: '#d9d9d9',
        padding: 13,
    },

    delete: {
        backgroundColor: 'red',
        paddingBlock: 5,
        paddingInline: 7
    },

    add: {
        backgroundColor: 'lightgreen',
        padding: 7
    }

});


export default styles