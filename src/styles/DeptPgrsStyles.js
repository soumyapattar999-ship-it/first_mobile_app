import { StyleSheet, Dimensions } from 'react-native';

const height = Dimensions.get("window").height;
const width = Dimensions.get("window").width;

const appStyles = StyleSheet.create({
  container: {
    height:height,
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  containerSV: {
    width:"100%",
    flexDirection: 'column',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom:250
  },
  inputView:{
    width:"90%",
    backgroundColor: '#fff',
    borderColor: "#000080",
    borderWidth: 1,
    borderRadius:10,
    height:40,
    marginBottom:10,
    justifyContent:"center",
    padding:10
  },
  ButtonStyle:{
    width:"30%",
    backgroundColor:"#5851DB",
    borderRadius:25,
    height:35,
    alignItems:"center",
    justifyContent:"center",
    marginTop:10,
    marginBottom:20
  },
  viewButtonStyle:{
    width:"30%",
    backgroundColor:"#000080",
    borderRadius:20,
    height:30,
    borderColor: "#d39e00",
    borderWidth: 2,
    alignItems:"center",
    justifyContent:"center",
    alignSelf:'flex-end'
  },
  footerView: {
    height:55,
    width:"100%",
    alignSelf: 'stretch',
    alignItems: 'center',
    position: 'absolute',
    bottom:0,

  },
  footerText: {
    color: '#FFF',
    fontSize: 8,

  },
  activityIndicatorStyle:{
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 1.0,
  },
  layoutSubHeader:{
    width:"100%",
    flexDirection: 'row',
    backgroundColor:"#000080",
    justifyContent:"center",
    alignItems: 'center',
    alignSelf:'center',
    padding:10
  },
  tabIconStyle:{
    width: 25,
    height: 25
  },
  ImageBackgroundStyle:{
   width:Dimensions.get('window').width,
   height:Dimensions.get('window').height,
   alignItems: 'center',
   justifyContent: 'flex-start',
 },

  grievanceStatus:{
  marginTop:0,
  backgroundColor:'#d4e157',
  borderTopRightRadius:15,
  borderTopLeftRadius:15},
  subTextStyle:{
    flex:1,
    color:"#fff",
    fontWeight:"bold",
    justifyContent:'center',
    alignItems: 'center',
    alignSelf:'center'
  },
  changeLoginButtonStyle:{
    flex:1,
    color:"#000080",
    backgroundColor:"#f79463",
    fontWeight:"bold",
    fontSize:12,
    justifyContent:'center',
    alignItems: 'center',
    alignSelf:'center',
    shadowColor: "#fff",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 1,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius:2,
    width:68,
    textAlign:'center'
  },

  cancelImgStyle:{
    width: 20,
    height: 20,
    alignSelf:'flex-end'
  },
  actionButtonStyle:{
    width:'80%',
    alignSelf:'center',
    marginTop:0,
    backgroundColor:'#d4e157',
    borderRadius:15,
  },
  subTextStyle:{
    flex:1,
    color:"#fff",
    fontWeight:"bold",
    justifyContent:'center',
    alignItems: 'center',
    alignSelf:'center'
  },
  flatlistStyle:{
    justifyContent: 'center',
   width:width
 },
 grievanceStatusText:{
   color:'#000080',
 fontSize:16,
 paddingLeft:10,
 marginTop: 10,
 fontWeight:"bold",
},
grievanceItemStatusText:{
  color:'#fff',
fontSize:16,
paddingLeft:10,
marginTop: 10,
fontWeight:"bold",
},
  inputText:{
    height:40,
    width:"90%",
    color:"#000"
  },
  modalInputView:{
    width:"100%",
    borderColor: "#d39e00",
    borderWidth: 1,
    borderRadius:5,
    marginBottom:20,
    justifyContent:"center",
  },
  modalView: {
    width:"100%",
    height:'75%',
    bottom:0,
    alignSelf:'flex-end',
    backgroundColor: "white",
    borderTopRightRadius: 30,
    borderTopLeftRadius:30,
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

    modalViewModal: {
    width:"90%",
    height:"95%",
    backgroundColor: "white",
    borderRadius: 20,
    borderColor: "#d39e00",
    borderWidth: 1,
    borderRadius:20,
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
    checkBoxStyle:{
      flexDirection: 'row',
    },

  ArrangeRow:{
    flexDirection: 'row',
  },
  item: {
    flex: 1,
    width:"90%",

      marginVertical: 5,
    marginHorizontal: 10,
    borderColor: "#d39e00",
    borderWidth: 2,
    borderRadius:15,
  },

  modalItem: {
height:"95%",
  width:"100%",
  borderColor: "#d39e00",
  borderWidth: 1,
  borderRadius:15,
},
  title: {
    paddingLeft:10,
fontWeight:'normal',
    fontSize: 14,
    justifyContent:"center",
    alignItems:"center",
  },
  modalText: {
    paddingLeft:10,
    marginTop: 10,
    fontWeight:"bold",
  },
  textStyle: {
    marginBottom: 5,
    width:"80%",
    fontWeight:"bold",
  },
  buttonText:{
    color: "#ffffff",
    fontSize:14,
    fontWeight:"bold",
  },

  MainContainer:
     {
         flex: 1,
         justifyContent: 'center',
         alignItems: 'center',
         paddingTop: ( Platform.OS === 'ios' ) ? 20 : 0
     },

     SplashScreen_RootView:
     {
         justifyContent: 'center',
         flex:1,
         margin: 10,
         position: 'absolute',
         width: '100%',
         height: '100%',
       },

     SplashScreen_ChildView:
     {
         justifyContent: 'center',
         alignItems: 'center',
         backgroundColor: '#00BCD4',
         flex:1,
     },


});
export {appStyles}
