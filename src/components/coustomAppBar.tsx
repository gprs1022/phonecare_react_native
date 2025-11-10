import { Text, View, StyleSheet, Image, TouchableOpacity} from "react-native";
import Logo from "../assets/logo.png";
import Entypo from "react-native-vector-icons/Entypo";


//@ts-ignore
export default function CoustomAppBar({ title }) {
  return (
    <View style={styles.appBar}>

      {/* Row 1 for logo and title */}
      <View style={styles.logoRow}>
         <Image source={Logo} style = {styles.logo}/>
         <Text style={styles.appBarTitle}>{title}</Text>
      </View>

      {/* Row 2 for icons*/}
      <View style = {styles.iconContainer}>
       <TouchableOpacity style={styles.iconButton}>
          <Entypo name="magnifying-glass" size={20} color="white" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          <Entypo name="shopping-cart" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
 appBar: {
    flexDirection: "row",
    backgroundColor: "white",
    paddingVertical:8,
    alignItems: "center",
    elevation: 4,
    
  },
  appBarTitle: {
    color: "black",
    marginLeft: 10,
    fontSize: 18,
    fontWeight: "bold",
  },
  logo: {
    marginLeft: 10, 
    width: 40,
    height: 40,
  },
   iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: "auto",
    marginRight: 10,
  },
  iconButton: {
    backgroundColor: "#04CEF7",
    borderRadius: 10,
    padding: 6,
    marginLeft: 8,
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconRow: {
    flexDirection: "row",
    marginTop: 6,
  }

});
