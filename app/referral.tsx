import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert, Dimensions, Share, Clipboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import * as Linking from 'expo-linking';

const { width } = Dimensions.get('window');

interface FriendLog {
  name: string;
  status: 'Completed' | 'Pending';
  reward: string;
  date: string;
}

export default function ReferralScreen() {
  const router = useRouter();
  const referralCode = 'HOTPOT-cynthia-99';
  
  const referredFriends: FriendLog[] = [
    { name: 'Cedrick Nshuti', status: 'Completed', reward: '$10.00', date: 'May 18, 2026' },
    { name: 'Diana Murenzi', status: 'Pending', reward: 'Pending', date: 'May 21, 2026' },
    { name: 'Fabrice Umuhire', status: 'Completed', reward: '$10.00', date: 'May 12, 2026' }
  ];

  const handleCopyCode = () => {
    const redirectUrl = Linking.createURL('welcome', {
      queryParams: { code: referralCode },
    });
    Clipboard.setString(redirectUrl);
    Alert.alert('Copied to Clipboard!', `Invite link "${redirectUrl}" copied successfully! Send it to your friend to open the Hotpot app.`);
  };

  const handleShare = async () => {
    try {
      const redirectUrl = Linking.createURL('welcome', {
        queryParams: { code: referralCode },
      });

      await Share.share({
        message: `Hey! Order the most delicious wraps and pizzas on Hotpot using my referral code "${referralCode}" and get 10,000 RWF off your first purchase! 🍕🛵\n\nClick this link to open the app: ${redirectUrl}`,
      });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Invite & Earn</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Visual Gift Banner */}
        <LinearGradient
          colors={['#FF522C', '#FD7B38']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.rewardsBanner}
        >
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Spread the love,{'\n'}get rewarded!</Text>
            <Text style={styles.bannerSubtitle}>Earn $10 cash for every friend who signs up and completes an order.</Text>
          </View>
          <View style={styles.giftIconContainer}>
            <Ionicons name="gift" size={100} color="rgba(255, 255, 255, 0.2)" />
          </View>
        </LinearGradient>

        {/* Reward Stats Summary */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>$20.00</Text>
            <Text style={styles.statLabel}>Total Earned</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Invited Friends</Text>
          </View>
        </View>

        {/* Referral Code Card */}
        <View style={styles.codeCard}>
          <Text style={styles.codeLabel}>YOUR REFERRAL CODE</Text>
          <View style={styles.codeRow}>
            <Text style={styles.codeText}>{referralCode}</Text>
            <TouchableOpacity style={styles.copyButton} onPress={handleCopyCode}>
              <Ionicons name="copy-outline" size={18} color="#D31E00" />
              <Text style={styles.copyButtonText}>Copy</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Ionicons name="share-social-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.shareButtonText}>Share Invite Link</Text>
          </TouchableOpacity>
        </View>

        {/* Step-by-Step Guide */}
        <Text style={styles.sectionTitle}>How it works</Text>
        <View style={styles.guideCard}>
          <View style={styles.guideStep}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumber}>1</Text></View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Share your unique link</Text>
              <Text style={styles.stepDesc}>Send your referral code or sharing link to friends via messaging apps.</Text>
            </View>
          </View>

          <View style={styles.guideDivider} />

          <View style={styles.guideStep}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumber}>2</Text></View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Friend signs up & orders</Text>
              <Text style={styles.stepDesc}>Your friend gets a signup discount and registers their account.</Text>
            </View>
          </View>

          <View style={styles.guideDivider} />

          <View style={styles.guideStep}>
            <View style={styles.stepNumberBadge}><Text style={styles.stepNumber}>3</Text></View>
            <View style={styles.stepInfo}>
              <Text style={styles.stepTitle}>Get $10 cash instantly!</Text>
              <Text style={styles.stepDesc}>You receive a $10 bonus reward straight to MTN Momo or checkout wallet!</Text>
            </View>
          </View>
        </View>

        {/* Referred Friends log */}
        <Text style={styles.sectionTitle}>Referred Friends Logs</Text>
        <View style={styles.referredListCard}>
          {referredFriends.map((friend, idx) => {
            const isCompleted = friend.status === 'Completed';
            return (
              <View key={idx}>
                {idx > 0 && <View style={styles.referredDivider} />}
                <View style={styles.referredRow}>
                  <View>
                    <Text style={styles.referredName}>{friend.name}</Text>
                    <Text style={styles.referredDate}>{friend.date}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[styles.referredReward, isCompleted ? styles.completedReward : styles.pendingReward]}>
                      {friend.reward}
                    </Text>
                    <Text style={[styles.referredStatus, isCompleted ? styles.completedStatus : styles.pendingStatus]}>
                      {friend.status}
                    </Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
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
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  rewardsBanner: {
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    overflow: 'hidden',
  },
  bannerTextContainer: {
    flex: 1,
    zIndex: 2,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 8,
    lineHeight: 28,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 18,
    fontWeight: '500',
  },
  giftIconContainer: {
    opacity: 0.9,
    marginLeft: 10,
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingVertical: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#D31E00',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#F0F0F0',
  },
  codeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  codeLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 12,
  },
  codeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 10,
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  codeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1A1A1A',
    letterSpacing: 0.5,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF2F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FFC8BF',
  },
  copyButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#D31E00',
    marginLeft: 4,
  },
  shareButton: {
    backgroundColor: '#D31E00',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: 48,
    borderRadius: 14,
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  shareButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  guideCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    padding: 16,
    marginBottom: 20,
  },
  guideStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
  },
  stepNumberBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#FFF2F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumber: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#D31E00',
  },
  stepInfo: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  stepDesc: {
    fontSize: 12,
    color: '#666666',
    lineHeight: 18,
  },
  guideDivider: {
    height: 1,
    backgroundColor: '#F6F6F6',
    marginVertical: 12,
    marginLeft: 38,
  },
  referredListCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  referredRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  referredDivider: {
    height: 1,
    backgroundColor: '#F6F6F6',
  },
  referredName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  referredDate: {
    fontSize: 11,
    color: '#888',
    marginTop: 2,
    fontWeight: '500',
  },
  referredReward: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  completedReward: {
    color: '#D31E00',
  },
  pendingReward: {
    color: '#888888',
  },
  referredStatus: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  completedStatus: {
    color: '#2E7D32',
  },
  pendingStatus: {
    color: '#E65100',
  },
});
