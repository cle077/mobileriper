import React, { useContext } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartContext } from '../context/CartContext';

const { width } = Dimensions.get('window');

const products = [
  { id: 1, image: require('../assets/images/prod1.webp') },
  { id: 2, image: require('../assets/images/prod2.jpg') },
  { id: 3, image: require('../assets/images/prod3.jpg') },
];

const HomeScreen = ({ navigation }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Bem-vindo à PainV</Text>

      <Image
        source={require('../assets/images/banner.png')}
        style={styles.banner}
      />

      <View style={styles.grid}>
        {products.map((item) => (
          <View key={item.id} style={styles.card}>

            {/* 👉 abre produto (loja real) */}
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() => navigation.navigate('Product', { product: item })}
            >
              <Image source={item.image} style={styles.cardImage} />
            </TouchableOpacity>

            {/* 👉 carrinho */}
            <TouchableOpacity
              style={styles.icon}
              onPress={() => addToCart(item)}
            >
              <Ionicons name="cart-outline" size={20} color="#000" />
            </TouchableOpacity>

          </View>
        ))}
      </View>

    </ScrollView>
  );
};

export default HomeScreen;

/* estilos */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eee' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginTop: 40 },
  banner: { width: '100%', height: 200 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', padding: 10 },
  card: { width: (width / 2) - 15, height: 150, borderRadius: 10, overflow: 'hidden', marginBottom: 15, backgroundColor: '#fff' },
  cardImage: { width: '100%', height: '100%' },
  icon: { position: 'absolute', top: 8, right: 8, backgroundColor: '#fff', borderRadius: 20, padding: 5 },
});