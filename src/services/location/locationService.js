import * as Location from 'expo-location';

const LOCATION_OPTIONS = {
  accuracy: Location.Accuracy.Balanced,
  timeInterval: 2000,
  distanceInterval: 5,
};

export async function requestLocationPermission() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === Location.PermissionStatus.GRANTED;
}

export async function getCurrentPosition() {
  const granted = await requestLocationPermission();

  if (!granted) {
    return {
      granted: false,
      coords: null,
      error: 'Permissao de localizacao negada.',
    };
  }

  const position = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    granted: true,
    coords: position.coords,
    error: null,
  };
}

export async function watchRunPosition(onUpdate) {
  const granted = await requestLocationPermission();

  if (!granted) {
    return {
      granted: false,
      subscription: null,
      error: 'Permissao de localizacao negada.',
    };
  }

  const subscription = await Location.watchPositionAsync(LOCATION_OPTIONS, onUpdate);

  return {
    granted: true,
    subscription,
    error: null,
  };
}
