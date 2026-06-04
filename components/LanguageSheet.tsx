import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { radii, spacing } from '../theme';
import { useColors } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import { AppText } from './AppText';
import { Icon } from './Icon';
import { LANGUAGES, Lang } from '../lib/translations';

/** Bottom-sheet language picker (EN / FR / Kinyarwanda / Kiswahili). */
export function LanguageSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const c = useColors();
  const { t, lang, setLang } = useI18n();

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={[styles.overlay, { backgroundColor: c.overlay }]}>
        <View style={[styles.sheet, { backgroundColor: c.bg }]}>
          <View style={[styles.head, { borderBottomColor: c.border }]}>
            <AppText variant="sectionTitle">{t('language')}</AppText>
            <TouchableOpacity onPress={onClose} hitSlop={8}>
              <Icon name="material-symbols:close-rounded" size={24} color={c.textDark} />
            </TouchableOpacity>
          </View>
          <View style={styles.list}>
            {LANGUAGES.map((l) => {
              const active = lang === l.code;
              return (
                <TouchableOpacity
                  key={l.code}
                  activeOpacity={0.8}
                  onPress={() => { setLang(l.code as Lang); onClose(); }}
                  style={[styles.row, { backgroundColor: c.surface, borderColor: active ? c.red : c.border }, active && { backgroundColor: c.redSoft }]}
                >
                  <Icon name="material-symbols:language-rounded" size={22} color={active ? c.red : c.textBrown} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="cardTitle">{l.native}</AppText>
                    {l.label !== l.native ? <AppText variant="caption" color={c.textMuted}>{l.label}</AppText> : null}
                  </View>
                  {active ? <Icon name="material-symbols:check-circle-rounded" size={22} color={c.red} /> : null}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: radii.feature, borderTopRightRadius: radii.feature, paddingHorizontal: spacing.xl, paddingBottom: spacing.xxxl },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: spacing.lg, borderBottomWidth: 1 },
  list: { paddingTop: spacing.lg, gap: spacing.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, borderRadius: radii.card, borderWidth: 1 },
});

export default LanguageSheet;
