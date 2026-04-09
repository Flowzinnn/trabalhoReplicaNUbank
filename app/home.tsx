import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Stack } from 'expo-router';

export default function Home() {
  const [isDark, setIsDark] = useState(false);
  const [showBalance, setShowBalance] = useState(true);

  // Theme Colors
  const theme = {
    bg: isDark ? '#000000' : '#FFFFFF',
    textPrimary: isDark ? '#FFFFFF' : '#000000',
    textSecondary: isDark ? '#9E9E9E' : '#707070',
    headerBg: '#8A05BE',
    headerText: '#FFFFFF',
    cardBg: isDark ? '#1F1F1F' : '#F0F1F5',
    iconBg: isDark ? '#1F1F1F' : '#F0F1F5',
    divider: isDark ? '#333333' : '#E5E5E5',
    primary: '#8A05BE',
  };

  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" backgroundColor={theme.headerBg} />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity style={styles.profileIconContainer}>
            <Feather name="user" size={24} color={theme.headerText} />
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => setIsDark(!isDark)} style={styles.actionIconButton}>
              <Feather name={isDark ? "sun" : "moon"} size={22} color={theme.headerText} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowBalance(!showBalance)} style={styles.actionIconButton}>
              <Feather name={showBalance ? "eye" : "eye-off"} size={22} color={theme.headerText} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionIconButton}>
              <Feather name="help-circle" size={22} color={theme.headerText} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionIconButton}>
              <Feather name="mail" size={22} color={theme.headerText} />
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.headerGreeting}>Olá, Nicolas</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Conta Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Conta</Text>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </View>
          
          <View style={styles.balanceContainer}>
            {showBalance ? (
              <Text style={styles.balanceValue}>R$ 3.240.221</Text>
            ) : (
              <View style={styles.balanceSkeleton} />
            )}
          </View>

          {/* Action Buttons */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.actionsScroll} contentContainerStyle={styles.actionsScrollContent}>
            <View style={styles.actionItem}>
              <TouchableOpacity style={styles.actionIcon}>
                 <MaterialCommunityIcons name="rhombus-split" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.actionText}>Área Pix</Text>
            </View>
            <View style={styles.actionItem}>
              <TouchableOpacity style={styles.actionIcon}>
                 <MaterialCommunityIcons name="barcode" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.actionText}>Pagar</Text>
            </View>
            <View style={styles.actionItem}>
              <TouchableOpacity style={styles.actionIcon}>
                 <MaterialCommunityIcons name="cash" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.actionText}>Transferir</Text>
            </View>
            <View style={styles.actionItem}>
              <TouchableOpacity style={styles.actionIcon}>
                 <MaterialCommunityIcons name="bank" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.actionText}>Depositar</Text>
            </View>
            <View style={styles.actionItem}>
              <TouchableOpacity style={styles.actionIcon}>
                 <Feather name="smartphone" size={24} color={theme.textPrimary} />
              </TouchableOpacity>
              <Text style={styles.actionText}>Recarga</Text>
            </View>
          </ScrollView>

          {/* Meus Cartões */}
          <TouchableOpacity style={styles.myCardsBtn}>
            <Feather name="credit-card" size={20} color={theme.textPrimary} />
            <Text style={styles.myCardsText}>Meus Cartões</Text>
          </TouchableOpacity>

          {/* Cards de Informação */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.infoCardsScroll}>
            <TouchableOpacity style={styles.infoCard}>
              <Text style={styles.infoCardText}>
                Seu <Text style={styles.infoCardHighlight}>informe de rendimentos</Text> 2021 já está disponível
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.infoCard}>
              <Text style={styles.infoCardText}>
                Seu <Text style={styles.infoCardHighlight}>informe de rendimentos</Text> 2021 já está disponível
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        <View style={styles.divider} />

        {/* Cartão de Crédito Section */}
        <View style={styles.section}>
          <View style={[styles.sectionHeader, { justifyContent: 'flex-start' }]}>
            <Feather name="credit-card" size={24} color={theme.textPrimary} style={{ marginRight: 12 }} />
            <Text style={styles.sectionTitle}>Cartão de crédito</Text>
          </View>
          <Text style={styles.description}>
            Peça seu cartão de crédito sem anuidade e tenha mais controle da sua vida financeira.
          </Text>
          <TouchableOpacity style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Pedir Cartão</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* Descubra Mais Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Descubra mais</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.discoverScroll}>
            
            <View style={styles.discoverCard}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1616807491763-7e44cae5d36e?auto=format&fit=crop&q=80&w=400' }} style={styles.discoverImg} />
              <View style={styles.discoverContent}>
                <Text style={styles.discoverTitle}>Portabilidade de salário</Text>
                <Text style={styles.discoverDesc}>Sua liberdade financeira começa com você escolhendo...</Text>
                <TouchableOpacity style={styles.primaryBtn}>
                  <Text style={styles.primaryBtnText}>Conhecer</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.discoverCard}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1616807491763-7e44cae5d36e?auto=format&fit=crop&q=80&w=400' }} style={styles.discoverImg} />
              <View style={styles.discoverContent}>
                <Text style={styles.discoverTitle}>Portabilidade de salário</Text>
                <Text style={styles.discoverDesc}>Sua liberdade financeira começa com você escolhendo...</Text>
                <TouchableOpacity style={styles.primaryBtn}>
                  <Text style={styles.primaryBtnText}>Conhecer</Text>
                </TouchableOpacity>
              </View>
            </View>

          </ScrollView>
        </View>

      </ScrollView>
    </View>
  );
}

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.bg,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  // Header
  header: {
    backgroundColor: theme.headerBg,
    paddingTop: 60, // for mobile status bar if needed
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  profileIconContainer: {
    width: 48,
    height: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
  },
  actionIconButton: {
    marginLeft: 20,
  },
  headerGreeting: {
    color: theme.headerText,
    fontSize: 18,
    fontWeight: '600',
  },
  // Sections
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: theme.textPrimary,
    fontSize: 18,
    fontWeight: '600',
  },
  // Balance
  balanceContainer: {
    marginBottom: 32,
    height: 32,
    justifyContent: 'center',
  },
  balanceValue: {
    color: theme.textPrimary,
    fontSize: 24,
    fontWeight: 'bold',
  },
  balanceSkeleton: {
    height: 28,
    width: '70%',
    backgroundColor: theme.cardBg,
    borderRadius: 4,
  },
  // Actions Scroll
  actionsScroll: {
    marginBottom: 24,
  },
  actionsScrollContent: {
    paddingRight: 20,
  },
  actionItem: {
    alignItems: 'center',
    marginRight: 16,
    width: 72,
  },
  actionIcon: {
    width: 72,
    height: 72,
    backgroundColor: theme.iconBg,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionText: {
    color: theme.textPrimary,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  // My Cards
  myCardsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.cardBg,
    padding: 16,
    borderRadius: 12,
  },
  myCardsText: {
    color: theme.textPrimary,
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 16,
  },
  // Info Cards
  infoCardsScroll: {
    marginTop: 24,
  },
  infoCard: {
    backgroundColor: theme.cardBg,
    padding: 20,
    borderRadius: 12,
    marginRight: 16,
    width: 270,
  },
  infoCardText: {
    color: theme.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },
  infoCardHighlight: {
    color: theme.primary,
  },
  // Divider
  divider: {
    height: 2,
    backgroundColor: theme.divider,
  },
  // Default Elements
  description: {
    color: theme.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
  },
  primaryBtn: {
    backgroundColor: theme.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    alignSelf: 'flex-start',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  // Discover
  discoverScroll: {
    paddingRight: 20,
  },
  discoverCard: {
    backgroundColor: theme.cardBg,
    borderRadius: 12,
    overflow: 'hidden',
    width: 260,
    marginRight: 16,
  },
  discoverImg: {
    width: '100%',
    height: 130,
  },
  discoverContent: {
    padding: 20,
  },
  discoverTitle: {
    color: theme.textPrimary,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  discoverDesc: {
    color: theme.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
});
