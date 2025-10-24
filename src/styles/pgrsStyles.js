import { StyleSheet, Dimensions } from 'react-native';

const height = Dimensions.get("window").height;

const appStyles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  containerSVFU: {
    width: "100%",
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    // padding: 10,
    marginBottom: 30
  },
  containerSV: {
    width: "100%",
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 30
  },
  containerSV1: {
    width: "100%",
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    marginBottom: 30
  },
  inputView: {
    width: "90%",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 10,
    height: 40,
    marginBottom: 10,
    justifyContent: "center",
    padding: 10
  },
  inputViewAddress: {
    width: "90%",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 10,
    height: 100,
    marginBottom: 10,
    justifyContent: "center",
    padding: 10
  },
  pickerInputView: {
    width: "90%",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
    justifyContent: "center",
    
  },

  ButtonStyle: {
    width: "50%",
    // backgroundColor: "#33447d",
    backgroundColor:"#d39e00",
    borderRadius: 25,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 10
  },

  ButtonStyleFU: {
    width: "50%",
    // backgroundColor: "#33447d",
    // backgroundColor:"#d39e00",
    borderRadius: 25,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
    marginBottom: 10
  },

  feedbackButtonStyle: {
    width: "40%",
    backgroundColor: "#d39e00",
    // backgroundColor:'#33447d',
    borderRadius: 25,
    height: 35,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 20
  },
  footerView: {
    height: 45,
    width: "100%",
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: 0,
    backgroundColor: '#000',
  },
  footerText: {
    color: '#FFF',
    fontSize: 8,
    backgroundColor: '#000',
  },
  activityIndicatorStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1.0,
  },
  layoutSubHeader: {
    width: "100%",
    flexDirection: 'row',
    backgroundColor: "#000080",
    // backgroundColor:'#33447d',
    justifyContent: "center",
    alignItems: 'center',
    alignSelf: 'center',
    padding: 10
  },
  subTextStyle: {
    flex: 1,
    color: "#fff",
    fontWeight: "bold",
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },
  inputText: {
    height: 40,
    width: "90%",
    color: "#000"
  },
  cancelImgStyle: {
    width: 15,
    height: 15,
    alignSelf: 'flex-end',
  },
  modalInputView: {
    width: "100%",
    borderColor: "#d39e00",
    // borderColor:'#33447d',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 20,
    justifyContent: "center",
  },
  uploadButtonStyle: {
    color: 'black',
    backgroundColor: '#091ae9c7',
    borderRadius: 25,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 50,
    paddingRight: 50,
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOpacity: 0.8,
    elevation: 6,
    shadowRadius: 15,
    shadowOffset: { width: 1, height: 13 },
    width: "70%",
  },
  centeredView: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "flex-end",
  },

  modalViewModal: {
    width: "90%",
    height: "89%",
    backgroundColor: "white",
    borderRadius: 20,
    borderColor: "#d39e00",
    // borderColor:'#5c6fa7',
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  centeredViewModal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    width: "100%",
    height: '75%',
    bottom: 0,
    alignSelf: 'flex-end',
    backgroundColor: "white",
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },

  modalViewFeedback: {
    width: "90%",
    height: "60%",
    backgroundColor: "white",
    borderRadius: 20,
    borderColor: "#d39e00",
    // borderColor:'#5c6fa7',
    borderWidth: 1,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },

  modalViewOtp: {
    width: "80%",
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  centeredViewOtp: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalItem: {
    height: "95%",
    width: "100%",
    borderColor: "#d39e00",
    // borderColor:'#5c6fa7',
    borderWidth: 1,
    borderRadius: 15,
  },
  checkBoxStyle: {
    flexDirection: 'row',

  },

  ArrangeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '-5%',
    paddingBottom: '5%'
  },
  ArrangeRowProfile:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '5%'
  },
  ArrangeRowButtonStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '5%',
  },
  ArrangeRowinside: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '5%'
  },
  ArrangeRow1: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '75%',
    paddingBottom: '5%'
  },
  ArrangeRow2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop:'1%',
  },
  ArrangeRow3: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '60%'
  },

  item: {
    flex: 1,
    width: "90%",
    marginVertical: 5,
    marginHorizontal: 10,
    borderColor: "#d39e00",
    borderWidth: 2,
    borderRadius: 18,
  },
  grievanceStatusText: {
    color: '#000080',
    fontSize: 16,
    paddingLeft: 10,
    marginTop: 5,
    fontWeight: "bold",
    paddingBottom:8
  },
  grievanceItemStatusText: {
    color: '#fff',
    fontSize: 16,
    paddingLeft: 10,
    marginTop: 10,
    fontWeight: "bold",
  },
  grievanceStatus: {
    marginTop: 0,
    backgroundColor: '#d4e157',
    borderTopRightRadius: 15,
    borderTopLeftRadius: 15
  },
  subTextStyle: {
    flex: 1,
    color: "#fff",
    fontWeight: "bold",
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center'
  },

  viewButtonStyle: {
    width: "30%",
    backgroundColor: "#000080",
    borderRadius: 20,
    height: 30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: 'flex-end',
  },
  uploadFileButtonStyle: {
    width: "30%",
    backgroundColor: "#000080",
    borderRadius: 20,
    height: 30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: 'flex-start',
  },

  fileChooseButtonStyle: {
    width: 150,
    backgroundColor: "#000080",
    borderRadius: 20,
    height: 30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: 'center',
    // marginTop: 10, 
  },
  fileChooseButtonStyle1:{
    width: 150,
    backgroundColor: "#000080",
    borderRadius: 20,
    height: 30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: 'flex-end',
  },

  fileChooseButtonStyleGL:{
    width: 150,
    backgroundColor: "#000080",
    borderRadius: 20,
    height: 30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: 'flex-end',
    marginBottom: 10,
  },
  title: {
    flex: 0.9,
    fontSize: 14,
    justifyContent: "center",
    alignItems: "center",
    marginLeft:7,

  },
  modalText: {
    marginTop: 10,
    fontWeight: "bold",
    marginLeft:7,
    fontSize: 14,
  },
 
  textStyle: {
    marginBottom: 10,
    width: "80%",
    paddingTop: 6
  },
  textStyle1: {
    marginBottom: 10,
    width: "80%",
    paddingTop: 10,
    marginTop: '30%'
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight:'bold'
  },

});
export { appStyles }
