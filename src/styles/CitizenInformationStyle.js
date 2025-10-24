import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  pickerItemStyle:{
    flex:0.25,
    width:"80%",
    borderColor: "#d39e00",
    borderWidth: 1,
    borderRadius:5,
    justifyContent:"center",
  },
  openButton: {
    backgroundColor: "#F194FF",
    borderRadius: 10,
    padding: 10,
    elevation: 2
  },
  modalButtonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  resendTextStyle: {
    width:"80%",
     color:"black",
    fontSize:12,
    textAlign:"left"
  },
  resendTouchableHighlightStyle:{
    width:"60%",
  },
  otpModalText: {
    marginBottom: 15,
    fontWeight:"bold",
    textAlign: "center"
  },
  otherIdTitleText: {
    marginBottom: 5,
    fontWeight:"bold",
    textAlign: "center"
  },
  containerFL: {
    width:"80%",
  },
  radioButtonIcon: {
   flexDirection: 'row',
   padding: 5,
   marginVertical: 5,
   marginHorizontal: 10,
 },
});
export {styles}
