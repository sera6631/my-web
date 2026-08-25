---
name: Botanical Sanctuary
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#53433f'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#85736e'
  outline-variant: '#d8c2bc'
  surface-tint: '#8b4e3c'
  primary: '#8b4e3c'
  on-primary: '#ffffff'
  primary-container: '#e89b86'
  on-primary-container: '#693223'
  inverse-primary: '#ffb5a0'
  secondary: '#51634e'
  on-secondary: '#ffffff'
  secondary-container: '#d1e6cb'
  on-secondary-container: '#556852'
  tertiary: '#645a74'
  on-tertiary: '#ffffff'
  tertiary-container: '#b5a9c6'
  on-tertiary-container: '#463d56'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd1'
  primary-fixed-dim: '#ffb5a0'
  on-primary-fixed: '#380d03'
  on-primary-fixed-variant: '#6f3727'
  secondary-fixed: '#d3e8ce'
  secondary-fixed-dim: '#b8ccb3'
  on-secondary-fixed: '#0f1f0f'
  on-secondary-fixed-variant: '#394b38'
  tertiary-fixed: '#eaddfc'
  tertiary-fixed-dim: '#cec1df'
  on-tertiary-fixed: '#1f182e'
  on-tertiary-fixed-variant: '#4c435b'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Be Vietnam Pro
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Be Vietnam Pro
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 20px
  section-gap: 80px
---

## Brand & Style

The design system is built upon the concept of a "living sanctuary," blending the organic beauty of a florist with the calm ritual of a cafe. The target audience seeks a "healing" experience—a digital space that feels as restorative as a physical garden.

The visual style is a **Contemporary Soft-Minimalism**. It prioritizes heavy whitespace to create an airy, breathable atmosphere. Elements utilize soft-focus edges and a gentle tactile quality to evoke peace and nature. The interface should feel light, intentional, and quiet, avoiding any aggressive motion or high-density information layouts.

## Colors

The palette is derived from natural botanical elements.
*   **Primary (Peach Blossom):** Used for primary actions and key highlights. It provides warmth without being overbearing.
*   **Secondary (Sage Leaf):** Used for success states, category tags, and secondary brand elements, grounding the design in nature.
*   **Tertiary (Dusty Lavender):** Used for subtle accents and decorative highlights to add a sense of calm and variety.
*   **Neutral (Parchment & Charcoal):** The background is a soft off-white (`#F9F7F2`) rather than pure white to reduce eye strain. Text is rendered in a deep, warm grey rather than pure black to maintain a soft contrast.

## Typography

This design system uses a pairing of a sophisticated Serif for editorial moments and a friendly Sans-Serif for functional clarity.

*   **Headings:** Use **Noto Serif** (or its Korean equivalent Noto Serif KR). It provides an elegant, traditional, and authoritative feel that aligns with artisanal floristry.
*   **Body:** **Be Vietnam Pro** offers a contemporary, warm, and approachable reading experience. 
*   **UI Labels:** **Plus Jakarta Sans** is used for small caps, buttons, and navigation for its high legibility and soft, rounded terminals.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop (12 columns) and a **Fluid Fluid** approach on mobile (4 columns). 

Key principles:
1.  **Generous Margins:** Content should never feel cramped. Use a minimum of 80px vertical spacing between major sections to emphasize the "airy" feel.
2.  **Asymmetric Balance:** Occasionally offset images or text blocks to mimic the organic, non-linear growth of a garden.
3.  **Safe Zones:** Use the 24px gutter consistently to ensure visual harmony between items in lists or product grids.

## Elevation & Depth

To maintain the "healing" and "peaceful" mood, avoid heavy shadows or complex gradients. 

*   **Tonal Layering:** Depth is primarily achieved by placing white cards against the soft neutral background (`#F9F7F2`).
*   **Soft Ambient Shadows:** When elevation is required (e.g., a floating action button or an active card), use a very diffused, low-opacity shadow with a slight primary color tint: `0px 10px 30px rgba(232, 155, 134, 0.08)`.
*   **Interaction:** Elements should subtly "lift" on hover, increasing the blur of the shadow rather than its opacity.

## Shapes

The shape language is consistently **Rounded**. There are no sharp corners in the UI, as they represent tension.

*   **Base Elements (Buttons/Inputs):** 0.5rem (8px) radius.
*   **Containers (Cards/Modals):** 1rem (16px) radius.
*   **Display Elements (Images/Banners):** 1.5rem (24px) radius to create a soft, framed window effect.

## Components

### Buttons
*   **Primary:** Filled with the primary peach color, white text, 8px radius. Use a subtle scale-down effect on press.
*   **Ghost:** Transparent background with a thin 1px border in sage green for secondary actions like "View Gallery."

### Cards
*   Cards should have no border. Use the white surface and the ambient shadow defined in the Elevation section. Padding within cards should be a generous 24px or 32px.

### Input Fields
*   Background should be a slightly darker version of the neutral background or white. The focus state should use a soft sage green glow rather than a sharp border change.

### Selection Controls
*   **Chips/Tags:** Pill-shaped (fully rounded) with pastel backgrounds and slightly darker text for readability.
*   **Checkboxes:** Use rounded corners (4px) instead of sharp squares to maintain the brand’s softness.

### Featured Components
*   **The "Bouquet" Carousel:** A specific component for showcasing flower arrangements that uses "Soft" image clipping (arch-shaped tops) to evoke architectural garden aesthetics.
*   **Booking Widget:** A clean, simplified calendar view using the sage green for available dates, emphasizing ease and lack of stress.