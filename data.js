/* ============================================================
   BALLKNOWLEDGE ACADEMY — data.js
   ------------------------------------------------------------
   ÚNICO archivo que necesitas tocar para actualizar la web.
   No hace falta saber programar: solo copia/pega bloques
   siguiendo el mismo formato y respeta las comas.
   ============================================================ */


/* ------------------------------------------------------------
   0) SISTEMA DE PUNTUACIÓN (las categorías de las reseñas)
   ------------------------------------------------------------
   Esta lista define QUÉ categorías se puntúan en cada reseña
   y en qué orden se muestran. Si quieres añadir, quitar o
   renombrar una categoría, hazlo aquí y se actualizará en
   automático en todas las tarjetas de "Reseñas".

   "key"   -> identificador interno (no lo toques, se usa para
              enlazar con el número dentro de cada anime)
   "emoji" -> el icono que aparece delante
   "label" -> el texto que se muestra
------------------------------------------------------------ */
const ESTADISTICAS = [
  { key: "opEd",             emoji: "🎵", label: "OP/ED" },
  { key: "queso",            emoji: "🧀", label: "Queso" },
  { key: "personalidadQueso", emoji: "🎭", label: "Personalidad Queso" },
  { key: "cocina",           emoji: "🍳", label: "Cocina" },
  { key: "prota",            emoji: "⭐", label: "Prota" },
  { key: "animacion",        emoji: "🎨", label: "Animación" },
  { key: "trama",            emoji: "📖", label: "Trama" },
  { key: "historia",         emoji: "📜", label: "Historia" },
  { key: "fanService",       emoji: "🔥", label: "Fan Service" },
  { key: "fantasia",         emoji: "🧙", label: "Fantasía" },
  { key: "perSec",           emoji: "👥", label: "Per. Sec" },
  { key: "aprendizaje",      emoji: "🧠", label: "Aprendizaje" },
  { key: "actualHappiness",  emoji: "💗", label: "Actual Happiness" },
  { key: "final",            emoji: "🏁", label: "Final" }
];

/* Si añades una categoría nueva arriba, recuerda añadir su
   número correspondiente dentro de "subnotas" en cada anime
   de ANIME_COMPLETADOS (si no la pones, se mostrará como "-"). */


/* ------------------------------------------------------------
   1) RESEÑAS (animes ya vistos) — formato Notion
   ------------------------------------------------------------
   Cada anime tiene una nota final ("nota") y un desglose
   ("subnotas") con una entrada por cada categoría definida
   arriba en ESTADISTICAS. Usa "null" (sin comillas) para
   cualquier valor que todavía no hayas puntuado — se mostrará
   como "?" en vez de romper la tarjeta.

   Para AÑADIR un anime nuevo: copia un bloque { ... } entero,
   pégalo dentro de los corchetes y rellena tus datos.
------------------------------------------------------------ */
const ANIME_COMPLETADOS = [
  {
    nombre: "Nisekoi",
    imagen: "images/nisekoi.jpg",
    nota: null,
    subnotas: { opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null, animacion: null, trama: null, historia: null, fanService: null, fantasia: null, perSec: null, aprendizaje: null, actualHappiness: null, final: null }
  },
  {
    nombre: "The Quintessential Quintuplets",
    imagen: "images/the-quintessential-quintuplets.jpg",
    nota: 9,
    subnotas: {
      opEd: 8, queso: 10, personalidadQueso: 9, cocina: 10, prota: 5,
      animacion: 8, trama: 7, historia: 9.5, fanService: 10,
      fantasia: 10, perSec: 5, actualHappiness: 9.5, aprendizaje: 7, final: 10
    }
  },
  {
    nombre: "My Dress Up Darling",
    imagen: "images/my-dress-up-darling.webp",
    nota: 9,
    subnotas: {
      opEd: 9.5, queso: 9, personalidadQueso: 9, cocina: 9, prota: 9,
      animacion: 9.5, trama: 9, historia: 8, fanService: 9,
      fantasia: 7, perSec: 9, actualHappiness: 9, aprendizaje: 5, final: null
    }
  },
  {
    nombre: "The Fragant Flower Blooms With Dignity",
    imagen: "images/the-fragant-flower-blooms-with-dignity.webp",
    nota: 9,
    subnotas: {
      opEd: 8.5, queso: 8.5, personalidadQueso: 9, cocina: 7.5, prota: 9.5,
      animacion: 9.5, trama: 8, historia: 8.5, fanService: 0,
      fantasia: 5, perSec: 8.5, actualHappiness: 8.5, aprendizaje: 6.5, final: 10
    }
  },
  {
    nombre: "Call Of The Night",
    imagen: "images/call-of-the-night.jpg",
    nota: 8,
    subnotas: {
      opEd: 9, queso: 8, personalidadQueso: 9, cocina: 8, prota: 7,
      animacion: 8, trama: 8, historia: 8, fanService: 7,
      fantasia: 10, perSec: 9, actualHappiness: 6, aprendizaje: 5, final: 9
    }
  },
  {
    nombre: "Darling In The FranXX",
    imagen: "images/darling-in-the-franxx.jpg",
    nota: 7,
    subnotas: {
      opEd: 9, queso: 8, personalidadQueso: 7, cocina: 7, prota: 7,
      animacion: 9, trama: 7, historia: 8, fanService: 8,
      fantasia: 10, perSec: 7, actualHappiness: 5, aprendizaje: 5, final: 8
    }
  },
  {
    nombre: "Your Lie In April",
    imagen: "images/your-lie-in-april.png",
    nota: 10,
    subnotas: {
      opEd: 10, queso: 10, personalidadQueso: 9, cocina: 10, prota: 10,
      animacion: 9, trama: 9, historia: 9, fanService: 0,
      fantasia: 5, perSec: 9, actualHappiness: 1, aprendizaje: 9, final: 10
    }
  },
  {
    nombre: "Gals Can´t Be Kind To Otakus",
    imagen: "images/gals-can-t-be-kind-to-otakus.jpg",
    nota: 7,
    subnotas: {
      opEd: 10, queso: 9, personalidadQueso: 7.5, cocina: 7, prota: 7,
      animacion: 9, trama: 6, historia: 6, fanService: 7,
      fantasia: 10, perSec: 5, actualHappiness: 7.5, aprendizaje: 5, final: 6
    }
  },
	{
    nombre: "Witch Watch",
    imagen: "images/witchwatch.jpg",
    nota: 8,
    subnotas: {
      opEd: 10, queso: 8, personalidadQueso: 8, cocina: 6, prota: 8,
      animacion: 9, trama: 8, historia: 8, fanService: 4,
      fantasia: 10, perSec: 8, actualHappiness: 10, aprendizaje: 5, final: null
    }
  },
  {
    nombre: "Rascal Does Not Dream Of Bunny Girl Senpai",
    imagen: "images/rascal-does-not-dream-of-bunny-girl-senpai.jpg",
    nota: 8,
    subnotas: {
      opEd: 10, queso: 9, personalidadQueso: 9.5, cocina: 7, prota: 10,
      animacion: 8, trama: 9, historia: 10, fanService: 3,
      fantasia: 10, perSec: 10, actualHappiness: 6.5, aprendizaje: 8.5, final: null
    }
  },
  {
    nombre: "Cyberpunk: Edgerunners",
    imagen: "images/cyberpunk-edgerunners.jpeg",
    nota: 9,
    subnotas: {
      opEd: null, queso: 9, personalidadQueso: 8, cocina: 8, prota: 10,
      animacion: 9, trama: 8, historia: 9, fanService: 8,
      fantasia: 10, perSec: 8, actualHappiness: 2, aprendizaje: 6, final: 10
    }
  },
  {
    nombre: "A Silent Voice",
    imagen: "images/a-silent-voice.webp",
    nota: 9,
    subnotas: {
      opEd: 5, queso: 6.5, personalidadQueso: 7.5, cocina: 7, prota: 9,
      animacion: 8.5, trama: 10, historia: 9.5, fanService: 0,
      fantasia: 6.5, perSec: 6.5, actualHappiness: 4, aprendizaje: 8, final: 9
    }
  },
  {
    nombre: "Violet Evergarden",
    imagen: "images/violet-evergarden.webp",
    nota: 10,
    subnotas: {
      opEd: 8, queso: 9, personalidadQueso: 9, cocina: 10, prota: 10,
      animacion: 10, trama: 10, historia: 10, fanService: 0,
      fantasia: 8, perSec: 10, actualHappiness: 2, aprendizaje: 9, final: 10
    }
  },
  {
    nombre: "The Dangers In My Heart",
    imagen: "images/the-dangers-in-my-heart.webp",
    nota: 6,
    subnotas: {
      opEd: 5, queso: 8, personalidadQueso: 5.5, cocina: 6.5, prota: 3,
      animacion: 7, trama: 6, historia: 3.5, fanService: 10,
      fantasia: 10, perSec: 7, actualHappiness: 5, aprendizaje: 2.5, final: 6
    }
  },
  {
    nombre: "Kaguya-sama",
    imagen: "images/kaguya-sama.jpg",
    nota: 10,
    subnotas: {
      opEd: 10, queso: 8.5, personalidadQueso: 7.5, cocina: 10, prota: 10,
      animacion: 9, trama: 9, historia: 10, fanService: 8,
      fantasia: 5, perSec: 10, actualHappiness: 10, aprendizaje: 9.5, final: 9
    }
  },
 	{
	nombre: "Overflow",
	imagen: "images/overflow.jpg",
	nota: 3,
    subnotas: {
      opEd: 0, queso: 10, personalidadQueso: 3, cocina: 0, prota: 4,
      animacion: 7, trama: 0, historia: 2, fanService: 10,
      fantasia: 10, perSec: 0, actualHappiness: 3, aprendizaje: 4
	}
   },
	{
	nombre: "Plastic Memories",
	imagen: "images/plastic-memories.jpg",
	nota: 6,
    subnotas: {
      opEd: 8, queso: 6, personalidadQueso: 5, cocina: 5.5, prota: 6.5,
      animacion: 5, trama: 8, historia: 5.5, fanService: 4,
      fantasia: 10, perSec: 6, actualHappiness: 2, aprendizaje: 6, final: 6
	}
   },
	{
	nombre: "Horimiya",
	imagen: "images/horimiya.webp",
	nota: 6,
    subnotas: {
      opEd: 7.5, queso: 7, personalidadQueso: 5, cocina: 5, prota: 5.5,
      animacion: 8, trama: 5, historia: 6, fanService: 2.5,
      fantasia: 5.5, perSec: 6, actualHappiness: 2, aprendizaje: 10, final: 4
	}
   },
   {
	nombre: "Doki Doki Literature Club",
	imagen: "images/doki.jpg",
	nota: 9,
    subnotas: {
      opEd: 10, queso: 9.5, personalidadQueso: 9, cocina: 9.5, prota: 8,
      animacion: 6, trama: 9, historia: 10, fanService: 7,
      fantasia: 9, perSec: 10, actualHappiness: 5.5, aprendizaje: 6.5, final: 10
	}
   },
   {
	nombre: "La Súcubo Seria Hiiragi-san",
	imagen: "images/sucubo.jpg",
	nota: 9,
    subnotas: {
      queso: 10, personalidadQueso: 10, cocina: 10, prota: 10,
      animacion: 8, trama: 8, historia: 9, fanService: 10,
      fantasia: 10, perSec: 6, actualHappiness: 8, aprendizaje: 9, final: 10
	}
   },
   {
	nombre: "Miss kobayashi´s Dragon Maid",
	imagen: "images/kobayashi.jpg",
	nota: null,
    subnotas: {
      opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null,
      animacion: null, trama: null, historia: null, fanService: null,
      fantasia: null, perSec: null, actualHappiness: null, aprendizaje: null, final: null
	}
   },
	 {
	nombre: "My Love Story with Yamada-kun at Lv999",
	imagen: "images/my-love-story-with-yamada-kun-at-lv999.avif",
	nota: 8,
    subnotas: {
      opEd: 9, queso: 8, personalidadQueso: 8.5, cocina: 7.5, prota: 8,
      animacion: 8.5, trama: 8, historia: 8, fanService: 0,
      fantasia: 7, perSec: 7.5, actualHappiness: 8.5, aprendizaje: 7, final: 7.5
	}
   },
	{
	nombre: "Alya Sometimes Hides Her Feelings In Russian",
	imagen: "images/alya-sometimes-hides-her-feelings-in-russian.jpg",
	nota: 8,
    subnotas: {
      opEd: 10, queso: 10, personalidadQueso: 8, cocina: 7.5, prota: 9,
      animacion: 10, trama: 7, historia: 7, fanService: 8,
      fantasia: 9, perSec: 6, actualHappiness: 7, aprendizaje: 6, final: 8
	}
   },
		{
	nombre: "Weathering With You",
	imagen: "images/weathering-with-you.avif",
	nota: 7,
    subnotas: {
      opEd: 8, queso: 7, personalidadQueso: 9, cocina: 6, prota: 6,
      animacion: 8, trama: 6, historia: 7, fanService: 3,
      fantasia: 10, perSec: 6, actualHappiness: 5, aprendizaje: 6, final: 6
	}
   },
{
	nombre: "You And I Are Polar Opposites",
	imagen: "images/you-and-i-are-polar-opposites.jpg",
	nota: 7,
    subnotas: {
      opEd: 8, queso: 7, personalidadQueso: 9, cocina: 6, prota: 6,
      animacion: 8, trama: 6, historia: 7, fanService: 3,
      fantasia: 10, perSec: 6, actualHappiness: 5, aprendizaje: 6, final: 6
	}
   },
{
	nombre: "Toradora!",
	imagen: "images/toradora.avif",
	nota: 7,
    subnotas: {
      opEd: 8, queso: 7, personalidadQueso: 9, cocina: 6, prota: 6,
      animacion: 8, trama: 6, historia: 7, fanService: 3,
      fantasia: 10, perSec: 6, actualHappiness: 5, aprendizaje: 6, final: 6
	}
   },
  {
    nombre: "Yamada-kun and the Seven Witches",
    imagen: "images/yamada-kun-and-the-seven-witches.jpg",
    nota: null,
    subnotas: { opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null, animacion: null, trama: null, historia: null, fanService: null, fantasia: null, perSec: null, aprendizaje: null, actualHappiness: null, final: null }
  }
,
  {
    nombre: "The Ramparts Of Ice",
    imagen: "images/the-ramparts-of-ice.jpg",
    nota: null,
    subnotas: { opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null, animacion: null, trama: null, historia: null, fanService: null, fantasia: null, perSec: null, aprendizaje: null, actualHappiness: null, final: null }
  },
  {
    nombre: "Smoking Behind the Supermarket with You",
    imagen: "images/smoking.jpg",
    nota: null,
    subnotas: { opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null, animacion: null, trama: null, historia: null, fanService: null, fantasia: null, perSec: null, aprendizaje: null, actualHappiness: null, final: null }
  },
  {
    nombre: "Our Dating Story: The Experienced You and the Inexperienced Me",
    imagen: "images/our-dating-story-the-experienced-you-and-the-inexperienced-me.jpg",
    nota: null,
    subnotas: { opEd: null, queso: null, personalidadQueso: null, cocina: null, prota: null, animacion: null, trama: null, historia: null, fanService: null, fantasia: null, perSec: null, aprendizaje: null, actualHappiness: null, final: null }
  }
];


/* ------------------------------------------------------------
   2) PLANEADOS (animes que tocan a continuación)
   ------------------------------------------------------------
   "prioridad": true  -> se marca con ⭐ como "quiero verlo ya"
   "etiqueta": texto corto opcional para tu propia clasificación
               (déjalo como "" si no quieres ninguna etiqueta)
   "comentario": opcional, por qué te interesa este anime
------------------------------------------------------------ */
const ANIME_PLANEADOS = [
  { nombre: "The Angel Next Door Spoils Me Rotten", imagen: "images/the-angel-next-door-spoils-me-rotten.webp", prioridad: true, etiqueta: "" },
  { nombre: "I Want to Eat Your Pancreas", imagen: "images/i-want-to-eat-your-pancreas.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Monogatari", imagen: "images/monogatari.webp", prioridad: false, etiqueta: "" },
  { nombre: "High School DxD", imagen: "images/high-school-dxd.png", prioridad: false, etiqueta: "H" },
  { nombre: "Josee, the Tiger and the Fish", imagen: "images/josee-the-tiger-and-the-fish.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Orange", imagen: "images/orange.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Golden Time", imagen: "images/golden-time.jpg", prioridad: false, etiqueta: "" },
    { nombre: "Blue Box", imagen: "images/blue-box.jpg", prioridad: true, etiqueta: "" },
  { nombre: "More Than a Married Couple, But Not Lovers", imagen: "images/more-than-a-married-couple-but-not-lovers.jpg", prioridad: true, etiqueta: "" },
  { nombre: "The 100 Girlfriends Who Really, Really, Really, Really, REALLY Love You", imagen: "images/the-100-girlfriends-who-really-really-really-really-really-love-you.webp", prioridad: false, etiqueta: "" },
  { nombre: "Oregairu", imagen: "images/oregairu.webp", prioridad: false, etiqueta: "" },
  { nombre: "Fruits Basket", imagen: "images/fruits-basket.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Just Because!", imagen: "images/just-because.png", prioridad: false, etiqueta: "" },
  { nombre: "Komi Can't Communicate", imagen: "images/komi-can-t-communicate.avif", prioridad: false, etiqueta: "" },
  { nombre: "Masamune-kun's Revenge", imagen: "images/masamune-kun-s-revenge.webp", prioridad: false, etiqueta: "" },
  { nombre: "A Galaxy Next Door", imagen: "images/a-galaxy-next-door.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Kubo Won't Let Me Be Invisible", imagen: "images/kubo-won-t-let-me-be-invisible.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Boarding School Juliet", imagen: "images/boarding-school-juliet.jpg", prioridad: false, etiqueta: "" },
  { nombre: "We Never Learn", imagen: "images/we-never-learn.png", prioridad: false, etiqueta: "" },
  { nombre: "Haganai", imagen: "images/haganai.webp", prioridad: false, etiqueta: "" },
  { nombre: "Saekano: How to Raise a Boring Girlfriend", imagen: "images/saekano-how-to-raise-a-boring-girlfriend.webp", prioridad: false, etiqueta: "" },
  { nombre: "Wotakoi: Love Is Hard for Otaku", imagen: "images/wotakoi-love-is-hard-for-otaku.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Café Terrace and Its Goddesses", imagen: "images/the-caf-terrace-and-its-goddesses.webp", prioridad: false, etiqueta: "" },
  { nombre: "Science Fell in Love, So I Tried to Prove It", imagen: "images/science-fell-in-love-so-i-tried-to-prove-it.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Okitsura", imagen: "images/okitsura.jpe", prioridad: false, etiqueta: "" },
  { nombre: "Hokkaido Gals Are Super Adorable!", imagen: "images/hokkaido-gals-are-super-adorable.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Dealing With The Mikadono Sisters Is A Breeze", imagen: "images/dealing-with-the-mikadono-sisters-is-a-breeze.jpg", prioridad: true, etiqueta: "" },
  { nombre: "I Have a Crush at Work", imagen: "images/crush.jpg", prioridad: false, etiqueta: "" },
  { nombre: "7th Time Loop", imagen: "images/loop.jpg", prioridad: false, etiqueta: "" },
  { nombre: "My Happy Marriage", imagen: "images/marriage.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Aharen-san wa Hakarenai", imagen: "images/aharen.jpg", prioridad: false, etiqueta: "" },
  { nombre: "TONIKAWA: Over the Moon for You", imagen: "images/tonikawa.webp", prioridad: false, etiqueta: "" },
  { nombre: "Don't Toy With Me Miss Nagatoro", imagen: "images/don-t-toy-with-me-miss-nagatoro.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Shiunji Family Children", imagen: "images/shiunji.jpg", prioridad: false, etiqueta: "" },
  { nombre: "To Every You I've Loved Before", imagen: "images/you.jpe", prioridad: false, etiqueta: "" },
  { nombre: "My Teen Romantic Comedy SNAFU", imagen: "images/snafu.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Uzaki-chan Wants to Hang Out!", imagen: "images/uzaki.jpg", prioridad: true, etiqueta: "" },
  { nombre: "ranma 1-2", imagen: "images/ranma.jpeg", prioridad: false, etiqueta: "" },
  { nombre: "My Love Story!", imagen: "images/story.png", prioridad: false, etiqueta: "" },
  { nombre: "GAMERS!", imagen: "images/gamers.avif", prioridad: false, etiqueta: "" },
  { nombre: "NANA", imagen: "images/nana.jpg", prioridad: false, etiqueta: "" },
  { nombre: "higehiro after being rejected i shaved and took in a high school runaway", imagen: "images/higehiro.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Pet Girl of Sakurasou", imagen: "images/pet.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Kamisama Kiss", imagen: "images/kamisama.webp", prioridad: false, etiqueta: "" },
  { nombre: "Tomo-chan is a Girl!", imagen: "images/tomo.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Spice and Wolf", imagen: "images/spice.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Ancient Magus' Bride", imagen: "images/magus.webp", prioridad: false, etiqueta: "" },
  { nombre: "Sankarea: Undying Love", imagen: "images/sankarea.webp", prioridad: false, etiqueta: "" },
  { nombre: "ReLIFE", imagen: "images/life.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Monthly Girls' Nozaki-kun", imagen: "images/month.jpg", prioridad: false, etiqueta: "" },
  { nombre: "My Little Monster", imagen: "images/monster.webp", prioridad: false, etiqueta: "" },
  { nombre: "Recovery of an MMO Junkie", imagen: "images/mmo.jpg", prioridad: false, etiqueta: "" },
  { nombre: "How to Raise a Boring Girlfriend", imagen: "images/boring.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Snow White with the Red Hair", imagen: "images/roja.webp", prioridad: false, etiqueta: "" },
  { nombre: "Blue Spring Ride", imagen: "images/blue.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Love, Chunibyo & Other Delusions!", imagen: "images/chunibyo.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Umamusume: Pretty Derby", imagen: "images/umamusume.jpg", prioridad: false, etiqueta: "" },
  { nombre: "From Me To You", imagen: "images/me.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Love Unseen Beneath the Clear Night Sky", imagen: "images/unseen.jpg", prioridad: false, etiqueta: "" },
  { nombre: "A Sign of Affection", imagen: "images/afection.webp", prioridad: false, etiqueta: "" },
  { nombre: "Insomniacs After School", imagen: "images/insomniacs.webp", prioridad: false, etiqueta: "" },
  { nombre: "The Duke of Death and His Maid", imagen: "images/duke.webp", prioridad: false, etiqueta: "" },
  { nombre: "A Condition Called Love", imagen: "images/condition.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Skip and Loafer", imagen: "images/skip.webp", prioridad: false, etiqueta: "" },
  { nombre: "Tsuki ga Kirei", imagen: "images/tsuki.jpg", prioridad: false, etiqueta: "" },
  { nombre: "My Stepmom's Daughter Is My Ex", imagen: "images/ex.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Ice Guy and His Cool Female Colleague", imagen: "images/ice.avif", prioridad: false, etiqueta: "" },
  { nombre: "A Couple of Cuckoos", imagen: "images/harem.webp", prioridad: false, etiqueta: "" },
  { nombre: "The Dreaming Boy Is a Realist", imagen: "images/realist.webp", prioridad: false, etiqueta: "" },
  { nombre: "Pseudo Harem", imagen: "images/pseudo.jpg", prioridad: false, etiqueta: "" },
  { nombre: "The Girl I Like Forgot Her Glasses", imagen: "images/glasses.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Shikimori's Not Just a Cutie", imagen: "images/cutie.jpg", prioridad: false, etiqueta: "" },
  { nombre: "CLANNAD", imagen: "images/clannad.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Kokoro Connect", imagen: "images/connect.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Bloom Into You", imagen: "images/Bloom Into You.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Scum's Wish", imagen: "images/scums.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Nagi-Asu: A Lull in the Sea", imagen: "images/nagi.jpg", prioridad: false, etiqueta: "" },
  { nombre: "White Album 2", imagen: "images/album.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Ouran High School Host Club", imagen: "images/club.webp", prioridad: false, etiqueta: "" },
  { nombre: "Paradise Kiss", imagen: "images/kiss.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Natsuyuki Rendezvous", imagen: "images/fantasma.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Taisho Otome Fairy Tale", imagen: "images/tale.jpg", prioridad: false, etiqueta: "" },
  { nombre: "My Wife Has No Emotion", imagen: "images/robot.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Senpai Is an Otokonoko", imagen: "images/senpai.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Tamon's B-Side", imagen: "images/bl.webp", prioridad: false, etiqueta: "" },
  { nombre: "Love Through a Prism", imagen: "images/Love Through a Prism.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Love After World Domination", imagen: "images/domination.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Romantic Killer", imagen: "images/killer.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Kiss Him, Not Me!", imagen: "images/him.webp", prioridad: false, etiqueta: "" },
  { nombre: "Maid-sama!", imagen: "images/Maid-sama!.jpg", prioridad: false, etiqueta: "" },
  { nombre: "Makeine: Too Many Losing Heroines!", imagen: "images/heroines.jpg", prioridad: false, etiqueta: "" }
];


/* ------------------------------------------------------------
   3) CALENDARIO (qué toca ver cada día)
   ------------------------------------------------------------
   La clave es la fecha en formato "AAAA-MM-DD" (año-mes-día,
   siempre con dos dígitos en mes y día).
   Puedes programar tantos días futuros como quieras: la web
   solo mostrará el día de HOY como principal, pero guardará
   el resto para cuando llegue su turno.
   Si un día no tiene episodios, simplemente no lo incluyas.

   OJO: ya NO hace falta poner "imagen" aquí. La web busca
   automáticamente la imagen de ese anime en ANIME_COMPLETADOS
   o ANIME_PLANEADOS por el nombre, así que si pones la imagen
   una sola vez (en su reseña o en planeados) se actualiza sola
   en el calendario, en la portada y en cualquier otro sitio
   donde aparezca ese mismo anime. Solo asegúrate de escribir
   el nombre EXACTAMENTE igual que en esas listas.
------------------------------------------------------------ */
const CALENDARIO = {
  "2027-01-01": [
    { anime: "The Duke of Death and His Maid", episodio: 5 },
    { anime: "The Duke of Death and His Maid", episodio: 6 }
  ],
  "2027-01-02": [
    { anime: "The Duke of Death and His Maid", episodio: 7 },
    { anime: "The Duke of Death and His Maid", episodio: 8 }
  ],
  "2027-01-03": [
    { anime: "The Duke of Death and His Maid", episodio: 9 },
    { anime: "The Duke of Death and His Maid", episodio: 10 }
  ],
  "2027-01-04": [
    { anime: "The Duke of Death and His Maid", episodio: 11 },
    { anime: "The Duke of Death and His Maid", episodio: 12 }
  ],
  "2027-01-05": [
    { anime: "The Duke of Death and His Maid", episodio: 13 },
    { anime: "The Duke of Death and His Maid", episodio: 14 }
  ],
  "2027-01-06": [
    { anime: "The Duke of Death and His Maid", episodio: 15 },
    { anime: "The Duke of Death and His Maid", episodio: 16 }
  ],
  "2027-01-07": [
    { anime: "The Duke of Death and His Maid", episodio: 17 },
    { anime: "The Duke of Death and His Maid", episodio: 18 }
  ],
  "2027-01-08": [
    { anime: "The Duke of Death and His Maid", episodio: 19 },
    { anime: "The Duke of Death and His Maid", episodio: 20 }
  ],
  "2027-01-09": [
    { anime: "The Duke of Death and His Maid", episodio: 21 },
    { anime: "The Duke of Death and His Maid", episodio: 22 }
  ],
  "2027-01-10": [
    { anime: "The Duke of Death and His Maid", episodio: 23 },
    { anime: "The Duke of Death and His Maid", episodio: 24 }
  ],
  "2027-01-11": [
    { anime: "The Duke of Death and His Maid", episodio: 25 },
    { anime: "The Duke of Death and His Maid", episodio: 26 }
  ],
  "2027-01-12": [
    { anime: "The Duke of Death and His Maid", episodio: 27 },
    { anime: "The Duke of Death and His Maid", episodio: 28 }
  ],
  "2027-01-13": [
    { anime: "The Duke of Death and His Maid", episodio: 29 },
    { anime: "The Duke of Death and His Maid", episodio: 30 }
  ],
  "2027-01-14": [
    { anime: "The Duke of Death and His Maid", episodio: 31 },
    { anime: "The Duke of Death and His Maid", episodio: 32 }
  ],
  "2027-01-15": [
    { anime: "The Duke of Death and His Maid", episodio: 33 },
    { anime: "The Duke of Death and His Maid", episodio: 34 }
  ],
  "2027-01-16": [
    { anime: "The Duke of Death and His Maid", episodio: 35 },
    { anime: "The Duke of Death and His Maid", episodio: 36 }
  ]
};;


/* ------------------------------------------------------------
   4) PORTADA — imagen parallax y gifs decorativos
   ------------------------------------------------------------
   IMAGEN_PARALLAX: ruta a la imagen que quieres que se mueva
   con efecto parallax en la portada. Mientras no la pongas,
   se muestra un marcador de posición rosa.

   GIFS_DECORATIVOS: lista de rutas a tus gifs. Aparecen
   repartidos por la sección "de fondo" de la home, cada uno
   con un tamaño y una rotación distinta para que parezca
   desordenado. Añade o quita líneas libremente (funciona con
   cualquier cantidad, de 0 en adelante).
------------------------------------------------------------ */
const IMAGEN_PARALLAX = "images/parallax-hero.png";

const IMAGEN_LOGIN = "images/login-imagen.png"; // si no la subes, se ve un 🎓 en su lugar

const GIFS_DECORATIVOS = [
  "images/gif1.gif",
  "images/gif2.gif",
  "images/gif3.gif",
  "images/gif4.gif",
  "images/gif5.gif",
  "images/gif6.gif",
  "images/gif7.gif",
  "images/gif8.gif"
];


/* ------------------------------------------------------------
   5) LISTAS — la playlist de Spotify
   ------------------------------------------------------------
   LINK_SPOTIFY: pega aquí el link de vuestra lista cuando lo
   tengas. Mientras esté vacío ("") se mostrará un aviso en su
   lugar en vez de un botón roto.

   IMAGEN_PLAYLIST: ruta a la portada/captura de la playlist.
   Mientras no la pongas, sale un marcador de posición.
------------------------------------------------------------ */
const LINK_SPOTIFY = "https://open.spotify.com/playlist/7BKyZr5MCvESZhlIkn7FNK?si=bvEhiB9kRgOY4I4MdwX0qA";
const IMAGEN_PLAYLIST = "images/playlist-cover.jpg";

/* ------------------------------------------------------------
   6) COMUNIDAD — vídeo vertical y fotos
   ------------------------------------------------------------
   VIDEO_COMUNIDAD: ruta a un vídeo (formato vertical, tipo
   móvil) que quieras mostrar. Mientras esté vacío ("") se
   muestra un marcador de posición en su lugar.

   IMAGENES_COMUNIDAD: hasta 4 rutas de fotos. Aparecen un
   poco inclinadas, como una polaroid. Si pones menos de 4,
   simplemente se quedan huecos vacíos donde faltan.
------------------------------------------------------------ */

const IMAGENES_COMUNIDAD = [
  "images/comunidad1.png",
  "images/comunidad2.jpg",
  "images/comunidad3.jpg",
  "images/comunidad4.png",
  "images/comunidad5.png",
  "images/comunidad6.png"
];

/* ------------------------------------------------------------
   7) RULETA — vídeos y música de la secuencia dramática
   ------------------------------------------------------------
   RULETA_VIDEOS: hasta 3 rutas de vídeo que se reproducen uno
   detrás de otro (sin su propio sonido) tras tirar de la
   palanca. Si dejas el array vacío o con rutas que no existen,
   la ruleta salta directa al resultado sin romperse.

   RULETA_MUSICA: ruta a un audio de fondo que suena mientras
   se reproducen los vídeos. Déjalo "" si no quieres música.
------------------------------------------------------------ */
const RULETA_VIDEOS = [
  "images/ruleta-video1.mp4",
  "images/ruleta-video2.mp4",
  "images/ruleta-video3.mp4"
];

const RULETA_MUSICA = "images/ruleta-musica.mp3";
/* ------------------------------------------------------------
   8) RULETA — gifs decorativos debajo de la máquina
   ------------------------------------------------------------
   RULETA_GIFS: hasta 2 rutas de gifs propios para esta página
   (distintos de los de GIFS_DECORATIVOS, para no repetir).
------------------------------------------------------------ */
const RULETA_GIFS = [
  "images/ruleta-gif1.gif",
  "images/ruleta-gif2.gif"
];
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyAvMzeSStSFJvVywfs5fJaaZsVW4F5AAEI",
  authDomain: "ballknowledge-academy.firebaseapp.com",
  projectId: "ballknowledge-academy",
  storageBucket: "ballknowledge-academy.firebasestorage.app",
  messagingSenderId: "31335381132",
  appId: "1:31335381132:web:fb5b2db9232296f869e3a9"
}
