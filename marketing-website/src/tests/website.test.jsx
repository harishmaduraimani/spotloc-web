import { describe, expect, it, beforeEach } from 'vitest';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import { MotionGlobalConfig } from 'framer-motion';
import App from '../App';
import { SITE_CONFIG } from '../config/siteConfig';

globalThis.IS_REACT_ACT_ENVIRONMENT = true;
MotionGlobalConfig.skipAnimations = true;

class MockIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver = MockIntersectionObserver;

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: () => ({
    matches: false,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});
window.scrollTo = () => {};
Element.prototype.scrollIntoView = () => {};

function mountApp() {
  const container = document.createElement('div');
  document.body.innerHTML = '';
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(<App />);
  });
  return { container, root };
}

describe('SpotLoc Single-Page Landing Website', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('renders all 6 required landing divs in exact order (Intro -> Features -> Next Version -> Subscription -> 3D App -> Footer)', () => {
    const { container, root } = mountApp();
    const ids = ['intro', 'features', 'next-version', 'pricing', 'showcase', 'footer'];
    const elements = ids.map((id) => container.querySelector(`#${id}`));
    elements.forEach((el) => expect(el).not.toBeNull());

    // Confirm exact DOM order from Div 1 to Div 6
    for (let i = 0; i < elements.length - 1; i++) {
      const relation = elements[i].compareDocumentPosition(elements[i + 1]);
      expect(relation & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }

    const text = container.textContent;
    expect(text).toContain('Turn Instagram Reels into');
    expect(text).toContain('02 • Core Features');
    expect(text).toContain('03 • Next Version Roadmap');
    expect(text).toContain('04 • Subscription');
    expect(text).toContain('05 • 3D App Interface');
    expect(text).toContain('06 • Start Exploring');
    act(() => root.unmount());
  });

  it('switches interactive Feature tabs and displays real Android screenshots', () => {
    const { container, root } = mountApp();
    const featureSection = container.querySelector('#features');
    const featureTabs = featureSection.querySelectorAll('[role="tab"]');
    expect(featureTabs.length).toBe(6);

    act(() => {
      featureTabs[2].click(); // Interactive Personal Map
    });
    const activeImg = featureSection.querySelector('img');
    expect(activeImg.getAttribute('src')).toBe('/screenshots/06-interactive-map.png');
    act(() => root.unmount());
  });

  it('renders all 9 real uploaded Android screenshots inside the 3D Horizontal Showcase and navigates cleanly', () => {
    const { container, root } = mountApp();
    const showcase = container.querySelector('#showcase');
    const pills = showcase.querySelectorAll('[role="tab"]');
    expect(pills.length).toBe(9);
    expect(SITE_CONFIG.appScreenshots.length).toBe(9);

    // Click next arrow in 3D carousel
    const nextBtn = showcase.querySelector('button[aria-label="Next 3D app screen"]');
    act(() => {
      nextBtn.click();
    });
    expect(showcase.textContent).toContain('2 / 9');
    expect(showcase.textContent).toContain('One-tap SpotLoc Assistant over any Reel');

    // Click 6th pill (Interactive Map)
    act(() => {
      pills[5].click();
    });
    expect(showcase.textContent).toContain('6 / 9');
    expect(showcase.textContent).toContain('Explore all your saved places on one map');
    act(() => root.unmount());
  });

  it('displays transparent Subscription plans with zero payment gateways and working modal triggers', () => {
    const { container, root } = mountApp();
    const pricing = container.querySelector('#pricing');
    const text = pricing.textContent;
    expect(text).toContain('FREE');
    expect(text).toContain('₹0');
    expect(text).toContain('STARTER');
    expect(text).toContain('₹99');
    expect(text).toContain('PRO');
    expect(text).toContain('₹199');
    expect(text).toContain('PREMIUM');
    expect(text).toContain('₹499');
    expect(text).toContain('Subscriptions are coming soon. No payments are currently accepted through SpotLoc.');
    expect(text.toLowerCase()).not.toContain('razorpay');
    expect(text.toLowerCase()).not.toContain('stripe');

    // Clicking "Start Free" opens the working Download modal
    const startFreeBtn = Array.from(pricing.querySelectorAll('button')).find((b) =>
      b.textContent.includes('Start Free')
    );
    act(() => {
      startFreeBtn.click();
    });
    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
    expect(container.textContent).toContain('Android availability information coming soon.');
    act(() => root.unmount());
  });

  it('opens working Creator Guide modal with interactive checklist and Privacy modal', () => {
    const { container, root } = mountApp();
    const creatorBtn = Array.from(container.querySelectorAll('button')).find(
      (b) => b.textContent.trim() === 'Creator Guide'
    );
    act(() => {
      creatorBtn.click();
    });
    expect(container.textContent).toContain('Creator & Influencer Location Guide');
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes.length).toBe(6);
    act(() => {
      checkboxes[0].click();
    });
    expect(container.textContent).toContain('1 / 6 Ready');

    // Close modal
    const closeBtn = container.querySelector('button[aria-label="Close modal"]');
    act(() => {
      closeBtn.click();
    });
    expect(container.querySelector('[role="dialog"]')).toBeNull();
    act(() => root.unmount());
  });
});
