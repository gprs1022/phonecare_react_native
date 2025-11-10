import {Text,View, StyleSheet} from 'react-native'
export function AccessoriesScreen(){
    return(
    <View style={styles.screen}>
        <Text>Welcome to Home Screen</Text>
    </View>
);
}


const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  
});