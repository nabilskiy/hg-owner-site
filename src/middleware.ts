import { defineMiddleware } from 'astro:middleware';

// Locale choice lives in the page (header, localStorage, hidden tree).
// This file exists so `i18n.routing: "manual"` does not fall back to
// prefix routing, which would 404 every unprefixed URL except "/".
export const onRequest = defineMiddleware((_context, next) => next());
