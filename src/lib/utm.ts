export interface UtmAttribution {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  referrer: string;
  landingPath: string;
}

const cleanParam = (value: string | null | undefined, maxLen = 120): string => {
  if (!value) return '';
  return value.trim().slice(0, maxLen);
};

export function extractUtmAttribution(
  search: string,
  referrer = '',
  landingPath = '/'
): UtmAttribution {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  return {
    utm_source: cleanParam(params.get('utm_source')),
    utm_medium: cleanParam(params.get('utm_medium')),
    utm_campaign: cleanParam(params.get('utm_campaign')),
    utm_content: cleanParam(params.get('utm_content')),
    utm_term: cleanParam(params.get('utm_term')),
    referrer: cleanParam(referrer, 240),
    landingPath: cleanParam(landingPath, 160) || '/',
  };
}

export function deriveLeadSource(utm: Partial<UtmAttribution>): string {
  if (utm.utm_source) {
    return utm.utm_medium ? `${utm.utm_source} / ${utm.utm_medium}` : utm.utm_source;
  }
  if (utm.referrer) {
    try {
      const host = new URL(utm.referrer).hostname.replace(/^www\./, '');
      if (host) return `Referral (${host})`;
    } catch {
      return 'Referral';
    }
  }
  return 'Direct Website';
}
