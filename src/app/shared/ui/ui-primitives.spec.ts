import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Badge } from './badge';
import { SectionHeader } from './section-header';

@Component({
  imports: [Badge, SectionHeader],
  template: `
    <app-section-header
      eyebrow="01 / Test"
      title="Heading Title"
      summary="Concise summary copy."
      headingLevel="h2"
    />
    <app-badge tone="accent" shape="pill">Angular 22</app-badge>
    <app-badge tone="neutral">Metadata</app-badge>
  `,
})
class TestHost {}

describe('Shared UI primitives', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();
  });

  it('renders SectionHeader and cobalt-tinted pill Badge', async () => {
    const fixture = TestBed.createComponent(TestHost);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h2')?.textContent?.trim()).toBe('Heading Title');
    expect(el.querySelector('.eyebrow-label')?.textContent?.trim()).toBe('01 / Test');

    const badges = el.querySelectorAll('app-badge span');
    expect(badges[0]?.textContent?.trim()).toBe('Angular 22');
    expect(badges[0]?.className).toContain('rounded-full');
    expect(badges[0]?.className).toContain('bg-accent-subtle');
    expect(badges[0]?.className).toContain('text-accent');

    expect(badges[1]?.textContent?.trim()).toBe('Metadata');
    expect(badges[1]?.className).toContain('rounded-sm');
  });
});
