import { NavigationContainer } from "@react-navigation/native";
import AppRoutes from "./src/navigation/AppRoutes";
import { useEffect } from "react";
import BootSplash from "react-native-bootsplash"


export default function App (){
  useEffect(() => {
    const init = async () => {
      //@ts-ignore
       await new Promise(resolve => setTimeout(resolve, 2000)); 
    };

    init().catch(console.error).finally(async() =>{
      await BootSplash.hide({fade:true});
      console.log("BootSplash has been hiddin successful")
    });
  },[]);

  return(
     <NavigationContainer>
       <AppRoutes/>
     </NavigationContainer>
   );
  }
