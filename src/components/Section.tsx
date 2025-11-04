import React, {ReactNode} from "react";
import {View, Text, StyleSheet} from 'react-native'

interface SectionProps{
    title : string; 
    children: ReactNode

}

export const Section = ({ title, children }: SectionProps) => (
  <View style={styles.container}>
    <Text style={styles.title}>{title}</Text>
    <View style={styles.content}>{children}</View>
  </View>
);

const styles = StyleSheet.create({

    container: {
        marginBottom: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 8,
        color: '#333',
  },
  content: {
    paddingLeft: 8,
  },
});
