import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';

export default function DashboardScreen() {
    const { user, logout } = useAuth();
    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.name}>{user?.name || user?.email}</Text>
                    </View>
                    <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                        <Feather name="log-out" size={20} color="#64748b" />
                    </TouchableOpacity>
                </View>

                <View style={styles.statusCard}>
                    <View style={styles.statusIcon}>
                        <Feather name="check-circle" size={24} color="#10b981" />
                    </View>
                    <View>
                        <Text style={styles.statusLabel}>Account Status</Text>
                        <Text style={styles.statusValue}>Authenticated & Approved</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Overview</Text>

                <View style={styles.grid}>
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('CreateTicket')}
                    >
                        <View style={[styles.iconBox, { backgroundColor: '#fff7ed' }]}>
                            <Feather name="plus-circle" size={24} color="#EA580C" />
                        </View>
                        <Text style={styles.cardTitle}>Create Ticket</Text>
                        <Text style={styles.cardDesc}>Submit a new request</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => navigation.navigate('MyTickets')}
                    >
                        <View style={[styles.iconBox, { backgroundColor: '#f0fdf4' }]}>
                            <Feather name="list" size={24} color="#16a34a" />
                        </View>
                        <Text style={styles.cardTitle}>My Tickets</Text>
                        <Text style={styles.cardDesc}>View your history</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    content: { padding: 24 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 },
    greeting: { fontSize: 16, color: '#64748b' },
    name: { fontSize: 24, fontWeight: 'bold', color: '#0f172a' },
    logoutButton: { padding: 8, backgroundColor: '#fff', borderRadius: 8 },
    statusCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    statusIcon: { marginRight: 16, padding: 10, backgroundColor: '#d1fae5', borderRadius: 12 },
    statusLabel: { fontSize: 13, color: '#64748b' },
    statusValue: { fontSize: 16, fontWeight: '600', color: '#059669' },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1e293b', marginBottom: 16 },
    grid: { flexDirection: 'row', justifyContent: 'space-between' },
    card: {
        backgroundColor: '#fff',
        width: '48%',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#64748b',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
    cardTitle: { fontSize: 16, fontWeight: '600', color: '#0f172a', marginBottom: 4 },
    cardDesc: { fontSize: 13, color: '#64748b' },
});
