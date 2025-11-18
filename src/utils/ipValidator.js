/**
 * IP Address Validation and Detection Utilities
 */

/**
 * Validates if a string is a valid IPv4 address
 * @param {string} ip - The IP address to validate
 * @returns {boolean} - True if valid IPv4, false otherwise
 */
export function isValidIPv4(ip) {
  const ipv4Regex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
  const match = ip.match(ipv4Regex);

  if (!match) return false;

  // Check each octet is between 0-255
  for (let i = 1; i <= 4; i++) {
    const octet = parseInt(match[i], 10);
    if (octet < 0 || octet > 255) return false;
  }

  return true;
}

/**
 * Validates if a string is a valid IPv6 address
 * @param {string} ip - The IP address to validate
 * @returns {boolean} - True if valid IPv6, false otherwise
 */
export function isValidIPv6(ip) {
  // Handle IPv6 with embedded IPv4 (e.g., ::ffff:192.0.2.1)
  const ipv6WithIPv4Regex = /^((?:[0-9a-fA-F]{1,4}:){6,})(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/;
  if (ipv6WithIPv4Regex.test(ip)) {
    const parts = ip.match(ipv6WithIPv4Regex);
    return isValidIPv4(parts[2]);
  }

  // Standard IPv6 validation
  // Allow :: for zero compression
  const ipv6Regex = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;

  return ipv6Regex.test(ip);
}

/**
 * Detects the IP address type
 * @param {string} ip - The IP address to detect
 * @returns {string|null} - 'IPv4', 'IPv6', or null if invalid
 */
export function detectIPType(ip) {
  if (!ip || typeof ip !== 'string') return null;

  const trimmedIP = ip.trim();

  if (isValidIPv4(trimmedIP)) return 'IPv4';
  if (isValidIPv6(trimmedIP)) return 'IPv6';

  return null;
}

/**
 * Validates any IP address (IPv4 or IPv6)
 * @param {string} ip - The IP address to validate
 * @returns {boolean} - True if valid IP, false otherwise
 */
export function isValidIP(ip) {
  return detectIPType(ip) !== null;
}
