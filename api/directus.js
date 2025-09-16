const { createDirectus } = require('directus');

module.exports = async (req, res) => {
  const directus = createDirectus();
  return directus(req, res);
};