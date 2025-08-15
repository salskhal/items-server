import request from 'supertest';
import app from './server.js';

describe('CRUD API Tests', () => {
  let createdItemId;

  beforeEach(() => {
    // Reset items array before each test
    // Since we can't directly access the items array, we'll use the API to clear it
  });

  describe('GET /health', () => {
    test('should return health check', async () => {
      const response = await request(app)
        .get('/health')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Server is running');
    });
  });

  describe('POST /items', () => {
    test('should create a new item', async () => {
      const newItem = {
        name: 'Test Item',
        description: 'This is a test item'
      };

      const response = await request(app)
        .post('/items')
        .send(newItem)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(newItem.name);
      expect(response.body.data.description).toBe(newItem.description);
      expect(response.body.data).toHaveProperty('createdAt');

      createdItemId = response.body.data.id;
    });

    test('should fail to create item without name', async () => {
      const newItem = {
        description: 'This is a test item without name'
      };

      const response = await request(app)
        .post('/items')
        .send(newItem)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Name is required');
    });

    test('should create item with only name', async () => {
      const newItem = {
        name: 'Item with only name'
      };

      const response = await request(app)
        .post('/items')
        .send(newItem)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(newItem.name);
      expect(response.body.data.description).toBe('');
    });
  });

  describe('GET /items', () => {
    beforeEach(async () => {
      // Create a test item
      const response = await request(app)
        .post('/items')
        .send({
          name: 'Test Item for GET',
          description: 'Test description'
        });
      createdItemId = response.body.data.id;
    });

    test('should get all items', async () => {
      const response = await request(app)
        .get('/items')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('GET /items/:id', () => {
    beforeEach(async () => {
      // Create a test item
      const response = await request(app)
        .post('/items')
        .send({
          name: 'Test Item for GET by ID',
          description: 'Test description'
        });
      createdItemId = response.body.data.id;
    });

    test('should get item by id', async () => {
      const response = await request(app)
        .get(`/items/${createdItemId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdItemId);
      expect(response.body.data.name).toBe('Test Item for GET by ID');
    });

    test('should return 404 for non-existent item', async () => {
      const response = await request(app)
        .get('/items/9999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Item not found');
    });
  });

  describe('PUT /items/:id', () => {
    beforeEach(async () => {
      // Create a test item
      const response = await request(app)
        .post('/items')
        .send({
          name: 'Test Item for UPDATE',
          description: 'Original description'
        });
      createdItemId = response.body.data.id;
    });

    test('should update an existing item', async () => {
      const updatedItem = {
        name: 'Updated Test Item',
        description: 'Updated description'
      };

      const response = await request(app)
        .put(`/items/${createdItemId}`)
        .send(updatedItem)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdItemId);
      expect(response.body.data.name).toBe(updatedItem.name);
      expect(response.body.data.description).toBe(updatedItem.description);
      expect(response.body.data).toHaveProperty('updatedAt');
    });

    test('should fail to update item without name', async () => {
      const updatedItem = {
        description: 'Updated description without name'
      };

      const response = await request(app)
        .put(`/items/${createdItemId}`)
        .send(updatedItem)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Name is required');
    });

    test('should return 404 for non-existent item', async () => {
      const updatedItem = {
        name: 'Updated Test Item',
        description: 'Updated description'
      };

      const response = await request(app)
        .put('/items/9999')
        .send(updatedItem)
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Item not found');
    });
  });

  describe('DELETE /items/:id', () => {
    beforeEach(async () => {
      // Create a test item
      const response = await request(app)
        .post('/items')
        .send({
          name: 'Test Item for DELETE',
          description: 'To be deleted'
        });
      createdItemId = response.body.data.id;
    });

    test('should delete an existing item', async () => {
      const response = await request(app)
        .delete(`/items/${createdItemId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(createdItemId);
      expect(response.body.message).toBe('Item deleted successfully');

      // Verify item is deleted
      await request(app)
        .get(`/items/${createdItemId}`)
        .expect(404);
    });

    test('should return 404 for non-existent item', async () => {
      const response = await request(app)
        .delete('/items/9999')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Item not found');
    });
  });

  describe('404 Handler', () => {
    test('should return 404 for unknown routes', async () => {
      const response = await request(app)
        .get('/unknown-route')
        .expect(404);

      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Route not found');
    });
  });
});