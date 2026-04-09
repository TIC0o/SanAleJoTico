import React from 'react';
import { StyleSheet } from 'react-native';
import { theme } from '../../core/theme';

export const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
    paddingHorizontal: 2,
  },
  card: {
    backgroundColor: '#1E1E1E',
    padding: theme.spacing.lg,
    borderTopLeftRadius: 40,
    borderBottomRightRadius: 40,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 10,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: -5, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 8,
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrapper: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: theme.colors.primary,
  },
  infoSection: {
    flex: 1,
  },
  nombre: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 4,
  },
  ubicacionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ubicacion: {
    color: theme.colors.textMuted,
    fontSize: 14,
    marginLeft: 4,
  },
  actionContainer: {
    flexDirection: 'row',
    marginTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
    justifyContent: 'flex-end',
    gap: theme.spacing.md,
  },
  btnAction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: theme.colors.surfaceLight,
  },
  btnText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 6,
  },
  descripcion: {
    color: theme.colors.textMuted,
    fontSize: 14,
    marginTop: theme.spacing.sm,
    lineHeight: 20,
    fontStyle: 'italic',
  }
});
