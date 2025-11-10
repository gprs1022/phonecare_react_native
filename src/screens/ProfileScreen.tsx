import {Text,View, StyleSheet} from 'react-native'
export function ProfileScreen() {
    return(
    <View style={styles.screen}>
        <Text>Welcome to RefurbishedScreen</Text>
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