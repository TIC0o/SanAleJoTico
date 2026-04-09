import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../core/theme';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  icon: keyof typeof Ionicons.prototype.props.name;
  message: string;
  submessage: string;
}

export const EmptyState: React.FC<Props> = ({ icon, message, submessage }) => {
  return (
    <View style={styles.container}>
      <Ionicons name={icon as any} size={80} color={theme.colors.surfaceLight} />
      <Text style={styles.message}>{message}</Text>
      <Text style={styles.submessage}>{submessage}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
  message: { color: theme.colors.text, fontSize: 18, fontWeight: 'bold', marginTop: 20, textAlign: 'center' },
  submessage: { color: theme.colors.textMuted, fontSize: 14, marginTop: 10, textAlign: 'center' },
});
