import { DefaultTheme } from "@react-navigation/native";
import {Text,View,Image,TextInput,StyleSheet,TouchableOpacity} from "react-native";
import Logo from "../assets/logo.png";
import { useNavigation } from "@react-navigation/native";


export default function LoginScreen(){
    const navigation = useNavigation();

    return(
        <View style = {styles.container}>
            <Image source={Logo} style={{width:100,height:100}}/> 
            <Text style={styles.text}>Welcome to Phonecare</Text>
            <TextInput placeholder="Username" style={styles.textInput}/> 
            <TextInput placeholder="Password" secureTextEntry={true} style={styles.textInput}/>
            <TouchableOpacity style = {styles.buttonStyle} onPress={()=> navigation.navigate("BottomTabs" as never)}>
                <View style={styles.buttonContainer}>
                    <Text style = {styles.text}>Login</Text>
                </View>
            </TouchableOpacity> 
        </View>
    );
}

const styles = StyleSheet.create({
   container: {
     flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    gap:10,
   },
   textInput: {
    height:40,
    width:300,
    borderColor:"gray",
    borderWidth:1,
    marginBottom:10,
    borderRadius:10,
   },
   buttonContainer:{
     justifyContent:'center'
   },

   text: {
    marginTop:10,
     alignSelf:'center',
     fontSize:15,
   },
   buttonStyle: {
     height: 40,
     width:300,
     backgroundColor:"#04CEF7",
     borderRadius:10,
     alignSelf:'center'
   }

});

