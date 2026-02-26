// Import all schema files here so their routes are registered before the spec is generated.
// Add new schema files as you create them.
import './schemas/post';

export { generateOpenApiDocument } from './registry';
