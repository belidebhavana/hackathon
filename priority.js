// Smart Complaint Prioritization Engine (Simulated rule-based scoring)
// Score range: 0 - 100 based on Issue Type + Location Sensitivity + Quantity + Wait Time + Upvotes

export const ISSUE_WEIGHTS = {
  hazardous: { base: 42, labelKey: 'catHazardous' },
  mixed: { base: 34, labelKey: 'catMixed' },
  construction: { base: 28, labelKey: 'catConstruction' },
  ewaste: { base: 26, labelKey: 'catEwaste' },
  plastic: { base: 22, labelKey: 'catPlastic' },
  organic: { base: 18, labelKey: 'catOrganic' },
};

export const LOCATION_WEIGHTS = {
  hospital: { bonus: 32, labelKey: 'zoneHospital' },
  school: { bonus: 30, labelKey: 'zoneSchool' },
  market: { bonus: 24, labelKey: 'zoneMarket' },
  transit: { bonus: 22, labelKey: 'zoneTransit' },
  park: { bonus: 18, labelKey: 'zonePark' },
  residential: { bonus: 12, labelKey: 'zoneResidential' },
};

export function calculateUrgencyScore({
  category = 'mixed',
  zoneType = 'residential',
  hoursOpen = 2,
  upvotes = 0,
  volume = 'medium',
}) {
  const issueScore = ISSUE_WEIGHTS[category]?.base ?? 22;
  const locationScore = LOCATION_WEIGHTS[zoneType]?.bonus ?? 12;
  const volumeScore = volume === 'large' ? 14 : volume === 'medium' ? 8 : 3;
  const timeScore = Math.min(12, Math.round(hoursOpen * 0.8));
  const crowdScore = Math.min(10, Math.round(upvotes * 0.5));

  const total = Math.min(99, issueScore + locationScore + volumeScore + timeScore + crowdScore);

  let level = 'low';
  if (total >= 80) level = 'critical';
  else if (total >= 62) level = 'high';
  else if (total >= 45) level = 'medium';

  return {
    total,
    level,
    breakdown: [
      { key: 'issueType', label: 'Issue Severity', points: issueScore, max: 42 },
      { key: 'location', label: 'Zone Sensitivity', points: locationScore, max: 32 },
      { key: 'volume', label: 'Estimated Volume', points: volumeScore, max: 14 },
      { key: 'time', label: 'Unresolved Age', points: timeScore, max: 12 },
      { key: 'community', label: 'Citizen Upvotes', points: crowdScore, max: 10 },
    ],
  };
}

// Simulated AI Smart Report Assistant classifier
export function analyzeReportInput(text = '', photoKey = '') {
  const lower = text.toLowerCase();

  if (photoKey === 'ewaste' || /battery|laptop|cable|router|electronic|phone|keyboard|e-waste|charger|బ్యాటరీ|ఎలక్ట్రానిక్|बैटरी|इलेक्ट्रॉनिक|केबल/.test(lower)) {
    return {
      category: 'ewaste',
      confidence: 95,
      zoneHint: 'residential',
      volumeHint: 'medium',
      tip: 'Keep batteries and circuit boards dry and separated from wet waste. Eligible for authorized e-waste pickup.',
    };
  }
  if (/hospital|clinic|syringe|medical|chemical|paint|acid|hazard|ఆసుపత్రి|రసాయన|అపాయకర|अस्पताल|मेडिकल|खतरनाक|दवा/.test(lower)) {
    return {
      category: 'hazardous',
      confidence: 93,
      zoneHint: 'hospital',
      volumeHint: 'medium',
      tip: 'Flagged for specialized PPE sanitation crew. Do not handle with bare hands.',
    };
  }
  if (photoKey === 'debris' || /rubble|brick|cement|tile|concrete|debris|construction|renovation|సిమెంట్|నిర్మాణ|రాళ్లు|मलबा|निर्माण|ईंट|सीमेंट/.test(lower)) {
    return {
      category: 'construction',
      confidence: 91,
      zoneHint: 'residential',
      volumeHint: 'large',
      tip: 'Inert C&D debris is diverted to paving-block recycling plants instead of landfills.',
    };
  }
  if (photoKey === 'market' || /vegetable|food|fruit|organic|compost|scrap|wet|కూరగాయ|తడి|కంపోస్ట్|सब्जी|गीला|खाना|जैविक/.test(lower)) {
    return {
      category: 'organic',
      confidence: 89,
      zoneHint: 'market',
      volumeHint: 'medium',
      tip: 'Wet organic waste can be composted into ward park manure within 45 days.',
    };
  }
  if (/plastic|bottle|wrapper|polythene|bag|dry|cup|ప్లాస్టిక్|బాటిల్|పొడి|प्लास्टिक|बोतल|सूखा|थैली/.test(lower)) {
    return {
      category: 'plastic',
      confidence: 92,
      zoneHint: 'park',
      volumeHint: 'medium',
      tip: 'Dry recyclables go to the ward Material Recovery Facility (MRF) for baling.',
    };
  }
  if (photoKey === 'overflow' || /overflow|bin|dump|garbage|smell|school|park|waste|చెత్త|బుట్ట|పాఠశాల|कचरा|कूड़ा|ओवरफ्लो|स्कूल/.test(lower)) {
    return {
      category: 'mixed',
      confidence: 94,
      zoneHint: /school|పాఠశాల|स्कूल/.test(lower) ? 'school' : /park|పార్క్|पार्क/.test(lower) ? 'park' : 'market',
      volumeHint: 'large',
      tip: 'High-footfall overflow detected. Recommend priority dispatch with dual-stream compactor.',
    };
  }

  return null;
}

export function getPriorityMeta(level) {
  switch (level) {
    case 'critical':
      return { label: 'Critical', badgeClass: 'badge-critical', scoreClass: 'critical' };
    case 'high':
      return { label: 'High', badgeClass: 'badge-amber', scoreClass: 'high' };
    case 'medium':
      return { label: 'Medium', badgeClass: 'badge-sage', scoreClass: 'medium' };
    default:
      return { label: 'Low', badgeClass: 'badge-neutral', scoreClass: 'low' };
  }
}

export function formatRelativeTime(hoursAgo) {
  if (hoursAgo < 1) return 'Just now';
  if (hoursAgo === 1) return '1 hr ago';
  if (hoursAgo < 24) return `${hoursAgo} hrs ago`;
  const days = Math.floor(hoursAgo / 24);
  return days === 1 ? '1 day ago' : `${days} days ago`;
}
