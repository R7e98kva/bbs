import { json } from '@sveltejs/kit';
import { z } from 'zod';
import { CreatePostSchema } from '$lib/openapi/schemas/post';
import type { RequestHandler } from './$types';

// In-memory store for demo purposes — replace with a real DB
const posts: { id: string; title: string; content: string; createdAt: string }[] = [];

export const GET: RequestHandler = () => {
  return json(posts);
};

export const POST: RequestHandler = async ({ request }) => {
  const body = await request.json().catch(() => null);

  const result = CreatePostSchema.safeParse(body);
  if (!result.success) {
    return json({ errors: result.error.flatten().fieldErrors }, { status: 400 });
  }

  const post = {
    id: crypto.randomUUID(),
    title: result.data.title,
    content: result.data.content,
    createdAt: new Date().toISOString()
  };

  posts.push(post);
  return json(post, { status: 201 });
};
