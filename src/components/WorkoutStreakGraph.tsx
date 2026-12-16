import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgGrad,
  Stop,
  Circle,
  G,
  Rect,
  Text as SvgText,
} from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import {
  DailyActivityRecord,
  buildStreakGraphSeries,
  getLocalDateKey,
  parseLocalDateKey,
} from '../services/streakService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PAD   = 32;                       // card side padding
const GW    = SCREEN_WIDTH - PAD * 2;  // graph width
const GH    = 110;                     // graph height
const PT    = 12;                      // padding top inside graph
const PB    = 24;                      // padding bottom (label zone)
const UH    = GH - PT - PB;           // usable vertical height

type TF = 'W' | 'M' | 'Y';

interface WorkoutStreakGraphProps {
  currentStreak?: number;
  totalWorkouts?: number;
  days?: Record<string, DailyActivityRecord>;
  todayKey?: string;
  graphHeight?: number;
}

export const WorkoutStreakGraph: React.FC<WorkoutStreakGraphProps> = ({
  currentStreak = 0,
  totalWorkouts = 0,
  days = {},
  todayKey,
  graphHeight = GH,
}) => {
  const gh = graphHeight;
  const uh = gh - PT - PB;
  const effectiveTodayKey = todayKey || getLocalDateKey();
  const todayDateObj = useMemo(() => parseLocalDateKey(effectiveTodayKey), [effectiveTodayKey]);
  const [tf, setTf] = useState<TF>('W');
  const [selected, setSelected] = useState<number>(() => todayDateObj.getDay());

  useEffect(() => {
    if (tf === 'W') {
      setSelected(todayDateObj.getDay());
    } else if (tf === 'M') {
      const dom = todayDateObj.getDate();
      setSelected(Math.min(3, Math.floor((dom - 1) / 7)));
    } else {
      setSelected(todayDateObj.getMonth());
    }
  }, [tf, todayDateObj]);

  const data = useMemo(
    () => buildStreakGraphSeries(days, tf, todayDateObj),
    [days, tf, todayDateObj]
  );

  const pts  = data.map((d, i) => ({
    x: data.length > 1 ? (i / (data.length - 1)) * GW : GW / 2,
    y: PT + uh * (1 - d.value),
    ...d,
  }));

  // Smooth bezier line path
  const linePath = pts.reduce((p, pt, i) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = pts[i - 1];
    const cx1  = prev.x + (pt.x - prev.x) * 0.4;
    const cx2  = pt.x  - (pt.x - prev.x) * 0.4;
    return `${p} C ${cx1} ${prev.y}, ${cx2} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const baseY   = PT + uh;
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${baseY} L ${pts[0].x} ${baseY} Z`;

  const selPt   = pts[selected] ?? pts[0];
  const pct     = Math.round((selPt.value ?? 0) * 100);
  const pctColor = pct >= 80 ? '#FF5E1E' : pct === 0 ? '#585860' : '#FFA875';

  const handleTf = (t: TF) => {
    setTf(t);
    if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {});
  };

  const handleNode = (i: number) => {
    setSelected(i);
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };

  return (
    <View style={styles.card}>
      {/* Header row */}
      <View style={styles.header}>
        {/* Streak pill */}
        <View style={styles.streakPill}>
          <Text style={styles.streakNum}>{currentStreak}</Text>
          <Text style={styles.streakLabel}> day streak</Text>
        </View>

        {/* Timeframe toggle */}
        <View style={styles.tfRow}>
          {(['W','M','Y'] as TF[]).map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.tfBtn, tf === t && styles.tfBtnActive]}
              onPress={() => handleTf(t)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tfTxt, tf === t && styles.tfTxtActive]}>
                {t === 'W' ? 'Week' : t === 'M' ? 'Month' : 'Year'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Selected day callout */}
      <View style={styles.callout}>
        <Text style={[styles.calloutPct, { color: pctColor }]}>{pct}%</Text>
        <Text style={styles.calloutLabel}>
          {selPt.detail}
          {'  ·  '}{selPt.label}
        </Text>
      </View>

      {/* Graph */}
      <Svg width={GW} height={gh} style={styles.svg}>
        <Defs>
          <SvgGrad id="fill" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%"   stopColor="#FF5E1E" stopOpacity="0.35" />
            <Stop offset="100%" stopColor="#FF5E1E" stopOpacity="0.00" />
          </SvgGrad>
        </Defs>

        {/* Area fill */}
        <Path d={areaPath} fill="url(#fill)" />

        {/* Line */}
        <Path
          d={linePath}
          fill="none"
          stroke="#FF5E1E"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Nodes + labels */}
        {pts.map((pt, i) => {
          const isSel = i === selected;
          const col   = pt.value >= 0.8 ? '#FF5E1E' : pt.value === 0 ? '#3A3A44' : '#34C759';
          return (
            <G key={i}>
              {/* Touch target */}
              <Rect
                x={pt.x - 18} y={0}
                width={36} height={gh}
                fill="transparent"
                onPress={() => handleNode(i)}
              />
              {/* Halo on selected */}
              {isSel && <Circle cx={pt.x} cy={pt.y} r={11} fill="rgba(255,94,30,0.2)" />}
              {/* Node */}
              <Circle
                cx={pt.x} cy={pt.y}
                r={isSel ? 5.5 : 3.5}
                fill={col}
                stroke={isSel ? '#FFF' : 'transparent'}
                strokeWidth={isSel ? 1.5 : 0}
              />
              {/* X-axis label */}
              <SvgText
                x={pt.x} y={gh - 4}
                textAnchor="middle"
                fontSize={isSel ? '9.5' : '8.5'}
                fontWeight={isSel ? '800' : '500'}
                fill={isSel ? '#FF5E1E' : '#585860'}
              >
                {tf === 'W' ? pt.label.split(' ')[0] : pt.label}
              </SvgText>
            </G>
          );
        })}
      </Svg>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerTxt}>{totalWorkouts} sessions total</Text>
        <View style={styles.legend}>
          <View style={[styles.dot, { backgroundColor: '#FF5E1E' }]} /><Text style={styles.legTxt}>Trained</Text>
          <View style={[styles.dot, { backgroundColor: '#34C759' }]} /><Text style={styles.legTxt}>Visited</Text>
          <View style={[styles.dot, { backgroundColor: '#3A3A44' }]} /><Text style={styles.legTxt}>Rest</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111115',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1E1E26',
    padding: 18,
    marginHorizontal: 16,
    marginBottom: 24,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  streakEmoji: { fontSize: 16, marginRight: 4 },
  streakNum:   { color: '#FF5E1E', fontSize: 22, fontWeight: '900' },
  streakLabel: { color: '#8E8E93', fontSize: 13, fontWeight: '600' },

  tfRow: {
    flexDirection: 'row',
    backgroundColor: '#0A0A0C',
    borderRadius: 10,
    padding: 3,
    gap: 2,
  },
  tfBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 7,
  },
  tfBtnActive: { backgroundColor: '#FF5E1E' },
  tfTxt:       { color: '#8E8E93', fontSize: 11, fontWeight: '700' },
  tfTxtActive: { color: '#000000', fontWeight: '900' },

  // Callout
  callout: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
    gap: 8,
  },
  calloutPct:   { fontSize: 28, fontWeight: '900' },
  calloutLabel: { color: '#8E8E93', fontSize: 12, fontWeight: '600', flex: 1 },

  // Graph
  svg: { alignSelf: 'center' },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#1A1A22',
  },
  footerTxt: { color: '#585860', fontSize: 11, fontWeight: '600' },
  legend:    { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot:       { width: 6, height: 6, borderRadius: 3 },
  legTxt:    { color: '#585860', fontSize: 10, fontWeight: '600' },
});

export default WorkoutStreakGraph;
