import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  linearGradient: {
    width:"100%",
    height:100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title:{
    flex:1,
    flexDirection:'column',
    width:"60%",
    justifyContent:'center',
    alignItems:'center'
  },
  titleText:{
    flex:0.6,
    height:50,
    fontSize:16,
    color:'white',
    fontWeight:"bold",
    justifyContent:"center",
    alignItems:"center",
  },
  subTitleText:{
    flex:0.4,
    height:50,
    fontSize:14,
    color:'white',
    fontWeight:"bold",
    justifyContent:"center",
    alignItems:"center",
  },
});
