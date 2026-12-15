import { DiscordSDK } from '@discord/embedded-app-sdk';
import { drawRoom } from './decor.js';
import { createPlayers } from './players.js';

const svg = document.getElementById('room');
const { GAMES, NS } = drawRoom(svg);
const room = createPlayers(svg, GAMES, NS);
const status = document.getElementById('status');

let hideT;
function say(text, ms = 0) {
  status.textContent = text;
  clearTimeout(hideT);
  if (ms) hideT = setTimeout(() => { status.textContent = ''; }, ms);
}

// Discord ouvre l'Activité avec ?frame_id=… dans l'adresse ; ailleurs, on montre un aperçu.
const inDiscord = new URLSearchParams(location.search).has('frame_id');

async function start() {
  if (!inDiscord) {
    say('Aperçu hors Discord : joueurs fictifs');
    room.setPlayers([
      { id: 'a', name: 'Manon', game: 'roulette', me: true },
      { id: 'b', name: 'Kiwi', game: 'slots' },
      { id: 'c', name: 'Lunaa', game: 'blackjack' },
      { id: 'd', name: 'Sora', game: 'holdem' },
      { id: 'e', name: 'Nyx', game: 'tickets' },
      { id: 'f', name: 'Valou', game: 'bar' },
    ]);
    return;
  }
  // L'adresse est https://<id de l'app>.discordsays.com : on en tire l'identifiant de l'app.
  const clientId = location.hostname.split('.')[0];
  try {
    const sdk = new DiscordSDK(clientId);
    say('Connexion à Discord…');
    await sdk.ready();
    say('Bienvenue dans la salle S7. Les joueurs apparaîtront ici dès qu’ils joueront.', 9000);
    suivreLaSalle();
  } catch (e) {
    console.error(e);
    say('Impossible de se connecter à Discord. Ferme et relance l’Activité.');
  }
}

// Toutes les 3 secondes, on demande à Bot-Alli qui joue à quoi
// (mappage d'URL « /bot » → bot-alli.onrender.com dans le portail Discord).
function suivreLaSalle() {
  const maj = async () => {
    try {
      const r = await fetch('/bot/api/salle', { cache: 'no-store' });
      if (!r.ok) return;
      const { joueurs = [] } = await r.json();
      room.setPlayers(joueurs.map(j => ({
        id: String(j.id),
        name: String(j.name ?? '').slice(0, 32),
        game: j.game,
        avatar: typeof j.avatar === 'string' && j.avatar.startsWith('/cdn/') ? j.avatar : undefined,
      })));
    } catch { /* Bot-Alli injoignable : on réessaie au prochain tour */ }
  };
  maj();
  setInterval(maj, 3000);
}

start();
// Pour les étapes suivantes : le serveur temps réel appellera room.setPlayers([...]).
window.s7room = room;
