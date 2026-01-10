const crypto = require('crypto');
const mongoose = require('mongoose');
const User = require('../models/User');
const { JWT_SECRET } = require('../config');

function base64urlEncode(value) {
  const buffer = Buffer.isBuffer(value)
    ? value
    : Buffer.from(JSON.stringify(value));
  return buffer
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function base64urlDecode(value) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
  return Buffer.from(padded, 'base64').toString('utf8');
}

function base64urlDecodeToBuffer(value) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), '=');
  return Buffer.from(padded, 'base64');
}

function signJwt(payload) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const issuedAt = Math.floor(Date.now() / 1000);
  const exp = issuedAt + 2 * 60 * 60;
  const fullPayload = { ...payload, iat: issuedAt, exp };
  const data = `${base64urlEncode(header)}.${base64urlEncode(fullPayload)}`;
  const signature = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(data)
    .digest();
  return `${data}.${base64urlEncode(signature)}`;
}

function verifyJwt(token) {
  const parts = token.split('.');
  if (parts.length !== 3) {
    return null;
  }

  const [encodedHeader, encodedPayload, encodedSignature] = parts;
  let header;
  let payload;

  try {
    header = JSON.parse(base64urlDecode(encodedHeader));
    payload = JSON.parse(base64urlDecode(encodedPayload));
  } catch (error) {
    return null;
  }

  if (header?.alg !== 'HS256') {
    return null;
  }

  const data = `${encodedHeader}.${encodedPayload}`;
  const expected = crypto
    .createHmac('sha256', JWT_SECRET)
    .update(data)
    .digest();
  const signature = base64urlDecodeToBuffer(encodedSignature);

  if (signature.length !== expected.length) {
    return null;
  }
  if (!crypto.timingSafeEqual(signature, expected)) {
    return null;
  }

  const now = Math.floor(Date.now() / 1000);
  if (payload?.exp && now >= payload.exp) {
    return null;
  }

  return payload;
}

function getTokenFromHeader(req) {
  const authHeader = String(req.header('authorization') || '');
  const [scheme, token] = authHeader.split(' ');
  if (!scheme || scheme.toLowerCase() !== 'bearer' || !token) {
    return null;
  }
  return token;
}

async function requireAuth(req, res, next) {
  const token = getTokenFromHeader(req);
  if (!token) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  const payload = verifyJwt(token);
  if (!payload?.sub || !mongoose.Types.ObjectId.isValid(payload.sub)) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  const user = await User.findById(payload.sub).lean();
  if (!user) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  req.user = user;
  return next();
}

function signToken(user) {
  return signJwt({ sub: user._id.toString(), username: user.username });
}

module.exports = { requireAuth, signToken };
