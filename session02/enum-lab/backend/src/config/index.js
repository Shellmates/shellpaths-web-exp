const PORT = process.env.PORT || 3001;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/bloglab';
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

module.exports = {
  PORT,
  MONGO_URL,
  JWT_SECRET
};
