import { StyleSheet } from 'react-native';
import { Dimensions} from 'react-native';


const styles = StyleSheet.create({
  loginBackground:{
    width:'90%',
    alignSelf:'center',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:20,
    borderWidth: 2,
    padding:5,
    backgroundColor: '#fefff5',
    borderColor:'#33447d'
  },
  resentOtp:{
    color:"black",
    fontSize:12
  },
  newUserViewStyle: {
    alignSelf:'center',
    justifyContent:'center',
    flexDirection:'row',
    width:"80%"
  },
  newUserTextStyle: {
    color:'blue',
    textDecorationLine: 'underline',
    textAlign:"right",
    marginRight:10
  },
  modalView: {
    width:"100%",
    height:'25%',
    bottom:0,
    alignSelf:'flex-end',
    backgroundColor: "white",
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  centeredView: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
    },

});

export {styles}
