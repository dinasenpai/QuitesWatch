import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from './LandingScreen.styles';

const { height } = Dimensions.get('window');

function ScanLine() {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, { toValue: height, duration: 8000, useNativeDriver: true })
    );
    loop.start();
    return () => loop.stop();
  }, [anim]);
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.scanLine, { transform: [{ translateY: anim }] }]}
    />
  );
}

export default function LandingScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060F0F" />
      <ScanLine />

      {/* Glow blobs */}
      <View style={[styles.glowBlob, styles.glowTopRight]} pointerEvents="none" />
      <View style={[styles.glowBlob, styles.glowBottomLeft]} pointerEvents="none" />

      {/* Top HUD bar */}
      <View style={styles.topBar}>
        <View style={styles.topBarLeft}>
          <View style={styles.topBarLine} />
          <Text style={styles.sysLog}>SYS_LOG: ONBOARDING_01</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.replace('LoginScreen')}>
          <Text style={styles.skipText}>SKIP</Text>
        </TouchableOpacity>
      </View>

      {/* Illustration frame */}
      <View style={styles.illustrationWrapper}>
        <View style={styles.illustrationFrame}>
          {/* Corner brackets */}
          <View style={[styles.corner, styles.cornerTL]} />
          <View style={[styles.corner, styles.cornerTR]} />
          <View style={[styles.corner, styles.cornerBL]} />
          <View style={[styles.corner, styles.cornerBR]} />

          {/* Inner content */}
          <View style={styles.illustrationInner}>
            <Icon name="person_pin" size={160} color="rgba(45,212,191,0.8)" />
            {/* Floating dots */}
            <View style={[styles.floatDot, { top: 24, left: 24, width: 8, height: 8 }]} />
            <View style={[styles.floatDot, { top: '25%', right: '25%', width: 4, height: 4, opacity: 0.5 }]} />
            <View style={[styles.floatDot, { bottom: '33%', left: '50%', width: 4, height: 4, opacity: 0.5 }]} />
          </View>
        </View>
      </View>

      {/* Bottom content */}
      <View style={styles.bottomContent}>
        {/* Step indicator */}
        <View style={styles.stepRow}>
          <Text style={styles.stepNum}>01</Text>
          <View style={styles.stepLine} />
        </View>

        <Text style={styles.headline}>
          Built for women.{'\n'}
          <Text style={styles.headlineAccent}>Verified for safety.</Text>
        </Text>

        <Text style={styles.body}>
          We verify every user via Aadhaar to keep this space female-only and trusted.
        </Text>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('LoginScreen')}
        >
          <Text style={styles.ctaText}>GET STARTED</Text>
          <Icon name="arrow_forward" size={20} color="#000" />
        </TouchableOpacity>

        {/* Progress dots */}
        <View style={styles.dotsRow}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      {/* Bottom-left debug coords */}
      <View style={styles.coordsTag} pointerEvents="none">
        <Text style={styles.coordsText}>LOC: 28.6139° N, 77.2090° E{'\n'}STN: ACTIVE_NODE_7</Text>
      </View>
    </View>
  );
}
