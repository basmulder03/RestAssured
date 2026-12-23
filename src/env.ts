// SPDX-License-Identifier: AGPL-3.0-or-later
import { defineEnvVars } from '@sveltejs/kit/env';
import * as v from 'valibot';

// Declared here so SvelteKit exposes them; lib/server/config.ts validates the values.
const raw = { schema: v.optional(v.string()) };

export const variables = defineEnvVars({
	RA_DATABASE_URL: raw,
	RA_DATABASE_OWNER_URL: raw,
	RA_MIGRATE_ON_START: raw,
	RA_DEFAULT_LOCALE: raw,
	RA_SOURCE_URL: raw
});
