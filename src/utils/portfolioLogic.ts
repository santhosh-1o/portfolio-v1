export type SkillCategory =
  | 'All'
  | 'Programming and Backend'
  | 'Frontend'
  | 'Databases'
  | 'Tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  summary: string;
}

export interface ContactFormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormFields, string>>;
}

export interface SectionPosition {
  id: string;
  top: number;
  height: number;
}

export function filterSkillsByCategory(
  skills: SkillItem[],
  category: SkillCategory
): SkillItem[] {
  if (category === 'All') {
    return skills;
  }
  return skills.filter((skill) => skill.category === category);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(
  fields: ContactFormFields
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormFields, string>> = {};
  const trimmedName = fields.name.trim();
  const trimmedEmail = fields.email.trim();
  const trimmedSubject = fields.subject.trim();
  const trimmedMessage = fields.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedSubject.length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  fields: ContactFormFields
): string {
  const subject = encodeURIComponent(fields.subject.trim() || 'Portfolio Inquiry');
  const bodyLines = [
    `Name: ${fields.name.trim()}`,
    `Email: ${fields.email.trim()}`,
    '',
    fields.message.trim(),
  ];
  const body = encodeURIComponent(bodyLines.join('\n'));
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

export function sanitizeExternalUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getActiveSectionId(
  sections: SectionPosition[],
  scrollY: number,
  offset = 140
): string {
  if (sections.length === 0) return 'home';
  const cursor = scrollY + offset;
  let activeId = sections[0].id;
  for (const section of sections) {
    if (cursor >= section.top) {
      activeId = section.id;
    }
  }
  return activeId;
}

export type WorkflowStatus = 'completed' | 'active' | 'upcoming';

export function getWorkflowStepStatus(
  activeIndex: number,
  stepIndex: number
): WorkflowStatus {
  if (stepIndex < activeIndex) return 'completed';
  if (stepIndex === activeIndex) return 'active';
  return 'upcoming';
}

export type ProfileImageFocus = 'top' | 'upper' | 'center' | 'lower';
export type ProfileImageZoom = '1x' | '1.15x' | '1.3x' | '1.5x';

const VALID_PROFILE_FOCUSES: ReadonlySet<ProfileImageFocus> = new Set([
  'top',
  'upper',
  'center',
  'lower',
]);

const VALID_PROFILE_ZOOMS: ReadonlySet<ProfileImageZoom> = new Set([
  '1x',
  '1.15x',
  '1.3x',
  '1.5x',
]);

export function getProfileImageClassNames(
  focus: ProfileImageFocus = 'center',
  zoom: ProfileImageZoom = '1x'
): { objectClass: string; zoomClass: string } {
  const objectClassMap: Record<ProfileImageFocus, string> = {
    top: 'object-[50%_12%] origin-[50%_12%]',
    upper: 'object-[50%_32%] origin-[50%_32%]',
    center: 'object-center origin-center',
    lower: 'object-[50%_72%] origin-[50%_72%]',
  };

  const zoomClassMap: Record<ProfileImageZoom, string> = {
    '1x': 'scale-100',
    '1.15x': 'scale-[1.15]',
    '1.3x': 'scale-[1.3]',
    '1.5x': 'scale-150',
  };

  return {
    objectClass: objectClassMap[focus] ?? objectClassMap.center,
    zoomClass: zoomClassMap[zoom] ?? zoomClassMap['1x'],
  };
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

function isRowBlackLetterbox(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  y: number
): boolean {
  const step = Math.max(1, Math.floor(width / 120));
  let sampled = 0;
  let darkCount = 0;
  let lumaSum = 0;

  for (let x = 0; x < width; x += step) {
    const idx = (y * width + x) * 4;
    const r = rgba[idx];
    const g = rgba[idx + 1];
    const b = rgba[idx + 2];
    const a = rgba[idx + 3];
    sampled++;
    if (a < 16 || (r <= 18 && g <= 18 && b <= 18)) {
      darkCount++;
    }
    lumaSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  if (sampled === 0) return false;
  return darkCount / sampled >= 0.96 && lumaSum / sampled <= 14;
}

function isColBlackLetterbox(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  x: number,
  yStart: number,
  yEnd: number
): boolean {
  const span = yEnd - yStart + 1;
  const step = Math.max(1, Math.floor(span / 120));
  let sampled = 0;
  let darkCount = 0;
  let lumaSum = 0;

  for (let y = yStart; y <= yEnd; y += step) {
    const idx = (y * width + x) * 4;
    const r = rgba[idx];
    const g = rgba[idx + 1];
    const b = rgba[idx + 2];
    const a = rgba[idx + 3];
    sampled++;
    if (a < 16 || (r <= 18 && g <= 18 && b <= 18)) {
      darkCount++;
    }
    lumaSum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  if (sampled === 0) return false;
  return darkCount / sampled >= 0.96 && lumaSum / sampled <= 14;
}

export function computeLetterboxCropBounds(
  rgba: Uint8ClampedArray | Uint8Array,
  width: number,
  height: number
): CropRect | null {
  if (width < 16 || height < 16 || rgba.length < width * height * 4) {
    return null;
  }

  let top = 0;
  while (top < height && isRowBlackLetterbox(rgba, width, top)) {
    top++;
  }

  let bottom = height - 1;
  while (bottom > top && isRowBlackLetterbox(rgba, width, bottom)) {
    bottom--;
  }

  let left = 0;
  while (left < width && isColBlackLetterbox(rgba, width, left, top, bottom)) {
    left++;
  }

  let right = width - 1;
  while (
    right > left &&
    isColBlackLetterbox(rgba, width, right, top, bottom)
  ) {
    right--;
  }

  // Trim 1px edge seam where bars meet photo
  if (top > 0 && bottom - top > 8) top++;
  if (bottom < height - 1 && bottom - top > 8) bottom--;
  if (left > 0 && right - left > 8) left++;
  if (right < width - 1 && right - left > 8) right--;

  const cropWidth = right - left + 1;
  const cropHeight = bottom - top + 1;

  // Guard against over-cropping solid dark scenes
  if (cropWidth < width * 0.25 || cropHeight < height * 0.2) {
    return null;
  }

  const trimmedY = height - cropHeight;
  const trimmedX = width - cropWidth;
  if (trimmedY < Math.max(2, height * 0.02) && trimmedX < Math.max(2, width * 0.02)) {
    return null;
  }

  return {
    x: left,
    y: top,
    width: cropWidth,
    height: cropHeight,
  };
}

export interface MigratableProfileConfig {
  profileImageFocus: ProfileImageFocus;
  profileImageZoom: ProfileImageZoom;
  framingMigratedV2?: boolean;
  letterboxTrimmed?: boolean;
}

export function migrateStoredLinksConfig<T extends MigratableProfileConfig>(
  raw: Partial<T> | null | undefined,
  defaults: T
): T {
  if (!raw) return { ...defaults };

  const merged: T = { ...defaults, ...raw };

  if (!raw.framingMigratedV2) {
    // Legacy V1 defaulted to 'top', which pinned letterbox bars to the top of the circle.
    merged.profileImageFocus =
      raw.profileImageFocus === 'top' || !raw.profileImageFocus
        ? 'center'
        : VALID_PROFILE_FOCUSES.has(raw.profileImageFocus)
          ? raw.profileImageFocus
          : 'center';
    merged.profileImageZoom = VALID_PROFILE_ZOOMS.has(
      raw.profileImageZoom as ProfileImageZoom
    )
      ? (raw.profileImageZoom as ProfileImageZoom)
      : '1x';
    merged.framingMigratedV2 = true;
    merged.letterboxTrimmed = false;
    return merged;
  }

  merged.profileImageFocus = VALID_PROFILE_FOCUSES.has(merged.profileImageFocus)
    ? merged.profileImageFocus
    : defaults.profileImageFocus;
  merged.profileImageZoom = VALID_PROFILE_ZOOMS.has(merged.profileImageZoom)
    ? merged.profileImageZoom
    : defaults.profileImageZoom;

  return merged;
}

export type ThemeMode = 'dark' | 'light';

export function resolveThemePreference(
  savedValue: string | null | undefined,
  fallback: ThemeMode = 'dark'
): ThemeMode {
  if (savedValue === 'light' || savedValue === 'dark') {
    return savedValue;
  }
  return fallback;
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export interface ParticleThemePalette {
  fogHex: number;
  clearHex: number;
  primaryHex: number;
  secondaryHex: number;
  neutralHex: number;
  particleOpacity: number;
  wireframeHex: number;
  wireframeOpacity: number;
}

export function getThemeParticlePalette(theme: ThemeMode): ParticleThemePalette {
  if (theme === 'light') {
    return {
      fogHex: 0xf8fafc,
      clearHex: 0xf8fafc,
      primaryHex: 0x2563eb,
      secondaryHex: 0x7c3aed,
      neutralHex: 0x94a3b8,
      particleOpacity: 0.42,
      wireframeHex: 0x2563eb,
      wireframeOpacity: 0.065,
    };
  }
  return {
    fogHex: 0x06080f,
    clearHex: 0x06080f,
    primaryHex: 0x3b82f6,
    secondaryHex: 0x8b5cf6,
    neutralHex: 0x64748b,
    particleOpacity: 0.75,
    wireframeHex: 0x3b82f6,
    wireframeOpacity: 0.055,
  };
}


