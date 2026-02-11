import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTickets } from '../context/TicketContext';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function CreateTicketScreen() {
    const [subject, setSubject] = useState('');
    const [category, setCategory] = useState({ label: 'Select Category', value: '' });
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
    const [image, setImage] = useState<string | null>(null);

    const { addTicket } = useTickets();
    const navigation = useNavigation<any>();

    const pickImage = async () => {
        Alert.alert(
            "Upload Photo",
            "Choose an option",
            [
                { text: "Camera", onPress: openCamera },
                { text: "Gallery", onPress: openGallery },
                { text: "Cancel", style: "cancel" }
            ]
        );
    };

    const openGallery = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission to access gallery is required!");
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });
        if (!result.canceled) setImage(result.assets[0].uri);
    };

    const openCamera = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
        if (permissionResult.granted === false) {
            Alert.alert("Permission to access camera is required!");
            return;
        }
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.5,
        });
        if (!result.canceled) setImage(result.assets[0].uri);
    };

    const handleSubmit = () => {
        if (!subject || !description) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        addTicket({
            subject,
            category: 'General',
            description,
            priority,
            photo: image || undefined,
        });

        Alert.alert('Success', 'Ticket created successfully', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color="#0f172a" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>New Ticket</Text>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Subject</Text>
                    <TextInput
                        style={styles.input}
                        value={subject}
                        onChangeText={setSubject}
                        placeholder="Briefly describe the issue"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Detailed explanation..."
                        multiline
                        numberOfLines={4}
                    />
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Priority</Text>
                    <View style={styles.radioGroup}>
                        {(['Low', 'Medium', 'High'] as const).map((p) => (
                            <TouchableOpacity
                                key={p}
                                style={[styles.radioButton, priority === p && styles.radioButtonActive]}
                                onPress={() => setPriority(p)}
                            >
                                <Text style={[styles.radioText, priority === p && styles.radioTextActive]}>{p}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Photo Attachment</Text>
                    <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
                        <Feather name="camera" size={20} color="#64748b" style={{ marginRight: 8 }} />
                        <Text style={styles.uploadButtonText}>Capture / Upload Photo</Text>
                    </TouchableOpacity>
                    {image && (
                        <View style={styles.imagePreviewContainer}>
                            <Image source={{ uri: image }} style={styles.imagePreview} />
                            <TouchableOpacity style={styles.removeImageButton} onPress={() => setImage(null)}>
                                <Feather name="x" size={16} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitButtonText}>Submit Ticket</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f8fafc' },
    header: { padding: 20, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
    backButton: { marginRight: 16 },
    headerTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
    content: { padding: 24 },
    inputContainer: { marginBottom: 24 },
    label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 8 },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#0f172a',
    },
    textArea: { height: 120, textAlignVertical: 'top' },
    radioGroup: { flexDirection: 'row', gap: 12 },
    radioButton: {
        flex: 1,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 8,
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    radioButtonActive: {
        borderColor: '#2563eb',
        backgroundColor: '#eff6ff',
    },
    radioText: { fontSize: 14, color: '#64748b', fontWeight: '500' },
    radioTextActive: { color: '#2563eb', fontWeight: '600' },
    submitButton: {
        backgroundColor: '#2563eb',
        padding: 18,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 16,
        marginBottom: 40,
    },
    submitButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        borderStyle: 'dashed',
        borderRadius: 12,
        backgroundColor: '#f1f5f9',
    },
    uploadButtonText: { color: '#64748b', fontSize: 15, fontWeight: '500' },
    imagePreviewContainer: { marginTop: 16, position: 'relative', alignSelf: 'flex-start' },
    imagePreview: { width: 100, height: 100, borderRadius: 8 },
    removeImageButton: {
        position: 'absolute',
        top: -8,
        right: -8,
        backgroundColor: '#ef4444',
        borderRadius: 12,
        padding: 4,
    },
});
