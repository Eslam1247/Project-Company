/**
 * Demo: تخزين الكورسات المسجّل فيها في localStorage.
 * في تطبيق حقيقي يكون من الـ API/Backend.
 */

const ENROLLED_KEY = "ux_enrolled_course_slugs";

export function getEnrolledCourseSlugs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(ENROLLED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function addEnrolledCourse(slug: string): void {
  if (typeof window === "undefined") return;
  const slugs = getEnrolledCourseSlugs();
  if (slugs.includes(slug)) return;
  slugs.push(slug);
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(slugs));
}

export function isEnrolled(slug: string): boolean {
  return getEnrolledCourseSlugs().includes(slug);
}
