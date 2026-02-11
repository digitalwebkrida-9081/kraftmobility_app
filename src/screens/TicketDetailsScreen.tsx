import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { Ticket } from '../types';

export default function TicketDetailsScreen() {
    // ... existing code ...
    const navigation = useNavigation();
    const route = useRoute<any>();
    const ticket: Ticket = route.params.ticket;

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Open': return '#3b82f6';
            case 'In Progress': return '#f59e0b';
            case 'Closed': return '#10b981';
            default: return '#64748b';
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Ticket Details</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.mainCard}>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(ticket.status) + '20' }]}>
                        <Text style={[styles.statusText, { color: getStatusColor(ticket.status) }]}>{ticket.status}</Text>
                    </View>
                    <Text style={styles.subject}>{ticket.subject}</Text>
                    <View style={styles.metaRow}>
                        <Text style={styles.metaLabel}>ID: #{ticket.id}</Text>
                        <Text style={styles.metaLabel}>{new Date(ticket.createdAt).toLocaleString()}</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.sectionText}>{ticket.description}</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Details</Text>
                    <View style={styles.row}>
                        <Text style={styles.rowLabel}>Priority</Text>
                        <Text style={styles.rowValue}>{ticket.priority}</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.row}>
                        <Text style={styles.rowLabel}>Category</Text>
                        <Text style={styles.rowValue}>{ticket.category}</Text>
                    </View>
                </View>

                {ticket.photo && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Attachment</Text>
                        <Image
                            source={{ uri: ticket.photo }}
                            style={styles.attachedImage}
                            resizeMode="cover"
                        />
                    </View>
                )}

                <View style={[styles.section, styles.adminSection]}>
                    <View style={styles.row}>
                        <Feather name="shield" size={18} color="#475569" style={{ marginRight: 8 }} />
                        <Text style={styles.sectionTitle}>Admin Action</Text>
                    </View>
                    <Text style={styles.adminText}>{ticket.adminAction}</Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    header: { padding: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
    backButton: { marginRight: 16 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    content: { padding: 20 },
    mainCard: { backgroundColor: '#fff', padding: 20, borderRadius: 16, marginBottom: 20, alignItems: 'flex-start' },
    statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, marginBottom: 16 },
    statusText: { fontSize: 13, fontWeight: '700' },
    subject: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 12, lineHeight: 28 },
    metaRow: { flexDirection: 'row', gap: 16 },
    metaLabel: { fontSize: 13, color: '#94a3b8' },
    section: { backgroundColor: '#fff', padding: 20, borderRadius: 16, marginBottom: 20 },
    sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1e293b', marginBottom: 12 },
    sectionText: { fontSize: 15, color: '#475569', lineHeight: 24 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    rowLabel: { fontSize: 15, color: '#64748b' },
    rowValue: { fontSize: 15, fontWeight: '600', color: '#1e293b' },
    divider: { height: 1, backgroundColor: '#f1f5f9', marginVertical: 16 },
    adminSection: { backgroundColor: '#f1f5f9', borderWidth: 1, borderColor: '#e2e8f0' },
    adminText: { fontSize: 15, color: '#475569', fontStyle: 'italic' },
    attachedImage: { width: '100%', height: 200, borderRadius: 12, marginTop: 8 },
});
