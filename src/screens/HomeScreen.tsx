import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, Platform } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Kraft App</Text>
          <Text style={styles.headerSubtitle}>Welcome back, User</Text>
        </View>

        {/* Feature Banner */}
        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTitle}>New Collection</Text>
            <Text style={styles.bannerText}>Discover our latest premium products tailored just for you.</Text>
            <TouchableOpacity style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Explore Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.gridContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.grid}>
            <TouchableOpacity style={styles.card}>
              <View style={[styles.iconPlaceholder, { backgroundColor: '#e0f2fe' }]} />
              <Text style={styles.cardTitle}>Orders</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.card}>
              <View style={[styles.iconPlaceholder, { backgroundColor: '#fce7f3' }]} />
              <Text style={styles.cardTitle}>Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
              <View style={[styles.iconPlaceholder, { backgroundColor: '#dcfce7' }]} />
              <Text style={styles.cardTitle}>Support</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card}>
              <View style={[styles.iconPlaceholder, { backgroundColor: '#fef3c7' }]} />
              <Text style={styles.cardTitle}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.listItem}>
            <View style={styles.listIcon} />
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Order #1023 Placed</Text>
              <Text style={styles.listSubtitle}>2 hours ago</Text>
            </View>
            <Text style={styles.listStatus}>Pending</Text>
          </View>
          <View style={styles.listItem}>
            <View style={styles.listIcon} />
            <View style={styles.listContent}>
              <Text style={styles.listTitle}>Account Updated</Text>
              <Text style={styles.listSubtitle}>Yesterday</Text>
            </View>
            <Text style={styles.listStatusSuccess}>Done</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#64748b',
    marginTop: 4,
  },
  banner: {
    backgroundColor: '#2563eb', // Premium blue
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 8,
  },
  bannerContent: {
    alignItems: 'flex-start',
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 8,
  },
  bannerText: {
    fontSize: 14,
    color: '#bfdbfe',
    marginBottom: 20,
    lineHeight: 20,
  },
  bannerButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  bannerButtonText: {
    color: '#2563eb',
    fontWeight: '600',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 16,
  },
  gridContainer: {
    marginBottom: 32,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%', // For roughly 2 columns with gap
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  iconPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 14,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
  },
  section: {
    marginBottom: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#64748b',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  listIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
    marginRight: 16,
  },
  listContent: {
    flex: 1,
  },
  listTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1e293b',
  },
  listSubtitle: {
    fontSize: 13,
    color: '#94a3b8',
    marginTop: 2,
  },
  listStatus: {
    fontSize: 12,
    fontWeight: '600',
    color: '#f59e0b',
    backgroundColor: '#fef3c7',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  listStatusSuccess: {
    fontSize: 12,
    fontWeight: '600',
    color: '#10b981',
    backgroundColor: '#d1fae5',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
});
