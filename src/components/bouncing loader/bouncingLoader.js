import React, {useRef, useEffect} from 'react';
import {View, Animated, StyleSheet} from 'react-native';

const BouncingDotsLoader = ({size = 8, spacing = 0, bounceHeight = 10}) => {
  // Create animated values for the dots
  const bounceAnim1 = useRef(new Animated.Value(0)).current;
  const bounceAnim2 = useRef(new Animated.Value(0)).current;
  const bounceAnim3 = useRef(new Animated.Value(0)).current;

  // Define the bouncing animation
  const bounceAnimation = animation => {
    return Animated.sequence([
      Animated.timing(animation, {
        toValue: -bounceHeight, // Bounce height
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(animation, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]);
  };

  useEffect(() => {
    // Start bouncing animations with different delays and loop them
    Animated.loop(
      Animated.stagger(400, [
        bounceAnimation(bounceAnim1),
        bounceAnimation(bounceAnim2),
        bounceAnimation(bounceAnim3),
      ]),
    ).start();
  }, [bounceAnim1, bounceAnim2, bounceAnim3]);

  return (
    <View
      style={[
        styles.container,
        {justifyContent: 'space-between', marginHorizontal: spacing},
      ]}>
      <Animated.View
        style={[
          styles.dot,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{translateY: bounceAnim1}],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{translateY: bounceAnim2}],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.dot,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            transform: [{translateY: bounceAnim3}],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    backgroundColor: '#ffff',
    marginHorizontal: 5,
  },
});

export default BouncingDotsLoader;
