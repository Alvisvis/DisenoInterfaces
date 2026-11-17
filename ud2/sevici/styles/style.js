
import { StyleSheet } from 'react-native';

const COLORS = {
  primary: '#E30620',
  secondary: '#B30D3B',
  white: '#FFFFFF',
  black: '#000000',
  gray: '#888888',
  lightGray: '#F3F3F3',
  border: '#DDDDDD',
  error: '#E30620',
};

const styles = StyleSheet.create({

  // ESTILOS GENERALES
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 25,
    paddingTop: 30,
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  // LOGOTIPO
  logo: {
    width: 180,
    height: 150,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 35,
  },

  // TITULOS
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 25,
  },

  subtitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 25,
  },

  // CAMPOS DE TEXTO
  input: {
    width: '100%',
    height: 48,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.primary,
    marginBottom: 20,
    paddingHorizontal: 5,
    fontSize: 14,
    color: COLORS.black,
  },

  // BOTON PRINCIPAL
  primaryButton: {
    width: '100%',
    height: 48,
    backgroundColor: COLORS.primary,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },

  // BOTON SECUNDARIO
  secondaryButton: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.black,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  secondaryButtonText: {
    color: COLORS.black,
    fontWeight: 'bold',
    fontSize: 14,
  },

  // TEXTO SECUNDARIO
  helpText: {
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 15,
    lineHeight: 18,
  },

  link: {
    color: COLORS.black,
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginVertical: 15,
    fontSize: 12,
  },

  // MENSAJES DE ERROR
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 10,
  },

  // REGISTRO
  bannerImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
    marginBottom: 25,
  },

  // PERFIL
  profileImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 15,
  },

  profileName: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },

  // TARJETAS DEL PERFIL
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    height: 115,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
  },

  cardText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 10,
  },

  // MENU INFERIOR
  bottomMenu: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 65,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  menuText: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
  },

  activeMenuText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

});

export { COLORS };
export default styles;
