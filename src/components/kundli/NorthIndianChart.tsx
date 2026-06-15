import React from "react";
import { Dimensions, View } from "react-native";
import Svg, { Line, Rect, Text as SvgText } from "react-native-svg";

import { Colors } from "../../constants/colors";
import type { PlanetKey } from "../../utils/vedic";

export interface ChartHouseInput {
  houseNumber: number; // 1..12
  rashiNumber: number; // 1..12
  planets: ChartHousePlanet[];
}

export interface ChartHousePlanet {
  planet: PlanetKey;
  retrograde?: boolean;
}

interface Props {
  houses: ChartHouseInput[];
  size?: number;
  showHindi?: boolean;
}

export const PLANET_ABBR_HI: Record<PlanetKey, string> = {
  sun: "सू",
  moon: "चं",
  mars: "मं",
  mercury: "बु",
  jupiter: "गु",
  venus: "शु",
  saturn: "श",
  rahu: "रा",
  ketu: "के",
};

export const PLANET_ABBR_EN: Record<PlanetKey, string> = {
  sun: "Su",
  moon: "Mo",
  mars: "Ma",
  mercury: "Me",
  jupiter: "Ju",
  venus: "Ve",
  saturn: "Sa",
  rahu: "Ra",
  ketu: "Ke",
};

// Standard North Indian house centroids on a normalized [0..1] grid:
// H1 top-center diamond, anti-clockwise.
// 4 diamonds: H1 top, H4 left, H7 bottom, H10 right.
// 4 corners (touching outer edge of square): H2 top-left-corner (touches top edge),
//   H6 bottom-left-corner (touches bottom edge), H8 bottom-right-corner (touches bottom),
//   H12 top-right-corner (touches top).
// 4 mid-edge triangles: H3 left-upper, H5 left-lower, H9 right-lower, H11 right-upper.
const HOUSE_CENTROIDS: Record<number, { x: number; y: number }> = {
  1:  { x: 0.50, y: 0.22 },
  2:  { x: 0.25, y: 0.10 },
  3:  { x: 0.10, y: 0.25 },
  4:  { x: 0.22, y: 0.50 },
  5:  { x: 0.10, y: 0.75 },
  6:  { x: 0.25, y: 0.90 },
  7:  { x: 0.50, y: 0.78 },
  8:  { x: 0.75, y: 0.90 },
  9:  { x: 0.90, y: 0.75 },
  10: { x: 0.78, y: 0.50 },
  11: { x: 0.90, y: 0.25 },
  12: { x: 0.75, y: 0.10 },
};

// Anchor for the small rashi number (above the planets in each house)
const RASHI_OFFSET: Record<number, { dx: number; dy: number }> = {
  1:  { dx: 0,    dy: -0.07 },
  2:  { dx: 0,    dy: -0.04 },
  3:  { dx: -0.04, dy: 0 },
  4:  { dx: -0.07, dy: 0 },
  5:  { dx: -0.04, dy: 0 },
  6:  { dx: 0,    dy: 0.04 },
  7:  { dx: 0,    dy: 0.07 },
  8:  { dx: 0,    dy: 0.04 },
  9:  { dx: 0.04, dy: 0 },
  10: { dx: 0.07, dy: 0 },
  11: { dx: 0.04, dy: 0 },
  12: { dx: 0,    dy: -0.04 },
};

const DEFAULT_SIZE = Math.min(
  Dimensions.get("window").width - 40,
  360
);

export const NorthIndianChart: React.FC<Props> = ({
  houses,
  size = DEFAULT_SIZE,
  showHindi = true,
}) => {
  const S = size;
  const abbr = showHindi ? PLANET_ABBR_HI : PLANET_ABBR_EN;

  const planetFont = Math.max(10, Math.round(S * 0.038));
  const rashiFont = Math.max(9, Math.round(S * 0.032));
  const lineWidth = Math.max(1.2, S * 0.005);
  const planetGap = S * 0.045;

  return (
    <View
      style={{
        alignSelf: "center",
        padding: 8,
        backgroundColor: Colors.surfaceElevated,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: Colors.border,
      }}
    >
      <Svg width={S} height={S}>
        {/* Outer square */}
        <Rect
          x={1}
          y={1}
          width={S - 2}
          height={S - 2}
          fill={Colors.surface}
          stroke={Colors.primary}
          strokeWidth={lineWidth * 1.4}
        />
        {/* Two corner-to-corner diagonals */}
        <Line x1={0} y1={0} x2={S} y2={S} stroke={Colors.primary} strokeWidth={lineWidth} />
        <Line x1={S} y1={0} x2={0} y2={S} stroke={Colors.primary} strokeWidth={lineWidth} />
        {/* Inner diamond connecting midpoints */}
        <Line x1={S / 2} y1={0} x2={S} y2={S / 2} stroke={Colors.primary} strokeWidth={lineWidth} />
        <Line x1={S} y1={S / 2} x2={S / 2} y2={S} stroke={Colors.primary} strokeWidth={lineWidth} />
        <Line x1={S / 2} y1={S} x2={0} y2={S / 2} stroke={Colors.primary} strokeWidth={lineWidth} />
        <Line x1={0} y1={S / 2} x2={S / 2} y2={0} stroke={Colors.primary} strokeWidth={lineWidth} />

        {houses.map((h) => {
          const c = HOUSE_CENTROIDS[h.houseNumber];
          if (!c) return null;
          const cx = c.x * S;
          const cy = c.y * S;
          const ro = RASHI_OFFSET[h.houseNumber];

          const planetCount = h.planets.length;
          // Wrap planets: up to 3 per row, two rows if needed
          const perRow = planetCount <= 2 ? planetCount : Math.min(3, planetCount);

          return (
            <React.Fragment key={h.houseNumber}>
              {/* Rashi number */}
              <SvgText
                x={cx + ro.dx * S}
                y={cy + ro.dy * S}
                fill={Colors.textMuted}
                fontSize={rashiFont}
                fontWeight="bold"
                textAnchor="middle"
              >
                {h.rashiNumber}
              </SvgText>

              {/* Planets */}
              {h.planets.map((p, idx) => {
                const col = idx % (perRow || 1);
                const row = Math.floor(idx / (perRow || 1));
                const cols = perRow || 1;
                const px = cx + (col - (cols - 1) / 2) * planetGap;
                const py = cy + planetFont * 0.5 + row * planetFont * 1.15;
                return (
                  <SvgText
                    key={`${h.houseNumber}-${idx}`}
                    x={px}
                    y={py}
                    fill={p.retrograde ? Colors.danger : Colors.text}
                    fontSize={planetFont}
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    {abbr[p.planet]}
                    {p.retrograde ? "ᴿ" : ""}
                  </SvgText>
                );
              })}
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
};
