import { describe, test, expect, afterAll } from '@jest/globals';
import request from 'supertest';
import app from '../dist/app.js';
import pool from '../dist/database.js';

let bookingId;

describe('Booking API', () => {
  test('Health endpoint returns status OK', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('broken');
  });

  test('Rejects booking with missing fields', async () => {
    const response = await request(app)
      .post('/bookings')
      .send({ name: 'Test User' });

    expect(response.status).toBe(400);
  });

  test('Creates a new booking', async () => {
    const response = await request(app)
      .post('/bookings')
      .send({
        name: 'Test User',
        service: 'Consultation',
        date: '2030-12-10',
      });

    expect(response.status).toBe(201);
    bookingId = response.body.id;
    expect(response.body.name).toBe('Test User');
  });

  test('Retrieves existing bookings', async () => {
    const response = await request(app).get('/bookings');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: bookingId }),
      ]),
    );
  });

  test('Cancels an existing booking', async () => {
    expect(bookingId).toBeDefined();

    const response = await request(app)
      .delete(`/bookings/${bookingId}`);

    expect(response.status).toBe(200);
  });
});

afterAll(async () => {
  try {
    if (bookingId !== undefined) {
      await pool.query(
        'DELETE FROM bookings WHERE id = $1',
        [bookingId],
      );
    }
  } finally {
    await pool.end();
  }
});