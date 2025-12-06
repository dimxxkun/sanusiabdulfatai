/**
 * Geographic coordinate formatting utilities
 */

/**
 * Formats a decimal degree coordinate to degrees, minutes, seconds (DMS) notation
 * @param value - Decimal degree value
 * @param isLat - Whether this is a latitude (true) or longitude (false)
 * @returns Formatted string like "6°31'28\"N" or "3°22'48\"E"
 */
export function formatCoordinate(value: number, isLat: boolean): string {
    const degrees = Math.floor(Math.abs(value));
    const minutesFloat = (Math.abs(value) - degrees) * 60;
    const minutes = Math.floor(minutesFloat);
    const seconds = Math.floor((minutesFloat - minutes) * 60);
    const direction = isLat
        ? (value >= 0 ? 'N' : 'S')
        : (value >= 0 ? 'E' : 'W');

    return `${degrees}°${minutes}'${seconds}"${direction}`;
}

/**
 * Geographic constants for the portfolio (Lagos, Nigeria area)
 */
export const GEO_CONSTANTS = {
    baseLatitude: 6.5244,
    baseLongitude: 3.3792,
    defaultEpsg: 'EPSG:4326',
} as const;
