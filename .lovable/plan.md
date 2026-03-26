

## Make Pricing Section Data-Driven from YAML

### Overview
Refactor `PricingSection.tsx` to read all text content from `src/data/pricing.yaml` instead of hardcoded arrays. The visual design, layout, toggle logic, and hover effects stay exactly as they are — only the data source changes.

### Changes

**File 1: `src/data/pricing.yaml`** — Add UI-specific fields

Add these new top-level keys:

```yaml
# At the top of the file, after billing_cycles
section:
  headline: "Pricing that scales with your operations"
  subheadline: "From startups to ecommerce leaders. Choose the plan that fits your team—upgrade anytime."
  social_proof: "Used by operations teams at Hitachi"
  metric: "Teams save 40+ hours/month on manual reporting"

trust_badges:
  - "SOC 2 Type II in progress"
  - "GDPR compliant"
  - "99.9% uptime SLA (Business)"

callouts:
  early_adopter: "First 100 paying customers get 30% off for life. Lock in your discount before June 30, 2026."
  free_closing: "Only 100 free accounts available. Claim yours before we close signups."
  discounts_note: "50% discount for nonprofits • 100% free for students with valid .edu email"
```

Add per-tier UI fields (inside each tier object):

```yaml
# For each tier, add:
display_features:        # shown in default card view
  - label: "50 queries per month"
    highlighted: false
  - label: "2 data sources"
    highlighted: false
  # ... etc

display_all_features:    # shown when "Show all features" is toggled
  - "50 queries/month"
  - "2 data sources"
  # ... etc

cta_note: "Limited to first 100 accounts"   # text below CTA button
popular: false                                # replaces "highlighted"
```

The existing YAML structure (features, discounts, FAQ, competitive comparison) stays untouched.

**File 2: `src/components/home/PricingSection.tsx`** — Import YAML instead of hardcoded data

- Install/use `js-yaml` (already in project per memory context)
- Import the YAML file as a raw string: `import pricingRaw from '@/data/pricing.yaml?raw'`
- Parse once at module level: `const pricingData = yaml.load(pricingRaw)`
- Map `pricingData.tiers` → the same shape the render uses (name, tagline, monthlyPrice, annualPrice, popular, cta, ctaNote, features, allFeatures)
- Map `pricingData.pricing_faq` → the faqs array (question→q, answer→a)
- Read section headline, subheadline, trust badges, callouts, social proof, and metric from `pricingData.section` and `pricingData.callouts`
- Remove the hardcoded `tiers` and `faqs` constants
- All JSX markup, styling, toggle logic, and hover effects remain identical

### What stays the same
- All visual design (cards, badges, toggle, FAQ accordion, callout boxes, trust row)
- Component props interface
- Calendly CTA integration
- Responsive layout and hover effects

### Files touched
| File | Action |
|------|--------|
| `src/data/pricing.yaml` | Add ~40 lines of UI fields |
| `src/components/home/PricingSection.tsx` | Replace hardcoded data with YAML import (~30 lines at top) |

