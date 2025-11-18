/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View
        style={{
          backgroundColor: 'white',
          borderColor: 'green',
          borderWidth: 2,
        }}
      >
        <Text style={{ color: 'red' }}>Hello World!</Text>
        <Text style={{ color: '#000' }}>Hello World!</Text>
        <Text style={{ color: 'white' }}>Hello World!</Text>
        <Text style={{ color: 'green' }}>Hello World!</Text>
      </View>
      <View
        style={{
          backgroundColor: '#000',
          borderColor: 'yellow',
          borderWidth: 2,
        }}
      >
        <Text style={{ color: 'red' }}>Hello World!</Text>
        <Text style={{ color: '#000' }}>Hello World!</Text>
        <Text style={{ color: 'white' }}>Hello World!</Text>
        <Text style={{ color: 'green' }}>Hello World!</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
