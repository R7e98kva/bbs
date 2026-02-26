import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi';
import { z } from 'zod';
import { registry } from '../registry';

extendZodWithOpenApi(z);

export const PostSchema = registry.register(
  'Post',
  z.object({
    id: z.string().uuid().openapi({ example: '123e4567-e89b-12d3-a456-426614174000' }),
    title: z.string().min(1).max(200).openapi({ example: 'My first post' }),
    content: z.string().min(1).openapi({ example: 'Hello, world!' }),
    createdAt: z.string().datetime().openapi({ example: '2024-01-01T00:00:00Z' })
  })
);

export const CreatePostSchema = z.object({
  title: z.string().min(1).max(200).openapi({ example: 'My first post' }),
  content: z.string().min(1).openapi({ example: 'Hello, world!' })
});

// Register the GET /posts route
registry.registerPath({
  method: 'get',
  path: '/posts',
  summary: 'List all posts',
  responses: {
    200: {
      description: 'List of posts',
      content: {
        'application/json': {
          schema: z.array(PostSchema)
        }
      }
    }
  }
});

// Register the POST /posts route
registry.registerPath({
  method: 'post',
  path: '/posts',
  summary: 'Create a post',
  request: {
    body: {
      content: {
        'application/json': {
          schema: CreatePostSchema
        }
      }
    }
  },
  responses: {
    201: {
      description: 'Post created',
      content: {
        'application/json': {
          schema: PostSchema
        }
      }
    },
    400: {
      description: 'Invalid request body'
    }
  }
});
