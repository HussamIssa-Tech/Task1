import { Text, SafeAreaView, StyleSheet ,View,Image} from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Image source={require("./assets/hhussam.png")} 
        style={styles.avatar}
        />
      </View>
      <View>
      <Text style={{fontSize:25 , fontWeight:"bold"}}>Hussam Issa</Text>
      </View>
      <View>
        <Text style={{color:"gray"}}>22210421@paluniv.edu.ps</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55, 
    marginBottom: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 6,
  },
  email: {
    fontSize: 14,
    color: "#eee",
  },
});