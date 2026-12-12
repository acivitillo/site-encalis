import {toISOString, formatDate} from './filters/dates.js';
import {markdownFormat, markdownInline} from './filters/markdown-format.js';
import {shuffleArray} from './filters/sort-random.js';
import {sortAlphabetically} from './filters/sort-alphabetic.js';
import {splitlines} from './filters/splitlines.js';
import {striptags} from './filters/striptags.js';
import {slugifyString} from './filters/slugify.js';
import {sortByOrderIndex} from './filters/sort-team-members.js';

// Wraps [UPPERCASE PLACEHOLDERS] such as [N] or [YOUR PRICE] in a highlighted span.
const placeholders = (value = '') =>
  String(value).replace(/\[[A-Z0-9:. ]+\]/g, match => `<span class="ph">${match}</span>`);

export default {
  placeholders,
  toISOString,
  formatDate,
  markdownFormat,
  markdownInline,
  splitlines,
  striptags,
  shuffleArray,
  sortAlphabetically,
  slugifyString,
  sortByOrderIndex
};
