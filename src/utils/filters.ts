export interface OpportunityFilterInput {
  title: string;
  organization: string;
  category: 'Fellowships' | 'Jobs' | 'Internships';
  sector: string;
  location: string;
  summary: string;
  skillsRequired: string[];
}

export function filterOpportunities<T extends OpportunityFilterInput>(
  items: T[],
  category: 'All' | 'Fellowships' | 'Jobs' | 'Internships',
  query: string
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      item.title,
      item.organization,
      item.sector,
      item.location,
      item.summary,
      ...item.skillsRequired,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterStories<T extends { track: string }>(
  stories: T[],
  track: 'All' | 'Public Policy' | 'AI & Research'
): T[] {
  if (track === 'All') return stories;
  return stories.filter((story) => story.track === track);
}

export interface ApplicationFormValues {
  fullName: string;
  email: string;
  phone: string;
  background: string;
  interest: string;
}

export interface ApplicationValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ApplicationFormValues, string>>;
}

export function validateApplicationForm(
  values: ApplicationFormValues
): ApplicationValidationResult {
  const errors: Partial<Record<keyof ApplicationFormValues, string>> = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!digits || digits.length < 10) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!values.background.trim()) {
    errors.background = 'Please select your current stage.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBrochureDocument(params: {
  modules: { number: string; weekRange: string; title: string; summary: string; deliverable: string }[];
  deliverables: string[];
}): string {
  const lines: string[] = [
    'CSEWhy Plan B — PUBLIC POLICY FELLOWSHIP BROCHURE',
    '====================================================',
    'Provider: CSEWhy (BBV Mediatech Private Limited) | Incubated at IIM Bangalore',
    'Format: Online · 8-Week Cohort · Weekly Live Classes & Assignments',
    'Fee: INR 5,055 (Inclusive of Taxes | MRP INR 11,000)',
    'Contact: whycse@gmail.com | +91 70115 96808 | New Delhi, India',
    '',
    'PROGRAM DELIVERABLES',
    '--------------------',
    ...params.deliverables.map((d) => `- ${d}`),
    '',
    '8-WEEK CURRICULUM (7 MODULES)',
    '-----------------------------',
  ];

  for (const mod of params.modules) {
    lines.push(`${mod.number}. ${mod.title} (${mod.weekRange})`);
    lines.push(`   ${mod.summary}`);
    lines.push(`   Key Deliverable: ${mod.deliverable}`);
    lines.push('');
  }

  return lines.join('\n');
}
