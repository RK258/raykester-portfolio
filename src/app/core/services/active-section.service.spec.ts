import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, Routes } from '@angular/router';
import { isSafeHttpsUrl } from '../config/site.config';
import { ActiveSectionService } from './active-section.service';

@Component({ template: '' })
class TestRouteStub {}

const TEST_ROUTES: Routes = [{ path: '', component: TestRouteStub }];

describe('ActiveSectionService & URL validation', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter(TEST_ROUTES)],
    }).compileComponents();
  });

  it('leaves activeSection null at standalone Hero root and clears on requestHeroReturn', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(ActiveSectionService);

    await router.navigate(['/']);
    expect(service.activeSection()).toBeNull();
    expect(service.ariaCurrentFor('about')).toBeNull();

    await router.navigate(['/'], { fragment: 'about' });
    expect(service.activeSection()).toBe('about');
    expect(service.ariaCurrentFor('about')).toBe('location');

    service.requestHeroReturn(true);
    expect(service.activeSection()).toBeNull();
    expect(service.ariaCurrentFor('about')).toBeNull();
  });

  it('tracks active homepage fragment with aria-current="location"', async () => {
    const router = TestBed.inject(Router);
    const service = TestBed.inject(ActiveSectionService);

    await router.navigate(['/'], { fragment: 'experience' });

    expect(service.activeSection()).toBe('experience');
    expect(service.ariaCurrentFor('experience')).toBe('location');
    expect(service.ariaCurrentFor('projects')).toBeNull();
  });

  it('validates HTTPS URLs strictly and rejects unsafe schemes', () => {
    expect(isSafeHttpsUrl('https://example.com')).toBe(true);
    expect(isSafeHttpsUrl('https://angular.dev/overview')).toBe(true);
    expect(isSafeHttpsUrl('http://example.com')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHttpsUrl('not-a-url')).toBe(false);
  });
});
