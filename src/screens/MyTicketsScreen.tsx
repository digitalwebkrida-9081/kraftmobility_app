import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTickets } from '../context/TicketContext';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { Ticket } from '../types';

export default function MyTicketsScreen() {
    const { tickets } = useTickets();
    const navigation = useNavigation<any>();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Open': return '#3b82f6';
            case 'In Progress': return '#f59e0b';
            case 'Closed': return '#10b981';
            default: return '#64748b';
        }
    };

    const renderItem = ({ item }: { item: Ticket }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('TicketDetails', { ticket: item })}
        >
            <View style={styles.cardHeader}>
                <Text style={styles.itemsId}>#{item.id}</Text>
                <View style={[styles.badge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                    <Text style={[styles.badgeText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                </View>
            </View>
            <Text style={styles.itemSubject}>{item.subject}</Text>
            <View style={styles.cardFooter}>
                <Text style={styles.itemDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
                <Feather name="chevron-right" size={20} color="#94a3b8" />
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Tickets</Text>
            </View>

            <FlatList
                data={tickets}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Feather name="inbox" size={48} color="#cbd5e1" />
                        <Text style={styles.emptyText}>No tickets found</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    header: { padding: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
    backButton: { marginRight: 16 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    listContent: { padding: 20 },
    card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12, shadowColor: '#64748b', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 1 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
    itemsId: { fontSize: 12, color: '#94a3b8', fontWeight: '500' },
    badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
    badgeText: { fontSize: 11, fontWeight: '700' },
    itemSubject: { fontSize: 16, fontWeight: '600', color: '#1e293b', marginBottom: 12 },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    itemDate: { fontSize: 13, color: '#64748b' },
    emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 40 },
    emptyText: { marginTop: 16, color: '#94a3b8', fontSize: 16 },
});
