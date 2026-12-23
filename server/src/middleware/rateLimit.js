import { rateLimit } from 'express-rate-limit'
import config from '../shared/index.js'

const limiter = rateLimit({
	windowMs: config.rateLimit.windowMs,
	limit: config.rateLimit.maxRequests,
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})

// Apply the rate limiting middleware to all requests.
export default limiter