import React from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useColors } from '../context/ThemeContext';

/**
 * Centralized icon mapper. The Figma spec names icons by their Iconify id
 * (e.g. `material-symbols:home-rounded`). We map those ids to the closest
 * @expo/vector-icons glyph so screens can reference spec ids directly.
 */

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];
type MdiName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];

const IONICON: Record<string, IoniconName> = {
  'material-symbols:home-rounded': 'home',
  'material-symbols:home-outline-rounded': 'home-outline',
  'material-symbols:search-rounded': 'search',
  'material-symbols:shopping-cart-rounded': 'cart',
  'material-symbols:shopping-cart-outline-rounded': 'cart-outline',
  'material-symbols:person-rounded': 'person',
  'material-symbols:person-outline-rounded': 'person-outline',
  'material-symbols:notifications-rounded': 'notifications',
  'material-symbols:notifications-outline-rounded': 'notifications-outline',
  'material-symbols:location-on-rounded': 'location',
  'material-symbols:location-on-outline-rounded': 'location-outline',
  'material-symbols:star-rounded': 'star',
  'material-symbols:star-outline-rounded': 'star-outline',
  'material-symbols:schedule-rounded': 'time-outline',
  'material-symbols:add-rounded': 'add',
  'material-symbols:remove-rounded': 'remove',
  'material-symbols:chevron-left-rounded': 'chevron-back',
  'material-symbols:chevron-right-rounded': 'chevron-forward',
  'material-symbols:keyboard-arrow-down-rounded': 'chevron-down',
  'material-symbols:close-rounded': 'close',
  'material-symbols:check-rounded': 'checkmark',
  'material-symbols:check-circle-rounded': 'checkmark-circle',
  'material-symbols:warning-rounded': 'warning',
  'material-symbols:local-shipping-rounded': 'car',
  'material-symbols:tune-rounded': 'options-outline',
  'material-symbols:favorite-rounded': 'heart',
  'material-symbols:favorite-outline-rounded': 'heart-outline',
  'material-symbols:lock-rounded': 'lock-closed-outline',
  'material-symbols:mail-rounded': 'mail-outline',
  'material-symbols:call-rounded': 'call-outline',
  'material-symbols:logout-rounded': 'log-out-outline',
  'material-symbols:help-rounded': 'help-circle-outline',
  'material-symbols:shield-rounded': 'shield-checkmark-outline',
  'material-symbols:description-rounded': 'document-text-outline',
  'material-symbols:share-rounded': 'share-social-outline',
  'material-symbols:edit-rounded': 'create-outline',
  'material-symbols:language-rounded': 'globe-outline',
  'material-symbols:dark-mode-rounded': 'moon-outline',
  'material-symbols:dark-mode-filled': 'moon',
  'material-symbols:light-mode-rounded': 'sunny-outline',
  'material-symbols:light-mode-filled': 'sunny',
  'material-symbols:credit-card-rounded': 'card-outline',
  'material-symbols:gift-rounded': 'gift-outline',
  'material-symbols:copy-rounded': 'copy-outline',
};

const MDI: Record<string, MdiName> = {
  'mdi:pizza': 'pizza',
  'mdi:hamburger': 'hamburger',
  'mdi:food': 'food',
  'mdi:french-fries': 'french-fries',
  'mdi:food-drumstick': 'food-drumstick',
  'mdi:silverware-fork-knife': 'silverware-fork-knife',
  'mdi:bike-fast': 'bike-fast',
  'mdi:moped': 'moped',
  'mdi:receipt-text': 'receipt-text',
  'mdi:receipt-text-outline': 'receipt-text-outline',
  'mdi:cash': 'cash',
  'mdi:cellphone': 'cellphone',
};

export interface IconProps {
  name: string; // Iconify id
  size?: number;
  color?: string;
}

export function Icon({ name, size = 24, color }: IconProps) {
  const c = useColors();
  const tint = color ?? c.textDark;
  if (name in IONICON) return <Ionicons name={IONICON[name]} size={size} color={tint} />;
  if (name in MDI) return <MaterialCommunityIcons name={MDI[name]} size={size} color={tint} />;
  return <Ionicons name="help-circle-outline" size={size} color={tint} />;
}

export default Icon;
