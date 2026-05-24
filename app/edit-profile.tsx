import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, Image, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { authState } from '../utils/authState';
import * as ImagePicker from 'expo-image-picker';

export default function EditProfileScreen() {
  const router = useRouter();
  const session = authState.get();
  
  const [name, setName] = useState(session.user.name);
  const [email, setEmail] = useState(session.user.email);
  const [phone, setPhone] = useState(session.user.phone);
  const [avatar, setAvatar] = useState(session.user.avatar);

  const handleChooseAvatarImage = () => {
    Alert.alert(
      'Profile Picture',
      'Choose your profile picture:',
      [
        {
          text: 'Take Photo with Camera 📸',
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Camera permission is required to take photos.');
              return;
            }
            try {
              let result = await ImagePicker.launchCameraAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });
              if (!result.canceled && result.assets && result.assets.length > 0) {
                setAvatar(result.assets[0].uri);
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to open camera.');
            }
          }
        },
        {
          text: 'Choose from Photo Library 🖼️',
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== 'granted') {
              Alert.alert('Permission Denied', 'Gallery permission is required to select photos.');
              return;
            }
            try {
              let result = await ImagePicker.launchImageLibraryAsync({
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });
              if (!result.canceled && result.assets && result.assets.length > 0) {
                setAvatar(result.assets[0].uri);
              }
            } catch (err) {
              Alert.alert('Error', 'Failed to open gallery.');
            }
          }
        },
        {
          text: 'Load Random Fun Avatar 🎲',
          onPress: () => {
            const randomIds = [
              'photo-1534528741775-53994a69daeb',
              'photo-1507003211169-0a1dd7228f2d',
              'photo-1494790108377-be9c29b29330',
              'photo-1500648767791-00dcc994a43e',
              'photo-1544005313-94ddf0286df2',
              'photo-1506794778202-cad84cf45f1d',
              'photo-1539571696357-5a69c17a67c6',
              'photo-1492562080023-ab3db95bfbce',
              'photo-1517841905240-472988babdf9',
              'photo-1524504388940-b1c1722653e1'
            ];
            const randomIndex = Math.floor(Math.random() * randomIds.length);
            const randomUrl = `https://images.unsplash.com/${randomIds[randomIndex]}?w=200&q=80`;
            setAvatar(randomUrl);
            Alert.alert('Loaded', 'Random avatar loaded! Tap Save to apply.');
          }
        },
        {
          text: 'Cancel',
          style: 'cancel'
        }
      ]
    );
  };

  const handleSave = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a valid name');
      return;
    }
    if (!phone.trim()) {
      Alert.alert('Error', 'Please enter a valid phone number');
      return;
    }

    // Update global auth state reactively
    authState.set({
      user: {
        ...session.user,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        avatar: avatar.trim()
      }
    });

    Alert.alert('Success', 'Profile updated successfully!', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  const avatarsList = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
  ];

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Edit Profile</Text>
          <TouchableOpacity style={styles.saveHeaderButton} onPress={handleSave}>
            <Text style={styles.saveHeaderText}>Save</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Avatar Selector Wrapper */}
          <View style={styles.avatarSection}>
            <TouchableOpacity 
              activeOpacity={0.85} 
              onPress={handleChooseAvatarImage}
              style={styles.avatarContainer}
            >
              <Image source={{ uri: avatar }} style={styles.avatar} />
              <View style={styles.cameraIconBadge}>
                <Ionicons name="camera" size={15} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
            <Text style={styles.avatarSubtext}>Select a profile picture:</Text>
            <View style={styles.avatarList}>
              {avatarsList.map((url, idx) => (
                <TouchableOpacity 
                  key={idx} 
                  style={[styles.avatarOptionWrapper, avatar === url && styles.activeAvatarOption]}
                  onPress={() => setAvatar(url)}
                >
                  <Image source={{ uri: url }} style={styles.avatarOption} />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Form Fields */}
          <View style={styles.formContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="person-outline" size={20} color="#888" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                  placeholder="Enter full name"
                  placeholderTextColor="#AAA"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email Address</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="mail-outline" size={20} color="#888" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Enter email address"
                  placeholderTextColor="#AAA"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Phone Number</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="call-outline" size={20} color="#888" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Enter phone number"
                  placeholderTextColor="#AAA"
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Avatar Image URL</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="image-outline" size={20} color="#888" style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={avatar}
                  onChangeText={setAvatar}
                  placeholder="Enter avatar URL"
                  placeholderTextColor="#AAA"
                  autoCapitalize="none"
                />
              </View>
            </View>
          </View>

          {/* Primary Save Button */}
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  saveHeaderButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  saveHeaderText: {
    color: '#D31E00',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 24,
    alignItems: 'center',
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cameraIconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 2,
    backgroundColor: '#D31E00',
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
    borderColor: '#FCFCFC',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F0F0F0',
    borderWidth: 3,
    borderColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarSubtext: {
    fontSize: 12,
    color: '#888',
    marginBottom: 12,
    fontWeight: '500',
  },
  avatarList: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarOptionWrapper: {
    padding: 3,
    borderRadius: 25,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  activeAvatarOption: {
    borderColor: '#D31E00',
  },
  avatarOption: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  formContainer: {
    width: '100%',
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 20,
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#D31E00',
    width: '100%',
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
