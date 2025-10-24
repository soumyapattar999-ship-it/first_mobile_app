import { StyleSheet } from 'react-native';
import { Dimensions} from 'react-native';


const styles = StyleSheet.create({
  loginBackground:{
    width:'90%',
    alignSelf:'center',
    alignItems:'center',
    justifyContent:'center',
    borderRadius:20,
    borderWidth: 1,
    padding:5,
    backgroundColor: '#fefff5',
  },
  resentOtp:{
    color:"black",
    fontSize:12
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
