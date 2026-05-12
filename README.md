# CareerScout: AI Resume Tailoring & RPA Extension Suite

A collaborative job-search engineering suite. Integrates a backend Python-based vector matcher (Double Bag-of-Words keyword frequency weighting) that dynamically matches master-profile bullet points, coupled with a native Chrome MV3 unpacked extension that intercepts DOM prototype setters to bypass modern Virtual DOM (React/Vue) reactive state constraints during form automation.

## Core Features

- **Chrome MV3 RPA Extension**: Injectable content scripts engineered for Lever, Greenhouse, and Workday recruitment pages.
- **DOM Prototype Overrides**: Intercepts `HTMLInputElement` value descriptors to synchronize react state nodes, ensuring programmatic inputs are not cleared on submission.
- **Double Bag-of-Words Keyword Vectorizer**: Custom Python engine that cross-scores master career bullet banks against JD keywords.

## Structure

```
├── manifest.json         # Extension Manifest v3
├── content_script.js     # DOM override and event injection content script
├── tailor_engine.py      # Python backend text alignment engine
└── README.md             # Project documentation
```

## Setup & Loading

1. Open Google Chrome and navigate to `chrome://extensions/`.
2. Toggle **Developer mode** in the top right corner.
3. Click **Load unpacked** and select the root directory of this repository (`career_scout_rpa_suite`).
4. Navigate to any Greenhouse or Lever application form and watch the fields auto-fill and sync with reactive Virtual DOM inputs instantly!
