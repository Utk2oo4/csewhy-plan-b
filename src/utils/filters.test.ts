import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterOpportunities,
  filterStories,
  validateApplicationForm,
  buildBrochureDocument,
} from './filters';

const SAMPLE_OPPORTUNITIES = [
  {
    id: '1',
    title: 'LAMP Fellowship',
    organization: 'PRS Legislative Research',
    category: 'Fellowships' as const,
    sector: 'Parliament & Legislation',
    location: 'New Delhi',
    summary: 'Assist MPs with legislative briefs.',
    skillsRequired: ['Bill Analysis', 'Policy Writing'],
  },
  {
    id: '2',
    title: 'CSR Analyst',
    organization: 'Impact Advisory',
    category: 'Jobs' as const,
    sector: 'CSR & Development',
    location: 'Bengaluru',
    summary: 'Evaluate social impact grants.',
    skillsRequired: ['Theory of Change'],
  },
  {
    id: '3',
    title: 'Policy Intern',
    organization: 'State Policy Lab',
    category: 'Internships' as const,
    sector: 'Public Policy',
    location: 'Remote',
    summary: 'Support white paper research.',
    skillsRequired: ['Data Interpretation'],
  },
];

test('filterOpportunities filters by category and search query', () => {
  assert.equal(filterOpportunities(SAMPLE_OPPORTUNITIES, 'All', '').length, 3);
  assert.equal(filterOpportunities(SAMPLE_OPPORTUNITIES, 'Fellowships', '').length, 1);
  assert.equal(filterOpportunities(SAMPLE_OPPORTUNITIES, 'All', 'bengaluru').length, 1);
  assert.equal(filterOpportunities(SAMPLE_OPPORTUNITIES, 'Jobs', 'lamp').length, 0);
});

test('filterStories filters by track cleanly', () => {
  const stories = [
    { name: 'A', track: 'Public Policy' },
    { name: 'B', track: 'AI & Research' },
    { name: 'C', track: 'Public Policy' },
  ];
  assert.equal(filterStories(stories, 'All').length, 3);
  assert.equal(filterStories(stories, 'Public Policy').length, 2);
  assert.equal(filterStories(stories, 'AI & Research').length, 1);
});

test('validateApplicationForm rejects empty/invalid inputs and accepts valid data', () => {
  const invalid = validateApplicationForm({
    fullName: 'A',
    email: 'not-an-email',
    phone: '123',
    background: '',
    interest: 'Public Policy Fellowship',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.background);

  const valid = validateApplicationForm({
    fullName: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '9876543210',
    background: 'UPSC Aspirant (2+ Attempts)',
    interest: 'Public Policy Fellowship',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildBrochureDocument generates structured brochure containing modules and deliverables', () => {
  const doc = buildBrochureDocument({
    modules: [
      {
        number: '01',
        weekRange: 'Week 1',
        title: 'Foundations',
        summary: 'Core summary',
        deliverable: 'Policy Brief',
      },
    ],
    deliverables: ['Weekly Live Classes'],
  });
  assert.match(doc, /PUBLIC POLICY FELLOWSHIP BROCHURE/);
  assert.match(doc, /01\. Foundations \(Week 1\)/);
  assert.match(doc, /Weekly Live Classes/);
});
