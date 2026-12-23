/**
 * Rellena la demo con organizadores y eventos ficticios en Alicante.
 *
 *   node seed.mjs --dry-run   valida los datos sin conectarse a la base de datos
 *   node seed.mjs             los guarda en multimeet_MONGODB_URI (.env.local)
 *
 * Se puede repetir: sustituye los eventos de los organizadores de demo y no
 * toca los de usuarios reales. Las fechas se calculan desde el día en que se
 * ejecuta, así que basta con repetirlo para que la demo vuelva a tener eventos.
 */
import fs from "node:fs";
import mongoose from "mongoose";
import Event from "./src/models/Event.js";
import User from "./src/models/User.js";

const dryRun = process.argv.includes("--dry-run");

const organizers = [
  { slug: "demo-lucia", name: "Lucía (demo)", bio: "Organizo planes tranquilos por Alicante." },
  { slug: "demo-marc", name: "Marc (demo)", bio: "Idiomas, libros y comida." },
  { slug: "demo-nora", name: "Nora (demo)", bio: "Deporte y música en directo." },
].map((organizer) => ({
  ...organizer,
  clerkId: `demo_${organizer.slug}`,
  email: `${organizer.slug}@example.com`,
  username: `@${organizer.slug}`,
  location: "Alicante",
  onboardingCompleted: true,
}));

const demoEvents = [
  {
    title: "Tarde de juegos de mesa",
    description: "Trae tu juego favorito o prueba uno nuevo. Hacemos mesas de cuatro y explicamos las reglas, así que puedes venir sin conocer a nadie.",
    locationText: "Centro de Alicante",
    lat: 38.3463,
    lng: -0.4907,
    categories: ["Gaming", "Social"],
    maxParticipants: 16,
    coverImage: "https://www.dropbox.com/scl/fi/g8y6tnrbvjc8v8zy7ox4g/juegos-mesa.jpg?rlkey=vcl6nde40q2x7tyjgjgpvh4fm&st=5uapgx21&raw=1",
    daysFromNow: 10,
    hour: 18,
    organizer: 0,
  },
  {
    title: "Intercambio de idiomas español-inglés",
    description: "Charlas por parejas en rondas de 15 minutos por idioma. Todos los niveles son bienvenidos.",
    locationText: "Explanada de España, Alicante",
    lat: 38.343,
    lng: -0.4835,
    categories: ["Social", "Professional"],
    maxParticipants: 30,
    coverImage: "https://www.dropbox.com/scl/fi/t9cnzr6d44i24uuny86cj/intercambio-idiomas.jpg?rlkey=ypnh1my5guu8j2kcpvygi9t63&st=v2y9hy0p&raw=1",
    daysFromNow: 17,
    hour: 19,
    organizer: 1,
  },
  {
    title: "Subida al castillo de Santa Bárbara",
    description: "Ruta corta y con desnivel hasta el castillo, con parada para ver la ciudad y el mar. Trae agua y calzado cómodo.",
    locationText: "Castillo de Santa Bárbara, Alicante",
    lat: 38.349,
    lng: -0.478,
    categories: ["Outdoor", "Sports"],
    maxParticipants: 20,
    coverImage: "https://www.dropbox.com/scl/fi/4v5lckzqni4mbfgt64qwg/senderismo-montana.jpg?rlkey=m15giinfsihe8pmezdix2nq8h&st=pxroqeqr&raw=1",
    daysFromNow: 25,
    hour: 10,
    organizer: 2,
  },
  {
    title: "Taller de cerámica para principiantes",
    description: "Aprende a modelar a mano y llévate tu propia taza. Los materiales están incluidos.",
    locationText: "Las Cigarreras, Alicante",
    lat: 38.353,
    lng: -0.488,
    categories: ["Art"],
    maxParticipants: 10,
    coverImage: "https://www.dropbox.com/scl/fi/dggfovoorssatr3zc7326/taller-ceramica.jpg?rlkey=qoxrh2sbdcxak18n8foe49s3t&st=fwwr88mb&raw=1",
    daysFromNow: 39,
    hour: 17,
    organizer: 0,
  },
  {
    title: "Yoga junto al mar",
    description: "Clase suave para empezar el fin de semana. Trae tu esterilla y una sudadera.",
    locationText: "Playa de San Juan, Alicante",
    lat: 38.3725,
    lng: -0.412,
    categories: ["Fitness", "Outdoor"],
    maxParticipants: 25,
    coverImage: "https://www.dropbox.com/scl/fi/k679wlo5kh5x63o3hzil3/yoga-parque.jpg?rlkey=lrwcypnoayoujbikv9wvv04b0&st=ie90fsc8&raw=1",
    daysFromNow: 54,
    hour: 10,
    organizer: 1,
  },
  {
    title: "Club de lectura: ciencia ficción",
    description: "Este mes comentamos «Dune», de Frank Herbert. Puedes venir aunque no lo hayas terminado, pero habrá spoilers.",
    locationText: "Universidad de Alicante, San Vicente del Raspeig",
    lat: 38.3852,
    lng: -0.5139,
    categories: ["Books", "Social"],
    maxParticipants: 12,
    coverImage: "https://www.dropbox.com/scl/fi/idgh2rrtohsilnjtf5cs2/club-lectura.jpg?rlkey=465lovr8zxlyt13xbvvpzea92&st=0tt50jbf&raw=1",
    daysFromNow: 74,
    hour: 18,
    organizer: 2,
  },
  {
    title: "Mercado vegano al aire libre",
    description: "Puestos de comida vegetal, música en directo y charlas cortas sobre cocina.",
    locationText: "Centro de Alicante",
    lat: 38.3488,
    lng: -0.4866,
    categories: ["Food", "Social"],
    maxParticipants: 100,
    coverImage: "https://www.dropbox.com/scl/fi/xtkrvqjuldxkwrxh70q8r/feria-vegana.jpg?rlkey=hruxmfc6h2i1opbc23b7j9rb5&st=6txtj9cp&raw=1",
    daysFromNow: 102,
    hour: 12,
    organizer: 0,
  },
  {
    title: "Concierto indie local",
    description: "Tres bandas de la provincia tocan en directo. Ven pronto, porque el aforo es limitado.",
    locationText: "Las Cigarreras, Alicante",
    lat: 38.353,
    lng: -0.488,
    categories: ["Music"],
    maxParticipants: 80,
    coverImage: "https://www.dropbox.com/scl/fi/5pyf0dfz5j5vsayrr7x2a/concierto-indie.jpg?rlkey=zhgfzq0zn001q035tafv8ih5t&st=orofdvjv&raw=1",
    daysFromNow: 136,
    hour: 21,
    organizer: 1,
  },
];

function loadEnv() {
  if (!process.env.multimeet_MONGODB_URI && fs.existsSync(".env.local")) {
    process.loadEnvFile(".env.local");
  }
  return process.env.multimeet_MONGODB_URI;
}

function buildEvents(authorIds) {
  return demoEvents.map(({ daysFromNow, hour, organizer, ...event }) => {
    const dateTime = new Date();
    dateTime.setDate(dateTime.getDate() + daysFromNow);
    dateTime.setHours(hour, 0, 0, 0);

    return {
      ...event,
      dateTime,
      status: "active",
      author: authorIds[organizer],
      participants: authorIds,
      participantsCount: authorIds.length,
    };
  });
}

async function main() {
  if (dryRun) {
    const ids = organizers.map(() => new mongoose.Types.ObjectId());
    const events = buildEvents(ids);
    for (const organizer of organizers) await new User(organizer).validate();
    for (const event of events) await new Event(event).validate();
    for (const event of events) {
      console.log(event.dateTime.toLocaleString("es-ES"), "-", event.title);
    }
    console.log(`${events.length} eventos válidos. No se ha guardado nada.`);
    return;
  }

  const uri = loadEnv();
  if (!uri) throw new Error("Falta multimeet_MONGODB_URI en .env.local");
  await mongoose.connect(uri);

  const ids = [];
  for (const organizer of organizers) {
    const user = await User.findOneAndUpdate(
      { clerkId: organizer.clerkId },
      { $set: organizer },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    );
    ids.push(user._id);
  }

  // deleteMany no lanza los hooks que borran las portadas de Dropbox, y así
  // las imágenes compartidas de la demo se conservan.
  await Event.deleteMany({ author: { $in: ids } });
  const created = await Event.insertMany(buildEvents(ids));
  console.log(`Guardados ${created.length} eventos de demo.`);
}

try {
  await main();
} catch (error) {
  console.error("Error al rellenar la demo:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
