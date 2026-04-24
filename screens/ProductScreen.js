import React, { useContext } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { CartContext } from '../context/CartContext';

const { width } = Dimensions.get('window');

const ProductScreen = ({ route }) => {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  const images = [product.image, product.image, product.image];

  return (
    <ScrollView style={styles.container}>

      {/* CARROSSEL */}
      <ScrollView horizontal pagingEnabled>
        {images.map((img, i) => (
          <Image key={i} source={img} style={styles.image} />
        ))}
      </ScrollView>

      {/* INFO */}
      <View style={styles.info}>
        <Text style={styles.title}>Produto {product.id}</Text>
        <Text style={styles.desc}>qualidade da imagem slk.</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.buttonText}>Adicionar ao carrinho</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
};

export default ProductScreen;

/* estilos */
const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width, height: 300 },
  info: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold' },
  desc: { marginTop: 10, color: '#666' },
  button: { marginTop: 20, backgroundColor: '#000', padding: 15, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
});