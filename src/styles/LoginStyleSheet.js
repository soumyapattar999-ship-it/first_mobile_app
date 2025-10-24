import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  layoutImgSubHeader:{
    width:"40%",
    height:"10%",
    justifyContent:"center",
    alignItems:"center"
  },
  loginIconStyle:{
    width: "35%",
    height:"90%"
  },
  captchaImageStyles:{
    width: '70%',
    height: 30,
  },
  captchaBgStyles:{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  captchaRefreshImgStyle:{
    width: 30,
    height: 30
  },
  captchaText: {
    position: 'absolute',
    bottom:0,
    right:0,
    left:50,
    alignItems:'center',
    alignSelf: 'stretch',
    fontSize:20,
    fontStyle:'italic',
    textDecorationLine:'line-through',
    textShadowRadius:10,
  },
  newUserViewStyle: {
    alignSelf:'center',
    justifyContent:'center',
    flex:0.70,
    flexDirection:'row',
    width:"80%"
  },
  newUserTextStyle: {
    flex:0.5,
    color: "blue",
    textAlign:"right",
    marginRight:10
  },
  captchaInputView:{
    width:"70%",
    borderColor: "#000",
    borderWidth: 1,
    borderRadius:20,
    height:40,
    marginBottom:10,
    justifyContent:"center",
    padding:5
  },
  forgot:{

    alignSelf:'flex-end',
    color:"black",
    fontSize:12
  },
});

export {styles}
