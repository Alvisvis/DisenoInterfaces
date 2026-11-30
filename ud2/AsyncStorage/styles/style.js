import { StyleSheet } from 'react-native';


const styles = StyleSheet.create({


  // ESTILOS LOGIN

  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },


  loginTitulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30
  },
 loginInput: {
    width: '100%',
    height: 45,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20
  },
loginBoton: {
  backgroundColor: '#007BFF',
  paddingVertical: 12,
  paddingHorizontal: 40,
  borderRadius: 8,
  alignItems: 'center'
},


loginTextoBoton: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold'
},
// ESTILOS HOME


  homeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },


  homeTitulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20
  },


  homeBienvenida: {
    fontSize: 22,
    color: 'blue'
  }


});

export default styles;


