import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import { connectDB } from '../config/database';
import inventoryRoutes from '../routes/inventory';
import User from '../models/User';
import Sweet from '../models/Sweet';
import { generateToken } from '../utils/jwt';
import { authenticate } from '../middleware/auth';

const app = express();
app.use(express.json());
app.use('/api/sweets', authenticate, inventoryRoutes);

describe('Inventory API', () => {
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

  describe('POST /api/sweets/:id/purchase', () => {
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

    it('should purchase sweet and decrease quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5
        });

      expect(response.status).toBe(200);
      expect(response.body.quantity).toBe(95);

      const updatedSweet = await Sweet.findById(sweetId);
      expect(updatedSweet?.quantity).toBe(95);
    });

    it('should not purchase more than available quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 150
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('message');

      const sweet = await Sweet.findById(sweetId);
      expect(sweet?.quantity).toBe(100); // Quantity unchanged
    });

    it('should not purchase without authentication', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .send({
          quantity: 5
        });

      expect(response.status).toBe(401);
    });

    it('should not purchase with invalid quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: -5
        });

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const response = await request(app)
        .post(`/api/sweets/${fakeId}/purchase`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 5
        });

      expect(response.status).toBe(404);
    });
  });

  describe('POST /api/sweets/:id/restock', () => {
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

    it('should restock sweet and increase quantity as admin', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 50
        });

      expect(response.status).toBe(200);
      expect(response.body.quantity).toBe(150);

      const updatedSweet = await Sweet.findById(sweetId);
      expect(updatedSweet?.quantity).toBe(150);
    });

    it('should not restock as regular user', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          quantity: 50
        });

      expect(response.status).toBe(403);
      expect(response.body).toHaveProperty('message');

      const sweet = await Sweet.findById(sweetId);
      expect(sweet?.quantity).toBe(100); // Quantity unchanged
    });

    it('should not restock without authentication', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .send({
          quantity: 50
        });

      expect(response.status).toBe(401);
    });

    it('should not restock with invalid quantity', async () => {
      const response = await request(app)
        .post(`/api/sweets/${sweetId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: -10
        });

      expect(response.status).toBe(400);
    });

    it('should return 404 for non-existent sweet', async () => {
      const fakeId = new mongoose.Types.ObjectId().toString();
      const response = await request(app)
        .post(`/api/sweets/${fakeId}/restock`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          quantity: 50
        });

      expect(response.status).toBe(404);
    });
  });
});

