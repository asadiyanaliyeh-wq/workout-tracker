const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = { id: decoded.id, username: decoded.username };

      next(); 
    } catch (err) {
      console.error(err);
      return res.status(401).json({ message: 'توکن نامعتبر است - لطفاً دوباره وارد شوید' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'هیچ توکنی ارسال نشده - دسترسی ممنوع' });
  }
};

module.exports = { protect };