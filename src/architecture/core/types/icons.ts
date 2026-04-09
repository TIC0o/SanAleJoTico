export const OBJECT_ICONS: Record<string, string> = {
  'cube': 'cube-outline',
  'shirt': 'shirt-outline',
  'hammer': 'hammer-outline',
  'battery': 'battery-charging-outline',
  'book': 'book-outline',
  'camera': 'camera-outline',
  'gamepad': 'game-controller-outline',
  'gift': 'gift-outline',
  'medical': 'medical-outline',
  'laptop': 'laptop-outline',
  'wallet': 'wallet-outline',
  'watch': 'watch-outline',
  'tool': 'construct-outline',
  'cable': 'infinite-outline',
  'box': 'archive-outline'
};

export type ObjectIconName = keyof typeof OBJECT_ICONS;
export const ICON_NAMES = Object.keys(OBJECT_ICONS);
