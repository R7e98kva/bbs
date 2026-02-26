import { json, error } from '@sveltejs/kit';
import { dev } from '$app/environment';
import { generateOpenApiDocument } from '$lib/openapi';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = () => {
  if (!dev) {
    error(404, 'Not found');
  }

  return json(generateOpenApiDocument());
};
