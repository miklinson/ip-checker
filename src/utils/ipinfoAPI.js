/**
 * IPinfo.io API Integration
 * Documentation: https://ipinfo.io/developers
 */

const IPINFO_API_BASE = 'https://ipinfo.io';

/**
 * Fetches IP information from ipinfo.io
 * @param {string} ip - IP address to look up
 * @param {string} token - Optional API token for authenticated requests
 * @returns {Promise<object>} - IP information object
 */
export async function fetchIPInfo(ip, token = null) {
  try {
    let url = `${IPINFO_API_BASE}/${ip}/json`;

    // Add token as query parameter if provided
    if (token) {
      url += `?token=${token}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later or add an API token.');
      }
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();

    return {
      success: true,
      data: {
        ip: data.ip,
        hostname: data.hostname || null,
        city: data.city || null,
        region: data.region || null,
        country: data.country || data.country_code || null,
        countryName: data.country_name || data.country || null,
        continent: data.continent || null,
        continentCode: data.continent_code || null,
        loc: data.loc || null, // lat,lng
        org: data.org || null,
        asn: data.asn || null,
        asName: data.as_name || null,
        postal: data.postal || null,
        timezone: data.timezone || null,
        // Additional fields that may be available with paid plans
        privacy: data.privacy || null,
        abuse: data.abuse || null,
        company: data.company || null,
        carrier: data.carrier || null,
        domains: data.domains || null
      }
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Parses location coordinates from the 'loc' field
 * @param {string} loc - Location string in format "lat,lng"
 * @returns {object|null} - Object with lat and lng, or null
 */
export function parseLocation(loc) {
  if (!loc) return null;

  const [lat, lng] = loc.split(',').map(parseFloat);

  if (isNaN(lat) || isNaN(lng)) return null;

  return { lat, lng };
}

/**
 * Formats the organization/ASN information
 * @param {string} org - Organization string (e.g., "AS15169 Google LLC")
 * @returns {object} - Formatted org info
 */
export function parseOrgInfo(org) {
  if (!org) return { asn: null, name: null };

  const asnMatch = org.match(/^(AS\d+)\s+(.+)$/);

  if (asnMatch) {
    return {
      asn: asnMatch[1],
      name: asnMatch[2]
    };
  }

  return {
    asn: null,
    name: org
  };
}
