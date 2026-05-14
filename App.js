import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
 
const MENU_ITEMS = [
  { id: 1, name: 'Sancocho', price: 3.0 },
  { id: 2, name: 'Arroz con Pollo y ensalada', price: 4.0 },
  { id: 3, name: 'Chuleta, arroz y poroto', price: 3.5 },
  { id: 4, name: 'Bebida', price: 1.5 },
];
 
const CheckboxItem = ({ item, checked, onToggle }) => {
  return (
    <TouchableOpacity
      style={styles.itemRow}
      onPress={() => onToggle(item.id)}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <View style={styles.itemTextContainer}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>B/. {item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
};
 
export default function AlmuerzosTuti() {
  const [selected, setSelected] = useState({default: false});
  const [total, setTotal] = useState(0);
  const [calculated, setCalculated] = useState(true);
  const [tipoPrecio, setTipoPrecio] = useState('regular');
 
  const handleToggle = (id) => {
    setSelected((prev) => {
      const updated = { ...prev };
      if (updated[id]) {
        delete updated[id];
      } else {
        updated[id] = true;
      }
      return updated;
    });
    setCalculated(false);
  };
 
  const handleCalculate = () => {
    const sum = MENU_ITEMS.filter((item) => selected[item.id]).reduce(
      (acc, item) => acc + item.price,
      0
    );
    const descuento = tipoPrecio === 'jubilado' ? sum * 0.15 : 0;
    setTotal(Math.round((sum - descuento) * 100) / 100);
    setCalculated(true);
  };
 
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor="#b39ddb" barStyle="dark-content" />
 
      {/* Card centrado */}
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.headerTitle}>Almuerzos Tuti</Text>
          {MENU_ITEMS.map((item) => (
            <CheckboxItem
              key={item.id}
              item={item}
              checked={!!selected[item.id]}
              onToggle={handleToggle}
            />
          ))}
 
          {/* Button */}
          <TouchableOpacity
            style={styles.calcButton}
            onPress={handleCalculate}
            activeOpacity={0.8}
          >
            <Text style={styles.calcButtonText}>CALCULAR PAGO</Text>
          </TouchableOpacity>

          <Text style={{textAlign: 'center', color: '#666666', marginBottom: 12}}>
            Selecciona una opción: 
          </Text>

          {/* Radiobuttons de precio */}
          <TouchableOpacity
            style={styles.radioRow}
            onPress={() => { setTipoPrecio('regular'); setCalculated(false); }}
            activeOpacity={0.7}
          >
            <View style={[styles.radio, tipoPrecio === 'regular' && styles.radioSelected]}>
              {tipoPrecio === 'regular' && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.radioLabel}>Precio regular</Text>
          </TouchableOpacity>
 
          <TouchableOpacity
            style={styles.radioRow}
            onPress={() => { setTipoPrecio('jubilado'); setCalculated(false); }}
            activeOpacity={0.7}
          >
            <View style={[styles.radio, tipoPrecio === 'jubilado' && styles.radioSelected]}>
              {tipoPrecio === 'jubilado' && <View style={styles.radioDot} />}
            </View>
            <Text style={styles.radioLabel}>Precio jubilado (15% descuento)</Text>
          </TouchableOpacity>
 
          {/* Total */}
          <Text style={styles.totalText}>
            Total: {calculated ? total.toFixed(2) : '--'}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
 
const PURPLE = '#9c7fd4';
const PURPLE_LIGHT = '#c4aaeb';
const PURPLE_DARK = '#664e8b';
const WHITE = '#ffffff';
const TEXT_DARK = '#2d2d2d';
 
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: PURPLE_LIGHT,
  },
 
  container: {
    flex: 1,
    justifyContent: 'center'
  },
 
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#136b6e',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: 16,
  },
 
  card: {
    backgroundColor: WHITE,
    padding: 20,
    elevation: 6,
  },
 
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
 
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#aaaaaa',
    borderRadius: 4,
    backgroundColor: WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
 
  checkboxChecked: {
    backgroundColor: PURPLE,
    borderColor: PURPLE,
  },
 
  checkmark: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 16,
  },
 
  itemTextContainer: {
    flex: 1,
    marginLeft: 12,
  },
 
  itemName: {
    fontSize: 15,
    color: TEXT_DARK,
    fontWeight: '400',
    lineHeight: 20,
  },
 
  itemPrice: {
    fontSize: 13,
    color: '#666666',
    marginTop: 2,
  },
 
  calcButton: {
    backgroundColor: PURPLE,
    borderRadius: 30,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
    shadowColor: PURPLE_DARK,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
 
  calcButtonText: {
    color: WHITE,
    fontWeight: '700',
    fontSize: 15,
    letterSpacing: 1.2,
  },
 
  totalText: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: TEXT_DARK,
  },
 
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
 
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#aaaaaa',
    alignItems: 'center',
    justifyContent: 'center',
  },
 
  radioSelected: {
    borderColor: PURPLE,
  },
 
  radioDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: PURPLE,
  },
 
  radioLabel: {
    fontSize: 15,
    color: TEXT_DARK,
    marginLeft: 12,
  },
});