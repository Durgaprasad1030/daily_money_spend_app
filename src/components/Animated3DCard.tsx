import React from 'react';
import { View, StyleSheet, Pressable, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Card, useTheme } from 'react-native-paper';

interface Props {
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  style?: ViewStyle;
}

export const Animated3DCard = ({ frontContent, backContent, style }: Props) => {
  const theme = useTheme();
  const isFlipped = useSharedValue(0);

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [0, 1], [0, 180]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spinValue}deg` },
      ],
      zIndex: isFlipped.value === 1 ? 0 : 1,
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    const spinValue = interpolate(isFlipped.value, [0, 1], [180, 360]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${spinValue}deg` },
      ],
      zIndex: isFlipped.value === 1 ? 1 : 0,
      opacity: interpolate(isFlipped.value, [0, 0.5, 1], [0, 0, 1], Extrapolate.CLAMP)
    };
  });

  const handlePress = () => {
    isFlipped.value = withSpring(isFlipped.value === 0 ? 1 : 0, {
      damping: 15,
      stiffness: 100,
    });
  };

  return (
    <Pressable onPress={handlePress} style={[styles.container, style]}>
      <Animated.View style={[styles.cardContainer, frontAnimatedStyle, { backgroundColor: theme.colors.surface }]}>
        {frontContent}
      </Animated.View>
      <Animated.View style={[styles.cardContainer, styles.backCard, backAnimatedStyle, { backgroundColor: theme.colors.surfaceVariant }]}>
        {backContent}
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  cardContainer: {
    backfaceVisibility: 'hidden',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backCard: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
