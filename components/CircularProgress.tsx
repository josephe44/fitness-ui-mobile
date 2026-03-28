import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';

interface CircularProgressProps {
  size: number;
  strokeWidth: number;
  progress: number; // 0 to 100
  color: string;
  backgroundColor: string;
  label?: string;
}

function getArcPath(x: number, y: number, radius: number, startAngle: number, endAngle: number) {
  const startAngleRad = (startAngle * Math.PI) / 180;
  const endAngleRad = (endAngle * Math.PI) / 180;

  const startX = x + radius * Math.cos(startAngleRad);
  const startY = y + radius * Math.sin(startAngleRad);
  const endX = x + radius * Math.cos(endAngleRad);
  const endY = y + radius * Math.sin(endAngleRad);

  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
  const sweepFlag = 1;

  return `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} ${sweepFlag} ${endX} ${endY}`;
}

export default function CircularProgress({
  size,
  strokeWidth,
  progress,
  color,
  backgroundColor,
  label,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  // Arc spans from 135 degrees to 405 degrees (270 degree span)
  const d = getArcPath(size / 2, size / 2, radius, 135, 405);
  const arcLength = (270 / 360) * 2 * Math.PI * radius;
  const strokeDashoffset = arcLength - (progress / 100) * arcLength;

  return (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Svg width={size} height={size}>
        <Defs>
          <SvgLinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#9ACD32" stopOpacity="1" />
            <Stop offset="1" stopColor="#E0FF00" stopOpacity="1" />
          </SvgLinearGradient>
        </Defs>

        {/* Background Arc (Tick Marks) */}
        <Path
          d={d}
          stroke={backgroundColor}
          strokeWidth={strokeWidth * 0.4} // make ticks thinner than main stroke
          strokeDasharray="2 12" // 2 length dash, 12 gap
          fill="none"
        />

        {/* Progress Arc (Solid) */}
        <Path
          d={d}
          stroke="url(#grad)" // apply a gradient, similar to design
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={arcLength}
          strokeDashoffset={strokeDashoffset}
          fill="none"
        />
      </Svg>
      <View style={[StyleSheet.absoluteFillObject, styles.labelContainer]}>
        <Text style={[styles.labelText, { fontSize: size * 0.2, color: '#D4FF00' }]}>{progress}%</Text>
        {label && <Text style={[styles.subLabelText, { fontSize: size * 0.08 }]}>{label}</Text>}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  labelContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelText: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subLabelText: {
    color: '#999',
    fontSize: 12,
  },
});

