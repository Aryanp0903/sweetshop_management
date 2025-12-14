import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import { connectDB } from '../config/database';
import sweetsRoutes from '../routes/sweets';
import User from '../models/User';
import Sweet from '../models/Sweet';
import { generateToken } from '../utils/jwt';
import { authenticate } from '../middleware/auth';

const app = express();
app.use(express.json());
app.use('/api/sweets', authenticate, sweetsRoutes);

describe('Sweets API', () => {
  let userToken: string;
  let adminToken: string;
  let userId: mongoose.Types.ObjectId;
  let adminId: mongoose.Types.ObjectId;

  beforeAll(async () => {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sweetshop_test';
    await mongoose.connect(mongoURI);
  });

  afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
  });

  beforeEach(async () => {
    await Sweet.deleteMany({});
    await User.deleteMany({});

    // Create regular user
    const user = await User.create({
      username: 'testuser',
      email: 'user@example.com',
      password: 'password123',
      role: 'user'
    });
    userId = user._id;
    userToken = generateToken(user._id.toString());

    // Create admin user
    const admin = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });
    adminId = admin._id;
    adminToken = generateToken(admin._id.toString());
  });

  describe('POST /api/sweets', () => {
    it('should create a new sweet with valid data', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Gulab Jamun',
          category: 'Indian',
          price: 50,
          quantity: 100
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe('Gulab Jamun');
      expect(response.body.category).toBe('Indian');
      expect(response.body.price).toBe(50);
      expect(response.body.quantity).toBe(100);
    });

    it('should not create sweet without authentication', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .send({
          name: 'Gulab Jamun',
          category: 'Indian',
          price: 50,
          quantity: 100
        });

      expect(response.status).toBe(401);
    });

    it('should not create sweet with missing required fields', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Gulab Jamun'
        });

      expect(response.status).toBe(400);
    });

    it('should not create sweet with negative price', async () => {
      const response = await request(app)
        .post('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Gulab Jamun',
          category: 'Indian',
          price: -10,
          quantity: 100
        });

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/sweets', () => {
    beforeEach(async () => {
      await Sweet.create([
        { name: 'Gulab Jamun', category: 'Indian', price: 50, quantity: 100 },
        { name: 'Rasgulla', category: 'Indian', price: 40, quantity: 80 },
        { name: 'Chocolate Cake', category: 'Western', price: 200, quantity: 20 }
      ]);
    });

    it('should get all sweets', async () => {
      const response = await request(app)
        .get('/api/sweets')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('sweets');
      expect(response.body.sweets).toHaveLength(3);
    });

    it('should not get sweets without authentication', async () => {
      const response = await request(app)
        .get('/api/sweets');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/sweets/search', () => {
    beforeEach(async () => {
      await Sweet.create([
        { name: 'Gulab Jamun', category: 'Indian', price: 50, quantity: 100 },
        { name: 'Rasgulla', category: 'Indian', price: 40, quantity: 80 },
        { name: 'Chocolate Cake', category: 'Western', price: 200, quantity: 20 }
      ]);
    });

    it('should search sweets by name', async () => {
      const response = await request(app)
        .get('/api/sweets/search?name=Gulab')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.length).toBeGreaterThan(0);
      expect(response.body.sweets[0].name).toContain('Gulab');
    });

    it('should search sweets by category', async () => {
      const response = await request(app)
        .get('/api/sweets/search?category=Indian')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.length).toBe(2);
      expect(response.body.sweets.every((s: any) => s.category === 'Indian')).toBe(true);
    });

    it('should search sweets by price range', async () => {
      const response = await request(app)
        .get('/api/sweets/search?minPrice=30&maxPrice=60')
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(200);
      expect(response.body.sweets.every((s: any) => s.price >= 30 && s.price <= 60)).toBe(true);
    });
  });

  describe('PUT /api/sweets/:id', () => {
    let sweetId: string;

    beforeEach(async () => {
      const sweet = await Sweet.create({
        name: 'Gulab Jamun',
        category: 'Indian',
        price: 50,
        quantity: 100
      });
      sweetId = sweet._id.toString();
    });

    it('should update sweet with valid data', async () => {
      const response = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Premium Gulab Jamun',
          price: 60
        });

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Premium Gulab Jamun');
      expect(response.body.price).toBe(60);
    });

    it('should not update sweet without authentication', async () => {
      const response = await request(app)
        .put(`/api/sweets/${sweetId}`)
        .send({
          name: 'Premium Gulab Jamun'
        });

      expect(response.status).toBe(401);
    });

    it('should return 404 for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const response = await request(app)
        .put(`/api/sweets/${fakeId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Premium Gulab Jamun'
        });

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/sweets/:id', () => {
    let sweetId: string;

    beforeEach(async () => {
      const sweet = await Sweet.create({
        name: 'Gulab Jamun',
        category: 'Indian',
        price: 50,
        quantity: 100
      });
      sweetId = sweet._id.toString();
    });

    it('should delete sweet as admin', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('message');

      const deletedSweet = await Sweet.findById(sweetId);
      expect(deletedSweet).toBeNull();
    });

    it('should not delete sweet as regular user', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`)
        .set('Authorization', `Bearer ${userToken}`);

      expect(response.status).toBe(403);
    });

    it('should not delete sweet without authentication', async () => {
      const response = await request(app)
        .delete(`/api/sweets/${sweetId}`);

      expect(response.status).toBe(401);
    });
  });
});

