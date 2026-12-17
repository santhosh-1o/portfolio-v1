import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  computeLetterboxCropBounds,
  filterSkillsByCategory,
  getActiveSectionId,
  getNextThemeMode,
  getProfileImageClassNames,
  getThemeParticlePalette,
  getWorkflowStepStatus,
  migrateStoredLinksConfig,
  resolveThemePreference,
  sanitizeExternalUrl,
  validateContactForm,
  type MigratableProfileConfig,
  type SkillItem,
} from './portfolioLogic';

import {
  FIXNEAR_DATA,
  HERO_TECH_STACK_NAMES,
  NAV_ITEMS,
  SECONDARY_PROJECTS,
  SKILL_CATEGORIES,
  SKILLS_LIST,
} from '../data/portfolioData';

const SAMPLE_SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Programming and Backend', summary: 'Core language' },
  { name: 'React JS', category: 'Frontend', summary: 'UI library' },
  { name: 'SQLite', category: 'Databases', summary: 'Embedded SQL' },
];

test('filterSkillsByCategory returns all skills or matching category', () => {
  assert.equal(filterSkillsByCategory(SAMPLE_SKILLS, 'All').length, 3);
  const frontend = filterSkillsByCategory(SAMPLE_SKILLS, 'Frontend');
  assert.equal(frontend.length, 1);
  assert.equal(frontend[0].name, 'React JS');
});

test('validateContactForm catches empty/invalid fields and passes valid payload', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Arun Kumar',
    email: 'arun@example.com',
    subject: 'Entry-level Backend Role',
    message: 'Hello Santhosh, we would love to connect regarding a Python developer role.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes recipient, subject, sender info, and message cleanly', () => {
  const href = buildMailtoHref('santhoshanbarasan6@gmail.com', {
    name: 'Priya S',
    email: 'priya+team@example.com',
    subject: 'Project Inquiry & Collaboration',
    message: 'Let us collaborate on FixNear.',
  });
  assert.ok(
    href.startsWith(
      'mailto:santhoshanbarasan6@gmail.com?subject=Project%20Inquiry%20%26%20Collaboration&body='
    )
  );
  const bodyParam = decodeURIComponent(href.split('&body=')[1]);
  assert.ok(bodyParam.includes('Name: Priya S'));
  assert.ok(bodyParam.includes('Email: priya+team@example.com'));
  assert.ok(bodyParam.includes('Let us collaborate on FixNear.'));
});

test('sanitizeExternalUrl accepts http/https and rejects javascript/empty URLs', () => {
  assert.equal(
    sanitizeExternalUrl('https://github.com/santhosh'),
    'https://github.com/santhosh'
  );
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('   '), null);
});

test('getActiveSectionId resolves current section based on scroll position', () => {
  const sections = [
    { id: 'home', top: 0, height: 800 },
    { id: 'about', top: 800, height: 700 },
    { id: 'skills', top: 1500, height: 600 },
  ];
  assert.equal(getActiveSectionId(sections, 0), 'home');
  assert.equal(getActiveSectionId(sections, 720), 'about');
  assert.equal(getActiveSectionId(sections, 1450), 'skills');
});

test('getWorkflowStepStatus classifies completed, active, and upcoming stages', () => {
  assert.equal(getWorkflowStepStatus(2, 0), 'completed');
  assert.equal(getWorkflowStepStatus(2, 2), 'active');
  assert.equal(getWorkflowStepStatus(2, 4), 'upcoming');
});

test('computeLetterboxCropBounds trims solid black top and bottom bars while preserving photo', () => {
  const width = 40;
  const height = 100;
  const rgba = new Uint8Array(width * height * 4);

  // Fill rows 30..69 with bright photo pixels; rows 0..29 and 70..99 remain black
  for (let y = 30; y < 70; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      rgba[idx] = 80;
      rgba[idx + 1] = 140;
      rgba[idx + 2] = 90;
      rgba[idx + 3] = 255;
    }
  }
  for (let y = 0; y < 30; y++) {
    for (let x = 0; x < width; x++) {
      rgba[(y * width + x) * 4 + 3] = 255;
    }
  }
  for (let y = 70; y < 100; y++) {
    for (let x = 0; x < width; x++) {
      rgba[(y * width + x) * 4 + 3] = 255;
    }
  }

  const crop = computeLetterboxCropBounds(rgba, width, height);
  assert.ok(crop);
  assert.equal(crop.x, 0);
  assert.equal(crop.width, 40);
  assert.ok(crop.y >= 30 && crop.y <= 32);
  assert.ok(crop.height >= 36 && crop.height <= 40);
});

test('computeLetterboxCropBounds returns null on normal non-letterboxed or all-black images', () => {
  const width = 40;
  const height = 40;
  const normal = new Uint8Array(width * height * 4).fill(60);
  assert.equal(computeLetterboxCropBounds(normal, width, height), null);

  const allBlack = new Uint8Array(width * height * 4);
  for (let i = 3; i < allBlack.length; i += 4) allBlack[i] = 255;
  assert.equal(computeLetterboxCropBounds(allBlack, width, height), null);
});

test('migrateStoredLinksConfig upgrades legacy top focus to center and preserves zoom classes', () => {
  const defaults: MigratableProfileConfig & { customProfileImage: string } = {
    customProfileImage: '',
    profileImageFocus: 'center',
    profileImageZoom: '1x',
    framingMigratedV2: true,
    letterboxTrimmed: false,
  };

  const migrated = migrateStoredLinksConfig(
    { customProfileImage: 'data:image/png;base64,abc', profileImageFocus: 'top' },
    defaults
  );
  assert.equal(migrated.profileImageFocus, 'center');
  assert.equal(migrated.profileImageZoom, '1x');
  assert.equal(migrated.framingMigratedV2, true);
  assert.equal(migrated.letterboxTrimmed, false);

  const classes = getProfileImageClassNames('upper', '1.3x');
  assert.ok(classes.objectClass.includes('object-[50%_32%]'));
  assert.equal(classes.zoomClass, 'scale-[1.3]');
});

test('resolveThemePreference and getNextThemeMode handle saved values and toggles', () => {
  assert.equal(resolveThemePreference('light'), 'light');
  assert.equal(resolveThemePreference('dark'), 'dark');
  assert.equal(resolveThemePreference(null), 'dark');
  assert.equal(resolveThemePreference('invalid-value', 'light'), 'light');

  assert.equal(getNextThemeMode('dark'), 'light');
  assert.equal(getNextThemeMode('light'), 'dark');
});

test('getThemeParticlePalette returns distinct light and dark palettes', () => {
  const lightPalette = getThemeParticlePalette('light');
  const darkPalette = getThemeParticlePalette('dark');

  assert.equal(lightPalette.fogHex, 0xf8fafc);
  assert.equal(darkPalette.fogHex, 0x06080f);
  assert.ok(lightPalette.particleOpacity < darkPalette.particleOpacity);
});

test('SKILLS_LIST and HERO_TECH_STACK_NAMES strictly match the 16 approved skills', () => {
  assert.deepEqual(SKILL_CATEGORIES, [
    'All',
    'Programming and Backend',
    'Frontend',
    'Databases',
    'Tools',
  ]);
  assert.equal(SKILLS_LIST.length, 16);

  const approvedNames = SKILLS_LIST.map((s) => s.name);
  assert.deepEqual(approvedNames, [
    'Python',
    'Django',
    'Django REST Framework',
    'REST APIs',
    'HTML5',
    'CSS3',
    'JavaScript',
    'Bootstrap',
    'React JS',
    'MySQL',
    'SQLite',
    'Git',
    'GitHub',
    'VS Code',
    'Vite',
    'npm',
  ]);

  assert.equal(filterSkillsByCategory(SKILLS_LIST, 'Programming and Backend').length, 4);
  assert.equal(filterSkillsByCategory(SKILLS_LIST, 'Frontend').length, 5);
  assert.equal(filterSkillsByCategory(SKILLS_LIST, 'Databases').length, 2);
  assert.equal(filterSkillsByCategory(SKILLS_LIST, 'Tools').length, 5);

  const approvedSet = new Set(approvedNames);
  for (const name of HERO_TECH_STACK_NAMES) {
    assert.ok(approvedSet.has(name), `Hero stack item "${name}" must be approved`);
  }

  const forbidden = [
    'MongoDB',
    'Razorpay',
    'JWT',
    'SimpleJWT',
    'Axios',
    'SMTP',
    'Machine Learning',
    'Excel',
    'Word',
    'React Router',
  ];
  for (const blocked of forbidden) {
    assert.ok(!approvedSet.has(blocked), `"${blocked}" must not be in SKILLS_LIST`);
  }
});

test('project data matches simple authentic project specs', () => {
  assert.equal(FIXNEAR_DATA.defaultRepoUrl, 'https://github.com/santhosh-1o/FixNear');
  assert.equal(FIXNEAR_DATA.cardHighlights.length, 4);
  assert.deepEqual(FIXNEAR_DATA.architectureSteps, [
    'React Frontend',
    'Axios',
    'Django REST API',
    'Business Logic',
    'SQLite Database',
  ]);
  assert.deepEqual(FIXNEAR_DATA.workflowSteps, [
    'Booking Requested',
    'Accepted',
    'On the Way',
    'Started',
    'Completed',
  ]);
  assert.equal(FIXNEAR_DATA.detailFeatures.length, 12);

  const carbon = SECONDARY_PROJECTS.find((p) => p.id === 'carbon-credit');
  assert.ok(carbon);
  assert.deepEqual(carbon.riskLabels, ['Low Risk', 'Medium Risk', 'High Risk']);
  assert.equal(carbon.features.length, 5);

  const expense = SECONDARY_PROJECTS.find((p) => p.id === 'expense-tracker');
  assert.ok(expense);
  assert.equal(expense.features.length, 4);
});

test('NAV_ITEMS preserves exact section order without Certifications or Developer Profiles', () => {
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.id),
    ['home', 'about', 'skills', 'projects', 'education', 'contact']
  );
  assert.deepEqual(
    NAV_ITEMS.map((item) => item.label),
    ['Home', 'About', 'Skills', 'Projects', 'Education', 'Contact']
  );
});

