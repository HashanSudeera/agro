import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";

interface ScarecrowMascotProps {
  isSpeaking: boolean;
  compact?: boolean;
}

/**
 * Animated Agro Scarecrow mascot built directly from assets/Scarecrow.svg paths.
 * Uses standard Animated.View transforms over layered SVG viewBoxes so waving
 * and lip-sync run natively on Android, iOS, and Web without SVG prop bridge issues.
 */
export function ScarecrowMascot({
  isSpeaking,
  compact = false,
}: ScarecrowMascotProps) {
  const waveAngle = useSharedValue(0);
  const waveOffsetY = useSharedValue(0);
  const mouthScale = useSharedValue(0.18);
  const breatheY = useSharedValue(0);

  const svgWidth = compact ? 124 : 220;
  const svgHeight = compact ? 162 : 292;

  // Shoulder pivot (71.3, 145.1) relative to SVG center (103, 140.5)
  const shoulderDx = (71.3 - 103) * (svgWidth / 206);
  const shoulderDy = (145.1 - 140.5) * (svgHeight / 281);

  // Top-lip pivot (103, 103.1) relative to SVG center (103, 140.5)
  const mouthDy = (103.1 - 140.5) * (svgHeight / 281);

  // Greeting "Hi" wave animation on mount followed by subtle idle breathing
  useEffect(() => {
    waveAngle.value = withSequence(
      withTiming(-14, { duration: 220, easing: Easing.out(Easing.quad) }),
      withTiming(12, { duration: 220, easing: Easing.inOut(Easing.quad) }),
      withTiming(-12, { duration: 220, easing: Easing.inOut(Easing.quad) }),
      withTiming(10, { duration: 220, easing: Easing.inOut(Easing.quad) }),
      withTiming(-8, { duration: 220, easing: Easing.inOut(Easing.quad) }),
      withTiming(0, { duration: 280, easing: Easing.out(Easing.quad) }),
      withRepeat(
        withSequence(
          withTiming(-5, { duration: 1600, easing: Easing.inOut(Easing.sin) }),
          withTiming(3, { duration: 1600, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      )
    );

    waveOffsetY.value = withSequence(
      withTiming(-4, { duration: 220 }),
      withTiming(2, { duration: 220 }),
      withTiming(-4, { duration: 220 }),
      withTiming(2, { duration: 220 }),
      withTiming(0, { duration: 280 })
    );

    breatheY.value = withRepeat(
      withSequence(
        withTiming(-2.5, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        withTiming(1.5, { duration: 1400, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );

    return () => {
      cancelAnimation(waveAngle);
      cancelAnimation(waveOffsetY);
      cancelAnimation(breatheY);
    };
  }, [waveAngle, waveOffsetY, breatheY]);

  // Lip-sync mouth animation synced to isSpeaking
  useEffect(() => {
    if (isSpeaking) {
      mouthScale.value = withRepeat(
        withSequence(
          withTiming(1.0, { duration: 130, easing: Easing.out(Easing.quad) }),
          withTiming(0.28, { duration: 110, easing: Easing.inOut(Easing.quad) }),
          withTiming(0.88, { duration: 120, easing: Easing.out(Easing.quad) }),
          withTiming(0.22, { duration: 110, easing: Easing.inOut(Easing.quad) })
        ),
        -1,
        false
      );
    } else {
      cancelAnimation(mouthScale);
      mouthScale.value = withTiming(0.18, { duration: 150 });
    }

    return () => {
      cancelAnimation(mouthScale);
    };
  }, [isSpeaking, mouthScale]);

  const wavingArmStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: shoulderDx },
      { translateY: shoulderDy + waveOffsetY.value },
      { rotate: `${waveAngle.value}deg` },
      { translateX: -shoulderDx },
      { translateY: -shoulderDy },
    ],
  }));

  const mouthStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: mouthDy },
      { scaleY: mouthScale.value },
      { translateY: -mouthDy },
    ],
  }));

  const breatheStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: breatheY.value }],
  }));

  return (
    <View
      className={
        compact
          ? "items-center justify-center"
          : "w-full items-center justify-center"
      }
    >
      <View
        className={
          compact
            ? "w-32 h-36 rounded-2xl bg-agro-surface/85 items-center justify-center overflow-hidden"
            : "w-64 h-72 rounded-full bg-agro-surface/85 items-center justify-center"
        }
      >
        <Animated.View
          style={[{ width: svgWidth, height: svgHeight }, breatheStyle]}
        >
          {/* Layer 1: Animated raised left arm + straw cuff + waving white hand */}
          <Animated.View style={[StyleSheet.absoluteFill, wavingArmStyle]}>
            <Svg
              width={svgWidth}
              height={svgHeight}
              viewBox="0 0 206 281"
              fill="none"
            >
              <Path
                d="M71.3076 145.084L36.446 114.976L71.3076 145.084Z"
                fill="black"
                strokeWidth={8.71538}
                strokeLinecap="round"
                stroke="#8C6239"
              />
              <Path
                d="M41.2 121.315L33.2769 126.068L41.2 121.315ZM38.0307 118.145L30.1077 118.938L38.0307 118.145ZM44.3692 119.73L38.0307 129.238L44.3692 119.73Z"
                fill="black"
                strokeWidth={2.37692}
                strokeLinecap="round"
                stroke="#F4C95D"
              />
              <Path
                d="M34.8615 111.807C26.9384 116.561 17.4307 110.222 15.8461 100.715C14.2615 92.7915 20.5999 88.0377 25.3538 92.7915C22.1845 84.8685 28.523 80.1146 33.2768 88.0377C33.2768 80.1146 41.1999 80.1146 41.1999 89.6223C44.3692 83.2838 52.2922 88.0377 45.9538 97.5454C50.7076 95.9608 53.8768 102.299 45.9538 107.053C42.7845 110.222 38.823 112.599 34.8615 111.807Z"
                fill="white"
                strokeWidth={1.98077}
                strokeLinejoin="round"
                stroke="#2D2926"
              />
            </Svg>
          </Animated.View>

          {/* Layer 2: Static Scarecrow body, head, glasses & straw hat */}
          <Svg
            width={svgWidth}
            height={svgHeight}
            viewBox="0 0 206 281"
            fill="none"
            style={StyleSheet.absoluteFill}
          >
            {/* Ground shadow */}
            <Path
              opacity={0.65}
              d="M45.9539 256.007C45.9539 261.254 72.2254 265.515 104.585 265.515C136.944 265.515 163.215 261.254 163.215 256.007C163.215 250.759 136.944 246.499 104.585 246.499C72.2254 246.499 45.9539 250.759 45.9539 256.007Z"
              fill="#D4CCA0"
            />

            {/* Right arm on hip */}
            <Path
              d="M137.862 141.915L163.215 160.93L147.369 179.945"
              strokeWidth={8.71538}
              strokeLinecap="round"
              strokeLinejoin="round"
              stroke="#8C6239"
            />
            <Path
              d="M155.292 170.438L164.8 175.192L155.292 170.438ZM152.123 175.192L160.046 183.115L152.123 175.192Z"
              fill="black"
              strokeWidth={2.37692}
              strokeLinecap="round"
              stroke="#F4C95D"
            />
            <Path
              d="M132.315 181.53C132.315 188.089 137.641 193.415 144.2 193.415C150.759 193.415 156.085 188.089 156.085 181.53C156.085 174.971 150.759 169.645 144.2 169.645C137.641 169.645 132.315 174.971 132.315 181.53Z"
              fill="white"
              strokeWidth={1.98077}
              stroke="#2D2926"
            />

            {/* Legs & straw cuffs */}
            <Path
              d="M87.1538 208.468L83.9846 232.238L87.1538 208.468Z"
              fill="black"
              strokeWidth={8.71538}
              strokeLinecap="round"
              stroke="#8C6239"
            />
            <Path
              d="M123.6 208.468L126.769 232.238L123.6 208.468Z"
              fill="black"
              strokeWidth={8.71538}
              strokeLinecap="round"
              stroke="#8C6239"
            />
            <Path
              d="M79.2308 214.807L72.8923 221.145L79.2308 214.807ZM88.7385 214.807L93.4923 221.938L88.7385 214.807ZM118.846 214.807L114.092 221.938L118.846 214.807ZM128.354 214.807L134.692 221.145L128.354 214.807Z"
              fill="black"
              strokeWidth={2.37692}
              strokeLinecap="round"
              stroke="#F4C95D"
            />

            {/* Shoes */}
            <Path
              d="M61.8 243.33C61.8 230.653 90.3231 229.068 95.077 240.161V251.253C80.8154 252.838 61.8 252.838 61.8 243.33Z"
              fill="#D9383A"
              strokeWidth={1.98077}
              stroke="#2D2926"
            />
            <Path
              d="M61.8 243.33C61.8 235.407 76.0616 233.822 80.8154 241.745L79.2308 250.461C69.7231 251.253 61.8 249.668 61.8 243.33Z"
              fill="#FBF5DD"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />
            <Path
              d="M63.3847 248.084H93.4924C94.3669 248.084 95.077 248.794 95.077 249.668V250.461C95.077 251.335 94.3669 252.045 93.4924 252.045H63.3847C62.5101 252.045 61.8 251.335 61.8 250.461V249.668C61.8 248.794 62.5101 248.084 63.3847 248.084Z"
              fill="white"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />
            <Path
              d="M114.092 240.161C118.846 229.068 147.369 230.653 147.369 243.33C147.369 252.838 128.354 252.838 114.092 251.253V240.161Z"
              fill="#D9383A"
              strokeWidth={1.98077}
              stroke="#2D2926"
            />
            <Path
              d="M128.354 241.745C133.108 233.822 147.369 235.407 147.369 243.33C147.369 249.668 139.446 251.253 129.938 250.461L128.354 241.745Z"
              fill="#FBF5DD"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />
            <Path
              d="M115.677 248.084H145.785C146.659 248.084 147.369 248.794 147.369 249.668V250.461C147.369 251.335 146.659 252.045 145.785 252.045H115.677C114.802 252.045 114.092 251.335 114.092 250.461V249.668C114.092 248.794 114.802 248.084 115.677 248.084Z"
              fill="white"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />

            {/* Yellow collar & blue overalls */}
            <Path
              d="M77.6463 127.653L66.554 138.745L80.8155 137.161L76.0616 148.253L90.3232 140.33L98.2463 149.838L106.169 140.33L115.677 149.838L122.015 138.745L136.277 143.499L128.354 127.653H77.6463Z"
              fill="#F4C95D"
              strokeWidth={1.58462}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M74.4769 141.915H131.523L137.862 192.622C139.446 206.884 131.523 213.222 115.677 213.222L110.923 202.13H95.0769L90.3231 213.222C74.4769 213.222 66.5538 206.884 68.1385 192.622L74.4769 141.915Z"
              fill="#4B79A1"
              strokeWidth={1.98077}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M80.0232 129.238H86.3616C87.6744 129.238 88.7385 130.302 88.7385 131.615V147.461C88.7385 148.774 87.6744 149.838 86.3616 149.838H80.0232C78.7104 149.838 77.6462 148.774 77.6462 147.461V131.615C77.6462 130.302 78.7104 129.238 80.0232 129.238Z"
              fill="#4B79A1"
              strokeWidth={1.74308}
              stroke="#2D2926"
            />
            <Path
              d="M119.638 129.238H125.977C127.29 129.238 128.354 130.302 128.354 131.615V147.461C128.354 148.774 127.29 149.838 125.977 149.838H119.638C118.326 149.838 117.261 148.774 117.261 147.461V131.615C117.261 130.302 118.326 129.238 119.638 129.238Z"
              fill="#4B79A1"
              strokeWidth={1.74308}
              stroke="#2D2926"
            />
            <Path
              d="M80.4192 144.292C80.4192 145.822 81.6618 147.065 83.1923 147.065C84.7228 147.065 85.9653 145.822 85.9653 144.292C85.9653 142.761 84.7228 141.518 83.1923 141.518C81.6618 141.518 80.4192 142.761 80.4192 144.292Z"
              fill="#E7E1B1"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />
            <Path
              d="M120.035 144.292C120.035 145.822 121.277 147.065 122.808 147.065C124.338 147.065 125.581 145.822 125.581 144.292C125.581 142.761 124.338 141.518 122.808 141.518C121.277 141.518 120.035 142.761 120.035 144.292Z"
              fill="#E7E1B1"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />
            <Path
              d="M72.1067 161.762L79.0817 160.279C80.3649 160.007 81.6281 160.827 81.9008 162.11L84.2071 172.96C84.48 174.244 83.6603 175.506 82.3763 175.779L75.4013 177.262C74.1181 177.535 72.8549 176.714 72.5822 175.431L70.2759 164.581C70.003 163.297 70.8227 162.035 72.1067 161.762Z"
              fill="#B5654D"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M123.281 177.446L132.506 179.746C133.78 180.064 134.555 181.354 134.238 182.628L131.554 193.39C131.237 194.664 129.947 195.439 128.673 195.122L119.448 192.822C118.174 192.504 117.399 191.214 117.716 189.94L120.4 179.177C120.717 177.905 122.008 177.129 123.281 177.446Z"
              fill="#365978"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M103 157.761C96.6615 151.422 90.323 148.253 90.323 143.499C96.6615 143.499 101.415 148.253 103 154.592C104.585 148.253 109.338 143.499 115.677 143.499C115.677 148.253 109.338 151.422 103 157.761Z"
              fill="#5EA83A"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M88.7385 154.592H117.262L115.677 168.853C115.677 175.192 90.3231 175.192 90.3231 168.853L88.7385 154.592Z"
              fill="#5D8BB3"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />

            {/* Side straw hair & face */}
            <Path
              d="M58.6308 81.6992L45.9539 88.0377L57.0462 92.7915L49.1231 100.715L61.8 99.13L58.6308 81.6992Z"
              fill="#F4C95D"
              strokeWidth={1.58462}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M147.369 81.6992L160.046 88.0377L148.954 92.7915L156.877 100.715L144.2 99.13L147.369 81.6992Z"
              fill="#F4C95D"
              strokeWidth={1.58462}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M66.554 94.3762C66.554 112.742 82.8849 127.653 103 127.653C123.115 127.653 139.446 112.742 139.446 94.3762C139.446 76.0101 123.115 61.0992 103 61.0992C82.8849 61.0992 66.554 76.0101 66.554 94.3762Z"
              fill="#DFC092"
              strokeWidth={1.98077}
              stroke="#2D2926"
            />
            <Path
              d="M103 62.6839V76.9454V62.6839ZM99.0386 67.4377H106.962H99.0386ZM99.0386 72.1915H106.962H99.0386Z"
              fill="black"
              strokeWidth={1.42615}
              strokeLinecap="round"
              stroke="#7A5638"
            />
            <Path
              opacity={0.75}
              d="M71.3076 97.5454C71.3076 99.5132 74.1478 101.111 77.6461 101.111C81.1444 101.111 83.9845 99.5132 83.9845 97.5454C83.9845 95.5776 81.1444 93.98 77.6461 93.98C74.1478 93.98 71.3076 95.5776 71.3076 97.5454Z"
              fill="#E88B84"
            />
            <Path
              opacity={0.75}
              d="M122.015 97.5454C122.015 99.5132 124.856 101.111 128.354 101.111C131.852 101.111 134.692 99.5132 134.692 97.5454C134.692 95.5776 131.852 93.98 128.354 93.98C124.856 93.98 122.015 95.5776 122.015 97.5454Z"
              fill="#E88B84"
            />

            {/* Eyes & glasses */}
            <Path
              d="M81.6077 84.8685C81.6077 89.2413 84.4478 92.7915 87.9461 92.7915C91.4444 92.7915 94.2846 89.2413 94.2846 84.8685C94.2846 80.4956 91.4444 76.9454 87.9461 76.9454C84.4478 76.9454 81.6077 80.4956 81.6077 84.8685Z"
              fill="white"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M86.2031 84.8685C86.2031 86.7051 87.6942 88.1962 89.5308 88.1962C91.3674 88.1962 92.8585 86.7051 92.8585 84.8685C92.8585 83.0319 91.3674 81.5408 89.5308 81.5408C87.6942 81.5408 86.2031 83.0319 86.2031 84.8685Z"
              fill="#2D2926"
            />
            <Path
              d="M89.5308 83.2838C89.5308 83.9398 90.0633 84.4723 90.7192 84.4723C91.3752 84.4723 91.9077 83.9398 91.9077 83.2838C91.9077 82.6279 91.3752 82.0954 90.7192 82.0954C90.0633 82.0954 89.5308 82.6279 89.5308 83.2838Z"
              fill="white"
            />
            <Path
              d="M111.715 84.8685C111.715 89.2413 114.556 92.7915 118.054 92.7915C121.552 92.7915 124.392 89.2413 124.392 84.8685C124.392 80.4956 121.552 76.9454 118.054 76.9454C114.556 76.9454 111.715 80.4956 111.715 84.8685Z"
              fill="white"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M113.142 84.8685C113.142 86.7051 114.633 88.1962 116.469 88.1962C118.306 88.1962 119.797 86.7051 119.797 84.8685C119.797 83.0319 118.306 81.5408 116.469 81.5408C114.633 81.5408 113.142 83.0319 113.142 84.8685Z"
              fill="#2D2926"
            />
            <Path
              d="M116.469 83.2838C116.469 83.9398 117.002 84.4723 117.658 84.4723C118.314 84.4723 118.846 83.9398 118.846 83.2838C118.846 82.6279 118.314 82.0954 117.658 82.0954C117.002 82.0954 116.469 82.6279 116.469 83.2838Z"
              fill="white"
            />
            <Path
              d="M75.2693 84.8685C75.2693 91.865 80.9496 97.5454 87.9462 97.5454C94.9428 97.5454 100.623 91.865 100.623 84.8685C100.623 77.8719 94.9428 72.1915 87.9462 72.1915C80.9496 72.1915 75.2693 77.8719 75.2693 84.8685Z"
              fill="#B8DFD0"
              fillOpacity={0.28}
              strokeWidth={2.37692}
              stroke="#2D2926"
            />
            <Path
              d="M105.377 84.8685C105.377 91.865 111.057 97.5454 118.054 97.5454C125.05 97.5454 130.731 91.865 130.731 84.8685C130.731 77.8719 125.05 72.1915 118.054 72.1915C111.057 72.1915 105.377 77.8719 105.377 84.8685Z"
              fill="#B8DFD0"
              fillOpacity={0.28}
              strokeWidth={2.37692}
              stroke="#2D2926"
            />
            <Path
              d="M100.623 84.8685C102.208 82.7556 103.792 82.7556 105.377 84.8685"
              strokeWidth={2.37692}
              strokeLinecap="round"
              stroke="#2D2926"
            />

            {/* Straw hat, sprout & little bird */}
            <Path
              d="M49.123 70.6069C69.723 56.3454 136.277 56.3454 156.877 70.6069C161.631 75.3608 153.708 80.1146 141.031 75.3608C123.6 69.0223 82.3999 69.0223 64.9691 75.3608C52.2922 80.1146 44.3691 75.3608 49.123 70.6069Z"
              fill="#C69C6D"
              strokeWidth={1.98077}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M69.7231 64.2685L77.6462 37.33C80.8155 30.9915 125.185 30.9915 128.354 37.33L136.277 64.2685H69.7231Z"
              fill="#B68B59"
              strokeWidth={1.98077}
              strokeLinejoin="round"
              stroke="#2D2926"
            />
            <Path
              d="M74.4769 53.1761H131.523C132.398 53.1761 133.108 53.8862 133.108 54.7608V59.5146C133.108 60.3892 132.398 61.0992 131.523 61.0992H74.4769C73.6024 61.0992 72.8923 60.3892 72.8923 59.5146V54.7608C72.8923 53.8862 73.6024 53.1761 74.4769 53.1761Z"
              fill="#8C6239"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />
            <Path
              d="M114.092 40.4992H122.016C122.89 40.4992 123.6 41.2093 123.6 42.0839V48.4223C123.6 49.2969 122.89 50.0069 122.016 50.0069H114.092C113.218 50.0069 112.508 49.2969 112.508 48.4223V42.0839C112.508 41.2093 113.218 40.4992 114.092 40.4992Z"
              fill="#7A5638"
              strokeWidth={1.26769}
              stroke="#2D2926"
            />
            <Path
              d="M112.508 32.5762C107.754 23.0685 104.585 16.73 109.338 13.5608C114.092 15.1454 115.677 23.0685 114.092 32.5762H112.508Z"
              fill="#5EA83A"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M114.092 32.5762C118.846 24.6531 125.185 21.4838 128.354 24.6531C126.769 29.4069 118.846 30.9915 114.092 32.5762Z"
              fill="#7AC74F"
              strokeWidth={1.42615}
              stroke="#2D2926"
            />
            <Path
              d="M75.2693 48.4223C75.2693 52.3579 79.1745 55.5531 83.9847 55.5531C88.7948 55.5531 92.7001 52.3579 92.7001 48.4223C92.7001 44.4867 88.7948 41.2915 83.9847 41.2915C79.1745 41.2915 75.2693 44.4867 75.2693 48.4223Z"
              fill="#D98A4E"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />
            <Path
              d="M74.4768 40.4992C74.4768 43.9975 77.317 46.8377 80.8153 46.8377C84.3136 46.8377 87.1537 43.9975 87.1537 40.4992C87.1537 37.0009 84.3136 34.1608 80.8153 34.1608C77.317 34.1608 74.4768 37.0009 74.4768 40.4992Z"
              fill="#E6A972"
              strokeWidth={1.58462}
              stroke="#2D2926"
            />
            <Path
              d="M77.1707 39.7069C77.1707 40.4066 77.7387 40.9746 78.4383 40.9746C79.138 40.9746 79.706 40.4066 79.706 39.7069C79.706 39.0073 79.138 38.4392 78.4383 38.4392C77.7387 38.4392 77.1707 39.0073 77.1707 39.7069Z"
              fill="#2D2926"
            />
            <Path
              d="M74.477 41.2915L69.7231 42.8761L74.477 44.4608V41.2915Z"
              fill="#F4C95D"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />
            <Path
              d="M91.9077 46.8377L97.4539 43.6685L95.0769 50.0069L91.9077 46.8377Z"
              fill="#8C6239"
              strokeWidth={1.18846}
              stroke="#2D2926"
            />
          </Svg>

          {/* Layer 3: Animated mouth / lips for talking lip-sync */}
          <Animated.View style={[StyleSheet.absoluteFill, mouthStyle]}>
            <Svg
              width={svgWidth}
              height={svgHeight}
              viewBox="0 0 206 281"
              fill="none"
            >
              <Path
                d="M87.1538 103.092C95.0769 99.9223 110.923 99.9223 118.846 103.092C116.469 115.768 109.338 120.522 103 120.522C96.6615 120.522 89.5307 115.768 87.1538 103.092Z"
                fill="#782222"
                strokeWidth={1.58462}
                stroke="#2D2926"
              />
              <Path
                d="M95.8691 114.976C95.8691 117.163 99.0643 118.938 103 118.938C106.935 118.938 110.131 117.163 110.131 114.976C110.131 112.79 106.935 111.015 103 111.015C99.0643 111.015 95.8691 112.79 95.8691 114.976Z"
                fill="#E36D6D"
              />
              <Path
                d="M87.1538 103.092C95.0769 106.261 110.923 106.261 118.846 103.092"
                strokeWidth={1.58462}
                strokeLinecap="round"
                stroke="#2D2926"
              />
            </Svg>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}
