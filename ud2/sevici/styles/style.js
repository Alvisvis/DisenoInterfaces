import { StyleSheet } from 'react-native';

export default StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 25
    },

    logo: {
        fontSize: 75,
        marginBottom: 5
    },

    tituloLogo: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#D50024',
        marginBottom: 60
    },

    input: {
        width: '100%',
        height: 50,
        borderBottomWidth: 1,
        borderBottomColor: '#BBBBBB',
        marginBottom: 25,
        paddingHorizontal: 10,
        fontSize: 15
    },

    boton: {
        width: '100%',
        backgroundColor: '#D50024',
        padding: 15,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 15
    },

    textoBoton: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 15
    },

    enlace: {
        color: '#333333',
        textDecorationLine: 'underline',
        marginTop: 20,
        marginBottom: 20,
        fontSize: 13
    },

    botonSecundario: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#333333',
        padding: 14,
        borderRadius: 30,
        alignItems: 'center'
    },

    textoBotonSecundario: {
        color: '#333333',
        fontWeight: 'bold',
        fontSize: 14
    }

});
