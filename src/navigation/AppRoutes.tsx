
import {createNativeStackNavigator} from "@react-navigation/native-stack";
import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import BottomNavBar from "../components/BottomNavBar";

const Stack = createNativeStackNavigator();



export default function AppRoutes(){
    return (
       <Stack.Navigator>
      {/* <Stack.Screen 
        name="Splash" 
        component={SplashScreen}
        options={{ headerShown: false }}
      /> */}
      <Stack.Screen name="Login" component={LoginScreen} options={{headerShown:false}}/>
      {/* <Stack.Screen name="MainScreen" component={MainScreen} options={{headerShown:false}}/> */}
      <Stack.Screen name="BottomTabs" component={BottomNavBar} options={{headerShown:false}}/>
    </Stack.Navigator>
    );
}
