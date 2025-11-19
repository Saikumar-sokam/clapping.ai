// components/NoData.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
type NoDataProps = {
  message?: string;
};
const NoData = ({ message = 'No data available.' }: NoDataProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  text: {
    color: '#999',
    fontSize: 16,
    fontStyle: 'italic',
  },
});

export default NoData;
