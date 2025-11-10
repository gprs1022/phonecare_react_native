import { Text, View, StyleSheet, Image} from "react-native";
import Logo from "../assets/logo.png";



//@ts-ignore
export default function CoustomAppBar({ title }) {
  return (
    <View style={styles.appBar}>
      <Image source={Logo} style = {styles.logo}/>
      <Text style={styles.appBarTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  appBar: {
    flexDirection: "row",
    height: 60,
    backgroundColor: "white",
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
  }
});
