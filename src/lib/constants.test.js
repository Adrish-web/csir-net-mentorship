import { describe, it, expect } from 'vitest';
import {
  BRAND,
  IMAGES,
  FEATURES,
  TRUST_BADGES,
  MENTOR_CARDS,
  PRICING_INCLUDES,
  SYLLABUS_DATA,
  KEY_FINDINGS,
} from './constants';

describe('constants', () => {
  describe('BRAND', () => {
    it('has required contact fields', () => {
      expect(BRAND.name).toBeDefined();
      expect(BRAND.email).toMatch(/@/);
      expect(BRAND.phone).toMatch(/^\+?\d[\d\s-]+$/);
      expect(BRAND.upiId).toBeDefined();
      expect(BRAND.tagline).toBeDefined();
    });
  });

  describe('IMAGES', () => {
    it('has hero, mentor, and qr URLs', () => {
      expect(IMAGES.hero).toMatch(/^https?:\/\//);
      expect(IMAGES.mentor).toMatch(/^https?:\/\//);
      expect(IMAGES.qr).toMatch(/^https?:\/\//);
    });
  });

  describe('FEATURES', () => {
    it('has at least one feature', () => {
      expect(FEATURES.length).toBeGreaterThan(0);
    });

    it('each feature has icon, title, and body', () => {
      FEATURES.forEach((f) => {
        expect(f).toHaveProperty('icon');
        expect(f).toHaveProperty('title');
        expect(f).toHaveProperty('body');
        expect(f.title.length).toBeGreaterThan(0);
        expect(f.body.length).toBeGreaterThan(0);
      });
    });
  });

  describe('TRUST_BADGES', () => {
    it('has at least one badge', () => {
      expect(TRUST_BADGES.length).toBeGreaterThan(0);
    });

    it('each badge has icon and label', () => {
      TRUST_BADGES.forEach((b) => {
        expect(b).toHaveProperty('icon');
        expect(b).toHaveProperty('label');
      });
    });
  });

  describe('MENTOR_CARDS', () => {
    it('has at least one card', () => {
      expect(MENTOR_CARDS.length).toBeGreaterThan(0);
    });

    it('each card has eyebrow, title, body, and accent', () => {
      MENTOR_CARDS.forEach((c) => {
        expect(c).toHaveProperty('eyebrow');
        expect(c).toHaveProperty('title');
        expect(c).toHaveProperty('body');
        expect(c).toHaveProperty('accent');
        expect(['cyan', 'gold']).toContain(c.accent);
      });
    });
  });

  describe('PRICING_INCLUDES', () => {
    it('has at least one inclusion', () => {
      expect(PRICING_INCLUDES.length).toBeGreaterThan(0);
    });

    it('each item is a non-empty string', () => {
      PRICING_INCLUDES.forEach((item) => {
        expect(typeof item).toBe('string');
        expect(item.length).toBeGreaterThan(0);
      });
    });
  });

  describe('SYLLABUS_DATA', () => {
    it('has entries', () => {
      expect(SYLLABUS_DATA.length).toBeGreaterThan(0);
    });

    it('each entry has required fields with valid ranges', () => {
      SYLLABUS_DATA.forEach((row) => {
        expect(row).toHaveProperty('unit');
        expect(row).toHaveProperty('domain');
        expect(row).toHaveProperty('pctB');
        expect(row).toHaveProperty('pctC');
        expect(row).toHaveProperty('density');
        expect(row).toHaveProperty('priority');
        expect(row.pctB).toBeGreaterThanOrEqual(0);
        expect(row.pctB).toBeLessThanOrEqual(100);
        expect(row.pctC).toBeGreaterThanOrEqual(0);
        expect(row.pctC).toBeLessThanOrEqual(100);
        expect(['VERY HIGH', 'HIGH', 'MODERATE', 'LOW']).toContain(row.density);
        expect(row.priority).toBeGreaterThanOrEqual(1);
      });
    });

    it('units are unique', () => {
      const units = SYLLABUS_DATA.map((r) => r.unit);
      expect(new Set(units).size).toBe(units.length);
    });
  });

  describe('KEY_FINDINGS', () => {
    it('has entries', () => {
      expect(KEY_FINDINGS.length).toBeGreaterThan(0);
    });

    it('each finding has icon, type, and text', () => {
      KEY_FINDINGS.forEach((f) => {
        expect(f).toHaveProperty('icon');
        expect(f).toHaveProperty('type');
        expect(f).toHaveProperty('text');
        expect(['warn', 'info', 'alert']).toContain(f.type);
      });
    });
  });
});
