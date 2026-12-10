import { rateLimit } from 'express-rate-limit';

/**
 * Global rate limiter applied to all routes.
 * Allows 100 requests every 15 minutes.
 */
export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per `window`
  standardHeaders: 'draft-7', // Sends standard RateLimit-* headers
  legacyHeaders: false, // Disables X-RateLimit-* headers
  message: 'Too many requests from this IP, please try again after 15 minutes.',
});

/**
 * Strict rate limiter for the routes that handle credentials
 * (POST /user/login and POST /user/signup).
 * Allows only 5 attempts every 5 minutes per IP, shared across both routes.
 */
export const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  limit: 5, // Limit each IP to 5 login attempts per window
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: {
    error: 'Too many attempts. Please try again in 5 minutes.'
  },
  // In Express with EJS/views, we can render a page instead of sending JSON:
  handler: (req, res, next, options) => {
    res.status(options.statusCode).render('login', {
      error: options.message.error
    });
  }
});