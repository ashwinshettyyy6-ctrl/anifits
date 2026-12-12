import React from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { POLICY_DOCUMENTS, PolicyKey } from '../constants/legalPolicies';

export interface LegalPolicyModalProps {
  visible: boolean;
  policyKey: PolicyKey | null;
  onClose: () => void;
}

export const LegalPolicyModal: React.FC<LegalPolicyModalProps> = ({
  visible,
  policyKey,
  onClose,
}) => {
  const doc = policyKey ? POLICY_DOCUMENTS[policyKey] : null;
  if (!doc) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTextWrap}>
            <Text style={styles.title}>{doc.title}</Text>
            <Text style={styles.updated}>Updated {doc.lastUpdated}</Text>
          </View>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {doc.sections.map((section) => (
            <View key={section.heading} style={styles.sectionCard}>
              <Text style={styles.sectionHeading}>{section.heading}</Text>
              <Text style={styles.sectionBody}>{section.body}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222228',
  },
  headerTextWrap: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  updated: {
    color: '#8E8E93',
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E1E24',
    borderWidth: 1,
    borderColor: '#30303A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
    gap: 12,
  },
  sectionCard: {
    backgroundColor: '#141418',
    borderWidth: 1,
    borderColor: '#222228',
    borderRadius: 16,
    padding: 16,
  },
  sectionHeading: {
    color: '#FF5E1E',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 6,
  },
  sectionBody: {
    color: '#E5E5EA',
    fontSize: 13,
    lineHeight: 20,
  },
});

export default LegalPolicyModal;
