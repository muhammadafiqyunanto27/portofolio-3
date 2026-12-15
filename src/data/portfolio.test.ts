import { describe, expect, it } from 'vitest';
import { getNextProject, getProjectBySlug, portfolioData } from './portfolio';

describe('portfolioData integrity', () => {
  it('defines exactly four selected works with unique slugs', () => {
    expect(portfolioData.projects).toHaveLength(4);
    const slugs = new Set(portfolioData.projects.map((p) => p.slug));
    expect(slugs.size).toBe(4);
  });

  it('uses local WebP assets for hero, about, and all projects', () => {
    expect(portfolioData.hero.portrait.src).toMatch(/^\/images\/.+\.webp$/);
    expect(portfolioData.about.portrait.src).toMatch(/^\/images\/.+\.webp$/);

    for (const project of portfolioData.projects) {
      expect(project.heroImage.src).toMatch(/^\/images\/.+\.webp$/);
      expect(project.gallery.length).toBeGreaterThanOrEqual(2);
      for (const img of project.gallery) {
        expect(img.src).toMatch(/^\/images\/.+\.webp$/);
      }
    }
  });

  it('resolves projects by slug and wraps getNextProject cleanly', () => {
    const first = portfolioData.projects[0];
    const last = portfolioData.projects[portfolioData.projects.length - 1];

    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    expect(getProjectBySlug('non-existent')).toBeUndefined();
    expect(getNextProject(last.slug).slug).toBe(first.slug);
  });

  it('defines four expertise disciplines and valid navigation items', () => {
    expect(portfolioData.expertise.items).toHaveLength(4);
    expect(portfolioData.navigation.length).toBeGreaterThanOrEqual(4);
  });
});
