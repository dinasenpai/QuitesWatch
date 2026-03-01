import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from './SplashScreen.styles';

const { height } = Dimensions.get('window');

const CITY_BARS = [
  { w: 32, h: 128 }, { w: 48, h: 192 }, { w: 40, h: 96 },
  { w: 56, h: 224 }, { w: 24, h: 160 }, { w: 64, h: 144 },
  { w: 36, h: 208 }, { w: 44, h: 112 },
];

function PulseRing({ delay }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim, delay]);

  const scale = anim.interpolate({ inputRange: [0, 1], outputRange: [0.33, 2] });
  const opacity = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0.5, 0] });

  return (
    <Animated.View style={[styles.pulseRing, { transform: [{ scale }], opacity }]} />
  );
}

function ScanLine() {
  const anim = useRef(new Animated.Value(-100)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(anim, {
        toValue: height,
        duration: 8000,
        useNativeDriver: true,
      })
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

export default function SplashScreen({ navigation }) {
  const progressAnim = useRef(new Animated.Value(0)).current;
  const iconPulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Progress bar animation
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2800,
      useNativeDriver: false,
    }).start();

    // Red dot pulse
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(iconPulse, { toValue: 0.3, duration: 600, useNativeDriver: true }),
        Animated.timing(iconPulse, { toValue: 1, duration: 600, useNativeDriver: true }),
      ])
    );
    pulse.start();

    // Navigate to LandingScreen after 3s
    const timer = setTimeout(() => navigation.replace('LandingScreen'), 3000);
    return () => { clearTimeout(timer); pulse.stop(); };
  }, [navigation, progressAnim, iconPulse]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D2B2B" />

      {/* Grid overlay — drawn with border lines via absolute boxes */}
      <View style={styles.gridOverlay} pointerEvents="none" />

      {/* Scanline */}
      <ScanLine />

      {/* City silhouette */}
      <View style={styles.cityRow} pointerEvents="none">
        {CITY_BARS.map((bar, i) => (
          <View key={i} style={[styles.cityBar, { width: bar.w, height: bar.h }]} />
        ))}
      </View>

      {/* Center content */}
      <View style={styles.center}>

        {/* Pulse rings behind icon */}
        <View style={styles.ringsContainer} pointerEvents="none">
          <PulseRing delay={0} />
          <PulseRing delay={1000} />
          <PulseRing delay={2000} />
        </View>

        {/* Icon card */}
        <View style={styles.iconCard}>
          <Icon name="visibility" size={56} color="#0D2B2B" />
          <Animated.View style={[styles.redDot, { opacity: iconPulse }]} />
        </View>

        {/* Title */}
        <Text style={styles.title}>QUIET'S WATCH</Text>
        <Text style={styles.tagline}>YOU ARE NEVER ALONE.</Text>

        {/* HUD tiles */}
        <View style={styles.hudRow}>
          <View style={styles.hudTile}>
            <View style={styles.hudDot} />
            <View>
              <Text style={styles.hudLabel}>System Status</Text>
              <Text style={styles.hudValue}>OPTIMAL</Text>
            </View>
          </View>
          <View style={styles.hudTile}>
            <Icon name="wifi" size={14} color="rgba(0,255,194,0.6)" />
            <View>
              <Text style={styles.hudLabel}>Grid Link</Text>
              <Text style={styles.hudValue}>SECURE</Text>
            </View>
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.progressText}>INITIALISING WATCH PROTOCOL...</Text>
      </View>

      {/* Bottom node tag */}
      <View style={styles.bottomTag}>
        <Text style={styles.bottomTagText}>ENCRYPTED END-TO-END // NODE: 042-S</Text>
      </View>
    </View>
  );
}
