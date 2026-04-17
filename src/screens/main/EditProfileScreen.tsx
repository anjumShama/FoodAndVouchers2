import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import Colors from '../../constants/Colors';

const EditProfileScreen = ({ navigation }: any) => {
  const nav = useNavigation<any>();
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={Colors.secondary}
        barStyle="dark-content"
      />

      {/* Header */}
      <View style={styles.topSection}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text>{'‹'}</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Profile
          </Text>

          <View style={styles.icons}>
            <TouchableOpacity onPress={() => nav.navigate('Favorite')}>
              <Text style={styles.icon}>🛒</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => nav.navigate('Profile')}>
              <Text style={styles.icon}>👩</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            👤
          </Text>
        </View>

        <TouchableOpacity
          style={styles.plusBtn}
        >
          <Text style={styles.plusText}>
            +
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 90,
        }}
      >
        {/* Inputs */}
        <View style={styles.form}>
          <Text style={styles.label}>
            Full Name
          </Text>
          <TextInput
            placeholder="e.g. Joe black"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>
            E-mail
          </Text>
          <TextInput
            placeholder="e.g. joeblack@domain.com"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>
            Mobile Phone
          </Text>
          <TextInput
            placeholder="(63) 923 123 21312"
            placeholderTextColor="#999"
            style={styles.input}
          />

          <Text style={styles.label}>
            Gender
          </Text>
          <TextInput
            placeholder="(63) 923 123 21312"
            placeholderTextColor="#999"
            style={styles.input}
          />

          {/* Button */}
          <TouchableOpacity
            style={styles.updateBtn}
            onPress={() =>
              nav.navigate(
                'Popup',
              )
            }
          >
            <Text
              style={
                styles.updateText
              }
            >
              Update Profile
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Nav */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeBtn}
          onPress={() =>
            nav.navigate(
              'Home',
            )
          }
        >
          <Text style={styles.activeText}>
            🏠 Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => nav.navigate('Order')}>
          <Text style={styles.nav}>🛍️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('About')}>
          <Text style={styles.nav}>💬</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => nav.navigate('Profile')}>
          <Text style={styles.nav}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EFEFEF',
  },

  topSection: {
    height: 110,
    backgroundColor: Colors.secondary,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },

  backBtn: {
    width: 34,
    height: 34,
    backgroundColor: '#FFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    marginLeft: 10,
    flex: 1,
    fontWeight: '700',
  },

  icons: {
    flexDirection: 'row',
    gap: 10,
  },

  icon: {
    fontSize: 22,
  },

  avatarWrap: {
    alignItems: 'center',
    marginTop: -35,
    marginBottom: 10,
  },

  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#B9BDC7',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFF',
  },

  avatarText: {
    fontSize: 42,
    color: '#FFF',
  },

  plusBtn: {
    position: 'absolute',
    right: 140,
    bottom: 2,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F39C12',
    justifyContent: 'center',
    alignItems: 'center',
  },

  plusText: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: '700',
  },

  form: {
    paddingHorizontal: 18,
    marginTop: 8,
  },

  label: {
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    height: 52,
    backgroundColor: '#FFF',
    borderRadius: 26,
    paddingHorizontal: 18,
    fontSize: 14,
  },

  updateBtn: {
    marginTop: 28,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },

  updateText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
  },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 72,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
  },

  activeBtn: {
    backgroundColor: Colors.secondary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
  },

  activeText: {
    fontWeight: '700',
  },

  nav: {
    fontSize: 22,
  },
});