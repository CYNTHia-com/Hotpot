import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, FlatList, KeyboardAvoidingView, Platform, Dimensions, Alert, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

interface Message {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  time: string;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export default function HelpScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'faq' | 'chat'>('faq');

  const handleCallSupport = () => {
    const phone = '+250799368766';
    const url = `tel:${phone}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Call Support', `Calling Hotpot Support at ${phone}...`);
    });
  };

  const handleEmailSupport = () => {
    const email = 'support@hotpot.com';
    const url = `mailto:${email}?subject=Hotpot Support Inquiry`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Email Support', `Opening email composer to ${email}...`);
    });
  };
  
  // FAQ state
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'How fast is Hotpot Shawarma delivery?',
      answer: 'Typically we deliver within 20 to 35 minutes! Delivery speed depends on kitchen preparations and the active rider routes from our premium Shawarma Hubs.'
    },
    {
      id: 'faq-2',
      question: 'Can I pay on delivery (Cash/Momo)?',
      answer: 'Yes! We support mobile payments (MTN Mobile Money, Airtel Money) directly in the checkout or upon order delivery, as well as credit card and cash options.'
    },
    {
      id: 'faq-3',
      question: 'How do I cancel or modify my active order?',
      answer: 'Once an order is confirmed by the kitchen, modifications must be done within 3 minutes by contacting our live agent or store overview hotline.'
    },
    {
      id: 'faq-4',
      question: 'My order has not arrived. What should I do?',
      answer: 'Check the "My Orders" button on your profile screen to see live order tracking details. Alternatively, switch to the "Live Support" tab here to chat with our staff!'
    }
  ];

  // Chat simulator state
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: "Hi cynthia! Welcome to Hotpot Customer Support. How can I help you today?",
      time: '12:45'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const toggleFaq = (id: string) => {
    setExpandedFaqId(expandedFaqId === id ? null : id);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;

    const userMsgText = chatInput.trim();
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: userMsgText,
      time: timeStr
    };

    setMessages(prev => [...prev, userMessage]);
    setChatInput('');
    setIsTyping(true);

    // Scroll to bottom
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);

    // Simulated Agent Intelligent Reply
    setTimeout(() => {
      let replyText = "I see! Let me forward this inquiry to our specialist staff right away. Is there anything else I can check?";
      
      const query = userMsgText.toLowerCase();
      if (query.includes('order') || query.includes('track') || query.includes('where is')) {
        replyText = "I have checked Order #4021 for you. The kitchen has completed preparation and your Super Beef Shawarma Wrap is now with the rider, approximately 5 minutes away from your delivery location!";
      } else if (query.includes('discount') || query.includes('promo') || query.includes('coupon')) {
        replyText = "Great news! Use the promo code 'SHAWARMALOVE' during checkout to claim a special 15% discount on your next hot wrap!";
      } else if (query.includes('hello') || query.includes('hi')) {
        replyText = "Hello cynthia! Glad to connect. I am ready to help you with delivery questions, active orders, or payment solutions!";
      } else if (query.includes('momo') || query.includes('payment') || query.includes('card')) {
        replyText = "We accept MTN Mobile Money and cards! If you encountered a payment error, your funds are completely safe and will automatically refund within 2 hours.";
      }

      const agentMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'agent',
        text: replyText,
        time: timeStr
      };

      setMessages(prev => [...prev, agentMessage]);
      setIsTyping(false);

      // Scroll to bottom
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1200);
  };

  const renderMessageItem = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[styles.messageRow, isUser ? styles.userRow : styles.agentRow]}>
        {!isUser && (
          <View style={styles.chatAvatar}>
            <Ionicons name="chatbubble-ellipses" size={16} color="#FFFFFF" />
          </View>
        )}
        <View style={[styles.bubble, isUser ? styles.userBubble : styles.agentBubble]}>
          <Text style={[styles.bubbleText, isUser ? styles.userBubbleText : styles.agentBubbleText]}>
            {item.text}
          </Text>
          <Text style={[styles.bubbleTime, isUser ? styles.userBubbleTime : styles.agentBubbleTime]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#1A1A1A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help Center</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Segmented Control Selector Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'faq' && styles.activeTabButton]}
          onPress={() => setActiveTab('faq')}
        >
          <Ionicons 
            name="help-circle-outline" 
            size={18} 
            color={activeTab === 'faq' ? '#D31E00' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'faq' && styles.activeTabText]}>FAQs</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.tabButton, activeTab === 'chat' && styles.activeTabButton]}
          onPress={() => setActiveTab('chat')}
        >
          <Ionicons 
            name="chatbubbles-outline" 
            size={18} 
            color={activeTab === 'chat' ? '#D31E00' : '#666'} 
          />
          <Text style={[styles.tabText, activeTab === 'chat' && styles.activeTabText]}>Live Support</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'faq' ? (
        /* FAQ VIEW */
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Quick Helpline Row */}
          <Text style={styles.sectionTitle}>Direct Hotlines</Text>
          <View style={styles.helplineCard}>
            <TouchableOpacity style={styles.helplineItem} onPress={handleCallSupport}>
              <View style={styles.helplineIconContainer}>
                <Ionicons name="call" size={18} color="#D31E00" />
              </View>
              <View>
                <Text style={styles.helplineTitle}>Call Support</Text>
                <Text style={styles.helplineSub}>+250 799 368 766</Text>
              </View>
            </TouchableOpacity>
            
            <View style={styles.verticalDivider} />

            <TouchableOpacity style={styles.helplineItem} onPress={handleEmailSupport}>
              <View style={styles.helplineIconContainer}>
                <Ionicons name="mail" size={18} color="#D31E00" />
              </View>
              <View>
                <Text style={styles.helplineTitle}>Email Hotline</Text>
                <Text style={styles.helplineSub}>support@hotpot.com</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* FAQs List */}
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          {faqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <View key={faq.id} style={styles.faqCard}>
                <TouchableOpacity 
                  style={styles.faqHeader} 
                  onPress={() => toggleFaq(faq.id)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.faqQuestion}>{faq.question}</Text>
                  <Ionicons 
                    name={isExpanded ? "chevron-up" : "chevron-down"} 
                    size={18} 
                    color="#D31E00" 
                  />
                </TouchableOpacity>
                {isExpanded && (
                  <View style={styles.faqAnswerContainer}>
                    <Text style={styles.faqAnswer}>{faq.answer}</Text>
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      ) : (
        /* INTERACTIVE CHAT VIEW */
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.chatContainer}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
        >
          <FlatList
            ref={flatListRef}
            data={messages}
            renderItem={renderMessageItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatList}
            showsVerticalScrollIndicator={false}
            ListFooterComponent={
              isTyping ? (
                <View style={styles.typingRow}>
                  <View style={styles.chatAvatar}>
                    <Ionicons name="chatbubble-ellipses" size={16} color="#FFFFFF" />
                  </View>
                  <View style={styles.typingBubble}>
                    <Text style={styles.typingText}>Support agent is typing...</Text>
                  </View>
                </View>
              ) : null
            }
          />

          {/* Input Control bar */}
          <View style={styles.inputBar}>
            <TextInput
              style={styles.chatTextInput}
              value={chatInput}
              onChangeText={setChatInput}
              placeholder="Ask about active orders or promo codes..."
              placeholderTextColor="#AAA"
              onSubmitEditing={handleSendMessage}
            />
            <TouchableOpacity style={styles.sendButton} onPress={handleSendMessage}>
              <Ionicons name="send" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      )}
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
  tabContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginVertical: 15,
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    padding: 4,
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  activeTabButton: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
    marginLeft: 6,
  },
  activeTabText: {
    color: '#D31E00',
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 10,
    marginTop: 15,
    letterSpacing: 0.5,
  },
  helplineCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    paddingVertical: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 1,
  },
  helplineItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  helplineIconContainer: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFF2F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  helplineTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  helplineSub: {
    fontSize: 10,
    color: '#888',
    marginTop: 2,
    fontWeight: '500',
  },
  verticalDivider: {
    width: 1,
    backgroundColor: '#F0F0F0',
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F2F2F2',
    marginBottom: 12,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    flex: 1,
    paddingRight: 10,
  },
  faqAnswerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#FCFCFC',
    borderTopWidth: 1,
    borderTopColor: '#FDFDFD',
  },
  faqAnswer: {
    fontSize: 13,
    color: '#555555',
    lineHeight: 18,
  },
  chatContainer: {
    flex: 1,
  },
  chatList: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    width: '100%',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  agentRow: {
    justifyContent: 'flex-start',
  },
  chatAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D31E00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    alignSelf: 'flex-end',
  },
  bubble: {
    maxWidth: width * 0.7,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userBubble: {
    backgroundColor: '#D31E00',
    borderBottomRightRadius: 4,
  },
  agentBubble: {
    backgroundColor: '#F1F1F1',
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontSize: 14,
    lineHeight: 18,
  },
  userBubbleText: {
    color: '#FFFFFF',
  },
  agentBubbleText: {
    color: '#333333',
  },
  bubbleTime: {
    fontSize: 9,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  userBubbleTime: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  agentBubbleTime: {
    color: '#999999',
  },
  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  typingBubble: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  typingText: {
    fontSize: 12,
    color: '#888888',
    fontStyle: 'italic',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chatTextInput: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 40,
    color: '#1A1A1A',
    fontSize: 14,
    marginRight: 10,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#D31E00',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#D31E00',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
