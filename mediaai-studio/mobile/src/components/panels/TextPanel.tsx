// TextPanel.tsx
// Panel de personnalisation typographique
// Membre 7 — Édition de Texte & Typographie

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Switch,
  Modal,
  FlatList,
} from 'react-native';
import Slider from '@react-native-community/slider';
import {
  TextStyleConfig,
  TextElementData,
  TEXT_PRESETS,
  AVAILABLE_FONTS,
  QUICK_COLORS,
  getDefaultTextStyle,
  toRNTextStyle,
} from '../../utils/textStyles';

interface TextPanelProps {
  visible: boolean;
  selectedElement: TextElementData | null;
  onAddText: (element: TextElementData) => void;
  onUpdateElement: (id: string, changes: Partial<TextElementData>) => void;
  onClose: () => void;
}

// ── Petit helper pour générer des IDs uniques ────────────────────────────────
const uid = () => `text_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

// ── Section pliable ──────────────────────────────────────────────────────────
const Section: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => {
  const [open, setOpen] = useState(true);
  return (
    <View style={sec.wrap}>
      <TouchableOpacity style={sec.header} onPress={() => setOpen(o => !o)}>
        <Text style={sec.title}>{title}</Text>
        <Text style={sec.chevron}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {open && <View style={sec.body}>{children}</View>}
    </View>
  );
};

const sec = StyleSheet.create({
  wrap: { marginBottom: 2 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1E1E2E',
  },
  title: { color: '#A0A0C0', fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  chevron: { color: '#555' },
  body: { paddingHorizontal: 14, paddingVertical: 8, backgroundColor: '#16161F' },
});

// ── Sélecteur de couleur rapide ──────────────────────────────────────────────
const ColorPicker: React.FC<{ value: string; onChange: (c: string) => void; label: string }> = ({
  value,
  onChange,
  label,
}) => (
  <View style={cp.row}>
    <Text style={cp.label}>{label}</Text>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={cp.scroll}>
      {QUICK_COLORS.map(c => (
        <TouchableOpacity
          key={c}
          style={[cp.swatch, { backgroundColor: c }, value === c && cp.selected]}
          onPress={() => onChange(c)}
        />
      ))}
    </ScrollView>
    <View style={[cp.preview, { backgroundColor: value }]} />
  </View>
);

const cp = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  label: { color: '#888', fontSize: 12, width: 56 },
  scroll: { flex: 1 },
  swatch: {
    width: 26,
    height: 26,
    borderRadius: 13,
    marginRight: 6,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selected: { borderColor: '#00BFFF', borderWidth: 2.5 },
  preview: { width: 26, height: 26, borderRadius: 4, marginLeft: 6, borderWidth: 1, borderColor: '#333' },
});

// ── Sélecteur d'alignement ───────────────────────────────────────────────────
const AlignPicker: React.FC<{ value: string; onChange: (a: any) => void }> = ({ value, onChange }) => (
  <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
    {(['left', 'center', 'right'] as const).map(a => (
      <TouchableOpacity
        key={a}
        style={[algn.btn, value === a && algn.active]}
        onPress={() => onChange(a)}
      >
        <Text style={[algn.icon, value === a && algn.activeIcon]}>
          {a === 'left' ? '⬅' : a === 'center' ? '↔' : '➡'}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

const algn = StyleSheet.create({
  btn: { flex: 1, height: 36, alignItems: 'center', justifyContent: 'center', backgroundColor: '#252535', borderRadius: 8 },
  active: { backgroundColor: '#00BFFF22', borderWidth: 1.5, borderColor: '#00BFFF' },
  icon: { fontSize: 16, color: '#666' },
  activeIcon: { color: '#00BFFF' },
});

// ── Composant principal ──────────────────────────────────────────────────────
const TextPanel: React.FC<TextPanelProps> = ({
  visible,
  selectedElement,
  onAddText,
  onUpdateElement,
  onClose,
}) => {
  const [text, setText] = useState('Votre texte ici');
  const [style, setStyle] = useState<TextStyleConfig>(getDefaultTextStyle());
  const [fontPickerOpen, setFontPickerOpen] = useState(false);

  // Synchro avec l'élément sélectionné
  React.useEffect(() => {
    if (selectedElement) {
      setText(selectedElement.text);
      setStyle(selectedElement.style);
    } else {
      setText('Votre texte ici');
      setStyle(getDefaultTextStyle());
    }
  }, [selectedElement]);

  const updateStyle = useCallback(
    (patch: Partial<TextStyleConfig>) => {
      const next = { ...style, ...patch };
      setStyle(next);
      if (selectedElement) {
        onUpdateElement(selectedElement.id, { style: next });
      }
    },
    [style, selectedElement, onUpdateElement],
  );

  const handleAddOrUpdate = useCallback(() => {
    if (selectedElement) {
      onUpdateElement(selectedElement.id, { text, style });
    } else {
      const newEl: TextElementData = {
        id: uid(),
        text,
        style,
        x: 40,
        y: 60,
        width: 260,
        rotation: 0,
        zIndex: Date.now(),
      };
      onAddText(newEl);
    }
    onClose();
  }, [selectedElement, text, style, onAddText, onUpdateElement, onClose]);

  const applyPreset = useCallback(
    (preset: TextStyleConfig) => {
      const next = { ...preset, id: style.id, name: style.name };
      setStyle(next);
      if (selectedElement) {
        onUpdateElement(selectedElement.id, { style: next });
      }
    },
    [style, selectedElement, onUpdateElement],
  );

  const previewStyle = toRNTextStyle(style);

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          {/* ── En-tête ── */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.cancel}>Annuler</Text>
            </TouchableOpacity>
            <Text style={styles.title}>
              {selectedElement ? 'Modifier le texte' : 'Ajouter un texte'}
            </Text>
            <TouchableOpacity onPress={handleAddOrUpdate}>
              <Text style={styles.done}>
                {selectedElement ? 'Mettre à jour' : 'Ajouter'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* ── Prévisualisation ── */}
            <View style={styles.preview}>
              <Text style={previewStyle} numberOfLines={3}>
                {style.uppercase ? text.toUpperCase() : text}
              </Text>
            </View>

            {/* ── Saisie du texte ── */}
            <View style={{ paddingHorizontal: 14, marginBottom: 8 }}>
              <TextInput
                style={styles.textInput}
                value={text}
                onChangeText={setText}
                placeholder="Saisissez votre texte…"
                placeholderTextColor="#555"
                multiline
                maxLength={200}
              />
            </View>

            {/* ── Presets de style ── */}
            <Section title="⚡ Presets rapides">
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {TEXT_PRESETS.map(preset => (
                  <TouchableOpacity
                    key={preset.id}
                    style={[
                      styles.presetChip,
                      style.id === preset.id && styles.presetChipActive,
                    ]}
                    onPress={() => applyPreset(preset)}
                  >
                    <Text style={styles.presetLabel}>{preset.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </Section>

            {/* ── Typographie ── */}
            <Section title="🔤 Typographie">
              {/* Police */}
              <Text style={styles.fieldLabel}>Police</Text>
              <TouchableOpacity
                style={styles.fontSelector}
                onPress={() => setFontPickerOpen(true)}
              >
                <Text style={[styles.fontSelectorText, { fontFamily: style.fontFamily }]}>
                  {style.fontFamily}
                </Text>
                <Text style={{ color: '#666' }}>▼</Text>
              </TouchableOpacity>

              {/* Taille */}
              <View style={styles.rowBetween}>
                <Text style={styles.fieldLabel}>Taille : {style.fontSize}px</Text>
                <Text style={styles.sliderValue}>{style.fontSize}</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={12}
                maximumValue={96}
                step={1}
                value={style.fontSize}
                onValueChange={v => updateStyle({ fontSize: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />

              {/* Espacement lettres */}
              <Text style={styles.fieldLabel}>Espacement : {(style.letterSpacing ?? 0).toFixed(1)}</Text>
              <Slider
                style={styles.slider}
                minimumValue={-2}
                maximumValue={12}
                step={0.5}
                value={style.letterSpacing ?? 0}
                onValueChange={v => updateStyle({ letterSpacing: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />

              {/* Alignement */}
              <Text style={styles.fieldLabel}>Alignement</Text>
              <AlignPicker value={style.textAlign} onChange={a => updateStyle({ textAlign: a })} />

              {/* Gras / Italique / Majuscules */}
              <View style={styles.toggleRow}>
                {[
                  { label: 'B', active: style.fontWeight === 'bold', onToggle: () => updateStyle({ fontWeight: style.fontWeight === 'bold' ? 'normal' : 'bold' }) },
                  { label: 'I', active: style.fontStyle === 'italic', onToggle: () => updateStyle({ fontStyle: style.fontStyle === 'italic' ? 'normal' : 'italic' }) },
                  { label: 'AA', active: !!style.uppercase, onToggle: () => updateStyle({ uppercase: !style.uppercase }) },
                ].map(btn => (
                  <TouchableOpacity
                    key={btn.label}
                    style={[styles.toggleBtn, btn.active && styles.toggleBtnActive]}
                    onPress={btn.onToggle}
                  >
                    <Text style={[styles.toggleLabel, btn.active && styles.toggleLabelActive]}>
                      {btn.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Section>

            {/* ── Couleurs ── */}
            <Section title="🎨 Couleurs">
              <ColorPicker
                label="Texte"
                value={style.color}
                onChange={c => updateStyle({ color: c })}
              />
              <ColorPicker
                label="Contour"
                value={style.strokeColor ?? '#000000'}
                onChange={c => updateStyle({ strokeColor: c })}
              />
              <View style={styles.rowBetween}>
                <Text style={styles.fieldLabel}>Épaisseur contour : {style.strokeWidth ?? 0}px</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={10}
                step={0.5}
                value={style.strokeWidth ?? 0}
                onValueChange={v => updateStyle({ strokeWidth: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
            </Section>

            {/* ── Ombre ── */}
            <Section title="🌫️ Ombre">
              <ColorPicker
                label="Couleur"
                value={style.shadowColor ?? '#000000'}
                onChange={c => updateStyle({ shadowColor: c })}
              />
              <Text style={styles.fieldLabel}>Flou : {style.shadowBlur ?? 0}px</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={30}
                step={1}
                value={style.shadowBlur ?? 0}
                onValueChange={v => updateStyle({ shadowBlur: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
              <Text style={styles.fieldLabel}>Décalage X : {style.shadowOffsetX ?? 0}</Text>
              <Slider
                style={styles.slider}
                minimumValue={-15}
                maximumValue={15}
                step={1}
                value={style.shadowOffsetX ?? 0}
                onValueChange={v => updateStyle({ shadowOffsetX: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
              <Text style={styles.fieldLabel}>Décalage Y : {style.shadowOffsetY ?? 0}</Text>
              <Slider
                style={styles.slider}
                minimumValue={-15}
                maximumValue={15}
                step={1}
                value={style.shadowOffsetY ?? 0}
                onValueChange={v => updateStyle({ shadowOffsetY: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
            </Section>

            {/* ── Fond de texte ── */}
            <Section title="📦 Fond du texte">
              <ColorPicker
                label="Fond"
                value={style.backgroundColor ?? 'transparent'}
                onChange={c => updateStyle({ backgroundColor: c === 'transparent' ? undefined : c })}
              />
              <Text style={styles.fieldLabel}>Padding : {style.backgroundPadding ?? 0}px</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={30}
                step={1}
                value={style.backgroundPadding ?? 0}
                onValueChange={v => updateStyle({ backgroundPadding: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
              <Text style={styles.fieldLabel}>Rayon : {style.backgroundRadius ?? 0}px</Text>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={30}
                step={1}
                value={style.backgroundRadius ?? 0}
                onValueChange={v => updateStyle({ backgroundRadius: v })}
                minimumTrackTintColor="#00BFFF"
                maximumTrackTintColor="#333"
                thumbTintColor="#00BFFF"
              />
            </Section>

            <View style={{ height: 40 }} />
          </ScrollView>
        </View>

        {/* ── Modal sélecteur de police ── */}
        <Modal visible={fontPickerOpen} transparent animationType="fade">
          <TouchableOpacity
            style={styles.fontModalOverlay}
            onPress={() => setFontPickerOpen(false)}
            activeOpacity={1}
          >
            <View style={styles.fontModal}>
              <Text style={styles.fontModalTitle}>Choisir une police</Text>
              <FlatList
                data={AVAILABLE_FONTS}
                keyExtractor={item => item.value}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.fontItem,
                      style.fontFamily === item.value && styles.fontItemActive,
                    ]}
                    onPress={() => {
                      updateStyle({ fontFamily: item.value });
                      setFontPickerOpen(false);
                    }}
                  >
                    <Text style={[styles.fontItemText, { fontFamily: item.value }]}>
                      {item.label}
                    </Text>
                    {style.fontFamily === item.value && (
                      <Text style={{ color: '#00BFFF' }}>✓</Text>
                    )}
                  </TouchableOpacity>
                )}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  sheet: {
    backgroundColor: '#12121A',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '92%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#1E1E2E',
  },
  title: { color: '#FFF', fontWeight: '700', fontSize: 16 },
  cancel: { color: '#888', fontSize: 14 },
  done: { color: '#00BFFF', fontSize: 14, fontWeight: '700' },
  preview: {
    minHeight: 80,
    backgroundColor: '#0A0A14',
    margin: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
  },
  textInput: {
    backgroundColor: '#1A1A28',
    borderRadius: 10,
    color: '#EEE',
    fontSize: 15,
    padding: 12,
    minHeight: 70,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#2A2A40',
  },
  presetChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1E1E30',
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  presetChipActive: {
    borderColor: '#00BFFF',
    backgroundColor: '#00BFFF18',
  },
  presetLabel: { color: '#CCC', fontSize: 13 },
  fieldLabel: { color: '#888', fontSize: 12, marginBottom: 6, marginTop: 4 },
  slider: { width: '100%', height: 36, marginBottom: 4 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sliderValue: { color: '#00BFFF', fontSize: 12 },
  toggleRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  toggleBtn: {
    width: 44,
    height: 36,
    borderRadius: 8,
    backgroundColor: '#252535',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  toggleBtnActive: {
    backgroundColor: '#00BFFF22',
    borderColor: '#00BFFF',
  },
  toggleLabel: { color: '#666', fontWeight: '700', fontSize: 14 },
  toggleLabelActive: { color: '#00BFFF' },
  fontSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E1E30',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  fontSelectorText: { color: '#DDD', fontSize: 15 },
  fontModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fontModal: {
    width: '80%',
    maxHeight: 400,
    backgroundColor: '#1A1A28',
    borderRadius: 16,
    padding: 16,
  },
  fontModalTitle: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'center',
  },
  fontItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  fontItemActive: { backgroundColor: '#00BFFF15' },
  fontItemText: { color: '#DDD', fontSize: 18 },
});

export default TextPanel;
