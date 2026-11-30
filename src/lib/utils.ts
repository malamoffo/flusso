import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates if a URL uses a safe protocol (http, https, mailto, tel, capacitor, or safe image data).
 * Prevents javascript:, data:text/html, and other dangerous protocols.
 */
export function isSafeUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;

  const lower = trimmed.toLowerCase();
  // Reject dangerous pseudo-protocols
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('vbscript:')
  ) {
    return false;
  }

  // Handle data: URLs explicitly — only allow vetted image data URLs
  if (lower.startsWith('data:')) {
    if (lower.startsWith('data:image/')) {
      return /^data:image\/(png|jpeg|jpg|gif|webp|svg\+xml|avif|bmp|x-icon|vnd\.microsoft\.icon)(;[a-z0-9=._-]+)*([,;])/i.test(trimmed);
    }
    return false;
  }

  // Allow protocol-relative URLs, relative paths, and anchors
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../') ||
    trimmed.startsWith('#')
  ) {
    return true;
  }

  // Allow blob URLs
  if (lower.startsWith('blob:')) {
    return true;
  }

  try {
    // Use the URL constructor for robust protocol validation
    const parsed = new URL(trimmed);
    if (['http:', 'https:', 'mailto:', 'tel:', 'capacitor:'].includes(parsed.protocol)) {
      return true;
    }
    return false;
  } catch (e) {
    // If it's a protocol-relative URL, it's safe
    if (trimmed.startsWith('//')) return true;
    return false;
  }
}

/**
 * Returns the URL if it is safe, otherwise returns the fallback.
 */
export function getSafeUrl(url: string | null | undefined): string;
export function getSafeUrl<T>(url: string | null | undefined, fallback: T): string | T;
export function getSafeUrl(url: string | null | undefined, fallback: any = ''): any {
  if (!url) return fallback;
  if (!isSafeUrl(url)) return fallback;
  
  let trimmed = url.trim();

  // Fix accidental double protocol typos common in older CMS feeds (e.g. http://http://)
  trimmed = trimmed.replace(/^(?:https?:\/\/)+/i, (m) => m.toLowerCase().includes('https') ? 'https://' : 'http://');

  // Ensure protocol-relative URLs are converted to https
  if (trimmed.startsWith('//')) {
    return `https:${trimmed}`;
  }
  
  // Automatically upgrade insecure http:// to https:// to prevent Mixed Content
  // in browsers and bypass Android cleartext traffic restrictions (android:usesCleartextTraffic="false")
  if (trimmed.startsWith('http://')) {
    return trimmed.replace(/^http:\/\//i, 'https://');
  }

  return trimmed;
}

/**
 * Resolves a relative URL against a base URL.
 */
export function resolveUrl(url: string, baseUrl: string): string {
  if (!url) return url;
  let cleanUrl = url.trim();
  // Clean double scheme typos (e.g. http://http://domain.com/...)
  cleanUrl = cleanUrl.replace(/^(?:https?:\/\/)+/i, (m) => m.toLowerCase().includes('https') ? 'https://' : 'http://');
  try {
    return new URL(cleanUrl, baseUrl).toString();
  } catch (e) {
    return cleanUrl; // Return original if resolution fails
  }
}

/**
 * Safely extracts the hostname from a URL string.
 * Handles missing protocols by prepending https://
 */
export function getHostname(url: string | null | undefined): string {
  if (!url) return '';
  let trimmed = url.trim();
  if (!trimmed) return '';
  
  // If it doesn't have a protocol, add one for parsing
  if (!trimmed.includes('://') && !trimmed.startsWith('//')) {
    trimmed = 'https://' + trimmed;
  }
  
  try {
    const parsed = new URL(trimmed);
    return parsed.hostname;
  } catch (e) {
    // Fallback for simple domain-like strings that might fail URL parsing
    const match = trimmed.match(/^(?:https?:\/\/)?(?:www\.)?([^\/\s?#]+)/i);
    return match ? match[1] : '';
  }
}
