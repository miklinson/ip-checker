/**
 * Bogon IP Range Checker
 * Based on https://ipinfo.io/bogon
 */

/**
 * IPv4 Bogon Ranges
 * These are reserved addresses that shouldn't appear on the public internet
 */
const IPV4_BOGON_RANGES = [
  { cidr: '0.0.0.0/8', description: 'Current network (only valid as source address)' },
  { cidr: '10.0.0.0/8', description: 'Private network' },
  { cidr: '100.64.0.0/10', description: 'Shared Address Space (Carrier-grade NAT)' },
  { cidr: '127.0.0.0/8', description: 'Loopback' },
  { cidr: '169.254.0.0/16', description: 'Link-local' },
  { cidr: '172.16.0.0/12', description: 'Private network' },
  { cidr: '192.0.0.0/24', description: 'IETF Protocol Assignments' },
  { cidr: '192.0.2.0/24', description: 'TEST-NET-1, documentation and examples' },
  { cidr: '192.168.0.0/16', description: 'Private network' },
  { cidr: '198.18.0.0/15', description: 'Network benchmark tests' },
  { cidr: '198.51.100.0/24', description: 'TEST-NET-2, documentation and examples' },
  { cidr: '203.0.113.0/24', description: 'TEST-NET-3, documentation and examples' },
  { cidr: '224.0.0.0/4', description: 'Multicast' },
  { cidr: '240.0.0.0/4', description: 'Reserved for future use' },
  { cidr: '255.255.255.255/32', description: 'Broadcast' }
];

/**
 * IPv6 Bogon Ranges
 */
const IPV6_BOGON_RANGES = [
  { cidr: '::/128', description: 'Unspecified address' },
  { cidr: '::1/128', description: 'Loopback address' },
  { cidr: '::ffff:0:0/96', description: 'IPv4-mapped addresses' },
  { cidr: '::/96', description: 'IPv4-compatible addresses (deprecated)' },
  { cidr: '100::/64', description: 'Discard prefix' },
  { cidr: '2001::/23', description: 'IETF Protocol Assignments (sub-ranges are bogon)' },
  { cidr: '2001::/32', description: 'TEREDO' },
  { cidr: '2001:2::/48', description: 'Benchmarking' },
  { cidr: '2001:db8::/32', description: 'Documentation' },
  { cidr: '2001:10::/28', description: 'Deprecated (ORCHID)' },
  { cidr: '2002::/16', description: '6to4' },
  { cidr: 'fc00::/7', description: 'Unique local addresses (ULA)' },
  { cidr: 'fe80::/10', description: 'Link-local addresses' },
  { cidr: 'ff00::/8', description: 'Multicast' }
];

/**
 * Converts IPv4 string to 32-bit integer
 * @param {string} ip - IPv4 address
 * @returns {number} - 32-bit integer representation
 */
function ipv4ToInt(ip) {
  const parts = ip.split('.');
  return (parseInt(parts[0]) << 24) +
         (parseInt(parts[1]) << 16) +
         (parseInt(parts[2]) << 8) +
         parseInt(parts[3]);
}

/**
 * Checks if an IPv4 address is within a CIDR range
 * @param {string} ip - IPv4 address to check
 * @param {string} cidr - CIDR range (e.g., '10.0.0.0/8')
 * @returns {boolean} - True if IP is in range
 */
function isIPv4InCIDR(ip, cidr) {
  const [rangeIP, prefixLength] = cidr.split('/');
  const mask = -1 << (32 - parseInt(prefixLength));

  const ipInt = ipv4ToInt(ip);
  const rangeInt = ipv4ToInt(rangeIP);

  return (ipInt & mask) === (rangeInt & mask);
}

/**
 * Converts IPv6 address to expanded form (all 8 groups)
 * @param {string} ip - IPv6 address
 * @returns {string} - Expanded IPv6 address
 */
function expandIPv6(ip) {
  // Handle :: compression
  if (ip.includes('::')) {
    const sides = ip.split('::');
    const leftGroups = sides[0] ? sides[0].split(':') : [];
    const rightGroups = sides[1] ? sides[1].split(':') : [];
    const missingGroups = 8 - leftGroups.length - rightGroups.length;
    const middleGroups = Array(missingGroups).fill('0000');

    const allGroups = [...leftGroups, ...middleGroups, ...rightGroups];
    return allGroups.map(g => g.padStart(4, '0')).join(':');
  }

  return ip.split(':').map(g => g.padStart(4, '0')).join(':');
}

/**
 * Converts IPv6 address to BigInt array representation
 * @param {string} ip - IPv6 address
 * @returns {BigInt} - BigInt representation
 */
function ipv6ToBigInt(ip) {
  const expanded = expandIPv6(ip);
  const groups = expanded.split(':');

  let result = BigInt(0);
  for (let i = 0; i < groups.length; i++) {
    result = (result << BigInt(16)) + BigInt(parseInt(groups[i], 16));
  }

  return result;
}

/**
 * Checks if an IPv6 address is within a CIDR range
 * @param {string} ip - IPv6 address to check
 * @param {string} cidr - CIDR range (e.g., 'fc00::/7')
 * @returns {boolean} - True if IP is in range
 */
function isIPv6InCIDR(ip, cidr) {
  try {
    const [rangeIP, prefixLength] = cidr.split('/');
    const prefix = parseInt(prefixLength);

    const ipBigInt = ipv6ToBigInt(ip);
    const rangeBigInt = ipv6ToBigInt(rangeIP);

    const mask = (BigInt(1) << BigInt(128 - prefix)) - BigInt(1);
    const invertedMask = ~mask;

    return (ipBigInt & invertedMask) === (rangeBigInt & invertedMask);
  } catch (e) {
    return false;
  }
}

/**
 * Checks if an IP address is in bogon ranges
 * @param {string} ip - IP address to check
 * @param {string} type - 'IPv4' or 'IPv6'
 * @returns {object|null} - Bogon range info if found, null otherwise
 */
export function checkBogon(ip, type) {
  if (type === 'IPv4') {
    for (const range of IPV4_BOGON_RANGES) {
      if (isIPv4InCIDR(ip, range.cidr)) {
        return {
          isBogon: true,
          range: range.cidr,
          description: range.description
        };
      }
    }
  } else if (type === 'IPv6') {
    for (const range of IPV6_BOGON_RANGES) {
      if (isIPv6InCIDR(ip, range.cidr)) {
        return {
          isBogon: true,
          range: range.cidr,
          description: range.description
        };
      }
    }
  }

  return {
    isBogon: false,
    range: null,
    description: 'Public IP address'
  };
}

/**
 * Get all bogon ranges for display
 */
export function getBogonRanges() {
  return {
    ipv4: IPV4_BOGON_RANGES,
    ipv6: IPV6_BOGON_RANGES
  };
}
