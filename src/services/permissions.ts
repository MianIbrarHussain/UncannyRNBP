/**
 * Placeholder for native permission handling (camera, location, notifications, etc.).
 * Implement using react-native-permissions or platform-specific modules when needed.
 */

export type PermissionStatus = 'granted' | 'denied' | 'unavailable' | 'undetermined';

export async function requestCameraPermission(): Promise<PermissionStatus> {
  // TODO: wire to native permission API
  return 'undetermined';
}

export async function requestLocationPermission(): Promise<PermissionStatus> {
  // TODO: wire to native permission API
  return 'undetermined';
}

export async function checkNotificationPermission(): Promise<PermissionStatus> {
  // TODO: wire to native permission API
  return 'undetermined';
}
