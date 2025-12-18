const events = require('../data/events');

function getAllEvents(req, res) {
  res.json(events);
}

function getEventById(req, res) {
  const { id } = req.params;
  const event = events.find(ev => ev.id === Number(id));

  if (!event) {
    return res.status(404).json({ message: 'Evento não encontrado' });
  }

  res.json(event);
}

module.exports = {
  getAllEvents,
  getEventById
};
