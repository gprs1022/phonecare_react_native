import {Text,View, StyleSheet,ScrollView } from 'react-native'
import CarouselSlider from '../components/CarouselSlider';
export function HomeScreen(){
    return(
   <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <CarouselSlider />
      <Text style={styles.text}>Welcome to Home Screen</Text>
    </ScrollView>
);
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    alignItems: "center",
    paddingVertical: 20,
  },
  text: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
    color: "black",
  },
  
});