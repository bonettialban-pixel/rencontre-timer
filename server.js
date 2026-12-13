const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

let waitingUsers = [];
const rooms = {};

const pseudos = ["Renard Bleu", "Ecureuil Curieux", "Hibou Calme", "Loutre Joyeuse", "Chat Sage", "Ours Doux", "Colibri Vif"];
const motsDePasse = ["Tartine au miel", "Nuage d'ete", "Cafe noisette", "Etoile filante", "Menthe fraiche", "Pomme d'api"];
const couleurs = [
  { nom: "Bleu Ocean", hex: "#2563eb" },
  { nom: "Vert Emeraude", hex: "#10b981" },
  { nom: "Orange Soleil", hex: "#f97316" },
  { nom: "Violet Lavande", hex: "#8b5cf6" }
];

function normalize(str) {
  return str.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

io.on('connection', (socket) => {
  socket.on('search', ({ city, spot, duration }) => {
    waitingUsers = waitingUsers.filter(u => u.id !== socket.id);

    const normCity = normalize(city);
    const matchIndex = waitingUsers.findIndex(u => u.normCity === normCity && u.duration === duration);

    if (matchIndex !== -1) {
      const partner = waitingUsers.splice(matchIndex, 1)[0];
      const roomId = `room_${partner.id}_${socket.id}`;

      const p1Pseudo = pseudos[Math.floor(Math.random() * pseudos.length)];
      let p2Pseudo = pseudos[Math.floor(Math.random() * pseudos.length)];
      if (p1Pseudo === p2Pseudo) p2Pseudo += " 2";

      const motDePasse = motsDePasse[Math.floor(Math.random() * motsDePasse.length)];
      const couleur = couleurs[Math.floor(Math.random() * couleurs.length)];
      const chosenSpot = spot.trim() || partner.spot.trim() || "Devant la mairie";

      rooms[roomId] = {
        users: [partner.id, socket.id],
        duration: duration,
        timerStarted: false,
        endTime: null,
        contacts: {}
      };

      socket.join(roomId);
      const partnerSocket = io.sockets.sockets.get(partner.id);
      if (partnerSocket) partnerSocket.join(roomId);

      io.to(partner.id).emit('matched', {
        roomId,
        myPseudo: p1Pseudo,
        partnerPseudo: p2Pseudo,
        city: partner.city,
        spot: chosenSpot,
        duration,
        motDePasse,
        couleur
      });

      io.to(socket.id).emit('matched', {
        roomId,
        myPseudo: p2Pseudo,
        partnerPseudo: p1Pseudo,
        city: city,
        spot: chosenSpot,
        duration,
        motDePasse,
        couleur
      });
    } else {
      waitingUsers.push({
        id: socket.id,
        city: city.trim(),
        normCity,
        spot: spot.trim(),
        duration
      });
    }
  });

  socket.on('cancel_search', () => {
    waitingUsers = waitingUsers.filter(u => u.id !== socket.id);
  });

  socket.on('chat_msg', ({ roomId, sender, text }) => {
    if (rooms[roomId]) {
      io.to(roomId).emit('chat_msg', { sender, text });
    }
  });

  socket.on('start_timer', ({ roomId }) => {
    const room = rooms[roomId];
    if (room && !room.timerStarted) {
      room.timerStarted = true;
      room.endTime = Date.now() + room.duration * 60 * 1000;
      io.to(roomId).emit('timer_started', { endTime: room.endTime });
    }
  });

  socket.on('end_timer_now', ({ roomId }) => {
    if (rooms[roomId]) {
      io.to(roomId).emit('timer_ended');
    }
  });

  socket.on('share_contact', ({ roomId, contact }) => {
    const room = rooms[roomId];
    if (!room) return;
    room.contacts[socket.id] = contact;

    const [u1, u2] = room.users;
    if (room.contacts[u1] && room.contacts[u2]) {
      io.to(u1).emit('mutual_contact', { partnerContact: room.contacts[u2] });
      io.to(u2).emit('mutual_contact', { partnerContact: room.contacts[u1] });
    }
  });

  socket.on('leave_room', ({ roomId }) => {
    if (rooms[roomId]) {
      socket.to(roomId).emit('partner_left');
      delete rooms[roomId];
    }
  });

  socket.on('disconnect', () => {
    waitingUsers = waitingUsers.filter(u => u.id !== socket.id);
    for (const roomId in rooms) {
      if (rooms[roomId].users.includes(socket.id)) {
        socket.to(roomId).emit('partner_left');
        delete rooms[roomId];
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Serveur actif sur le port ${PORT}`));
