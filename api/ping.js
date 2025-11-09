// Works in both module types by exporting both ways.
async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).end(JSON.stringify({ ok: true, time: Date.now() }));
}
module.exports = handler;
module.exports.default = handler;
