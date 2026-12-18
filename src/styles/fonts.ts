/**
 * Self-hosted fonts (no Google Fonts CDN, so they load inside WhatsApp's in-app browser).
 * Only the script subsets and weights the design uses are imported. Each file carries a
 * unicode-range, so a font is downloaded only when text in that script is on screen.
 */

// Gujarati
import '@fontsource/noto-serif-gujarati/gujarati-400.css';
import '@fontsource/noto-serif-gujarati/gujarati-600.css';
import '@fontsource/hind-vadodara/gujarati-400.css';
import '@fontsource/hind-vadodara/gujarati-600.css';

// Hindi (Devanagari)
import '@fontsource/noto-serif-devanagari/devanagari-400.css';
import '@fontsource/noto-serif-devanagari/devanagari-600.css';
import '@fontsource/hind/devanagari-400.css';
import '@fontsource/hind/devanagari-600.css';

// Latin (English text, digits in hi/en, and Latin words such as "WhatsApp" in any language)
import '@fontsource/hind/latin-400.css';
import '@fontsource/hind/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/great-vibes/latin-400.css';
