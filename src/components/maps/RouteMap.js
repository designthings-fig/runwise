import { Platform, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../../constants/theme';

let MapView;
let Polyline;
let Marker;

if (Platform.OS !== 'web') {
  const maps = require('react-native-maps');
  MapView = maps.default;
  Polyline = maps.Polyline;
  Marker = maps.Marker;
}

const defaultRegion = {
  latitude: -23.55052,
  longitude: -46.633308,
  latitudeDelta: 0.012,
  longitudeDelta: 0.012,
};

export function RouteMap({ route = [], coords, compact = false }) {
  const region = coords
    ? {
        latitude: coords.latitude,
        longitude: coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }
    : defaultRegion;

  if (Platform.OS === 'web' || !MapView) {
    return (
      <View style={[styles.fallback, compact && styles.compact]}>
        <Text style={styles.fallbackTitle}>Mapa da rota</Text>
        <Text style={styles.fallbackText}>{route.length ? `${route.length} pontos capturados` : 'GPS em espera'}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.mapWrap, compact && styles.compact]}>
      <MapView
        customMapStyle={darkMapStyle}
        initialRegion={region}
        region={region}
        scrollEnabled={false}
        style={StyleSheet.absoluteFill}
        zoomEnabled={false}
      >
        {route.length > 1 ? <Polyline coordinates={route} strokeColor={colors.primaryLight} strokeWidth={5} /> : null}
        {coords ? <Marker coordinate={coords} pinColor={colors.primary} /> : null}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    height: 220,
    overflow: 'hidden',
  },
  compact: {
    height: 170,
  },
  fallback: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderRadius: radius.lg,
    borderWidth: 1,
    height: 220,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  fallbackTitle: {
    color: colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  fallbackText: {
    color: colors.textSecondary,
    fontSize: 13,
    marginTop: spacing.sm,
  },
});

const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#121212' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#9CA3AF' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0B0B0B' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#262626' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0F172A' }] },
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
];
