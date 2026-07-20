import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    wrapper: {
        display: 'flex',
        flexDirection: 'row',
        gap: 13,
        alignItems: 'center',
    },
    inputWrapper: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 1,
        borderWidth: 1,
        borderColor: '#d9d9d9',
        borderRadius: 5
    },

    input: {
        width: '75%',
        flexGrow: 1,
        borderRadius: 5,
    }

});


export default styles