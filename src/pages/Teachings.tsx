import { useState } from "react";

const teachings = [
  {
    title: "El Amor de Dios",
    verse: "Juan 3:16",
    text: "Porque tanto amó Dios al mundo que dio a su Hijo unigénito, para que todo el que cree en él no se pierda, sino que tenga vida eterna.",
    message: "Dios nos ama incondicionalmente. No importa lo que hayas hecho, su amor siempre está disponible para ti. Hoy es un buen día para recordar que eres valioso para Él.",
  },
  {
    title: "Propósito y Vocación",
    verse: "Jeremías 29:11",
    text: "Porque yo sé muy bien los planes que tengo para ustedes, planes de bienestar y no de calamidad, para darles un futuro y una esperanza.",
    message: "Dios tiene un plan perfecto para tu vida. Aunque no entiendas el presente, confía en que Él está obrando para tu bien. Busca su voluntad y verás su dirección.",
  },
  {
    title: "La Oración",
    verse: "Filipenses 4:6-7",
    text: "No se angustien por nada, más bien presenten toda su situación a Dios mediante la oración y el ruego, con acción de gracias.",
    message: "La oración es tu conexión directa con Dios. No necesitas palabras elaboradas, solo un corazón sincero. Él escucha cada una de tus oraciones.",
  },
  {
    title: "Fortaleza en la Adversidad",
    verse: "Isaías 41:10",
    text: "Así que no temas, porque yo estoy contigo; no te angusties, porque yo soy tu Dios. Te fortaleceré y te ayudaré; te sostendré con mi diestra victoriosa.",
    message: "Las dificultades son temporales, pero Dios es eterno. Cuando sientas que no puedes más, recuerda que Él camina a tu lado y te dará la fuerza que necesitas.",
  },
  {
    title: "El Fruto del Espíritu",
    verse: "Gálatas 5:22-23",
    text: "En cambio, el fruto del Espíritu es amor, alegría, paz, paciencia, amabilidad, bondad, fidelidad, humildad y dominio propio.",
    message: "Como jóvenes, podemos reflejar el carácter de Cristo en nuestra vida diaria. Estos frutos son evidencia del Espíritu obrando en nosotros.",
  },
  {
    title: "Perdón y Reconciliación",
    verse: "Colosenses 3:13",
    text: "De modo que sopórtense unos a otros y perdónense si alguno tiene queja contra otro. Así como el Señor los perdonó, perdonen también ustedes.",
    message: "Perdonar no es fácil, pero es liberador. Así como Cristo nos perdonó, estamos llamados a extender ese mismo perdón a los demás.",
  },
  {
    title: "Fe que Mueve Montañas",
    verse: "Mateo 17:20",
    text: "Les aseguro que si tienen fe tan pequeña como un grano de mostaza, podrán decirle a esta montaña: 'Trasládate de aquí para allá', y se trasladará. Para ustedes nada será imposible.",
    message: "No necesitas una fe enorme, solo una fe genuina. Dios puede hacer cosas grandes con tu fe, por pequeña que parezca. Confía en Él y verás milagros.",
  },
  {
    title: "Humildad y Servicio",
    verse: "Filipenses 2:3-4",
    text: "No hagan nada por egoísmo o vanidad; más bien, con humildad considérense unos a otros como superiores a ustedes mismos. Cada uno debe velar no solo por sus propios intereses, sino también por los intereses de los demás.",
    message: "El verdadero líder es el que sirve. En un mundo que busca reconocimiento, Jesús nos llama a ser humildes y poner las necesidades de otros antes que las nuestras.",
  },
  {
    title: "La Armadura de Dios",
    verse: "Efesios 6:10-11",
    text: "Por lo demás, fortalézcanse en el Señor y en su poder irresistible. Pónganse toda la armadura de Dios para que puedan hacer frente a las artimañas del diablo.",
    message: "Cada día enfrentamos batallas espirituales. Dios no te deja desarmado: te da verdad, justicia, paz, fe, salvación y su Palabra como armas para vencer.",
  },
  {
    title: "La Paciencia en la Espera",
    verse: "Salmos 27:14",
    text: "Pon tu esperanza en el Señor; ten valor, cobra ánimo y pon tu esperanza en el Señor.",
    message: "Esperar no es fácil, especialmente cuando tienes sueños y anhelos. Pero la espera en Dios nunca es tiempo perdido. Él trabaja mientras esperas.",
  },
  {
    title: "Identidad en Cristo",
    verse: "2 Corintios 5:17",
    text: "Por lo tanto, si alguno está en Cristo, es una nueva creación. ¡Lo viejo ha pasado, ha llegado ya lo nuevo!",
    message: "Tu identidad no está en tus errores pasados ni en lo que otros dicen de ti. En Cristo eres una nueva creación, perdonado, amado y con un propósito eterno.",
  },
  {
    title: "Unidad entre Hermanos",
    verse: "Salmos 133:1",
    text: "¡Cuan bueno y cuan agradable es que los hermanos convivan en armonía!",
    message: "Dios se alegra cuando sus hijos están unidos. La iglesia no es un edificio, somos nosotros. Valora a tus hermanos en la fe y trabaja por mantener la unidad.",
  },
];

export default function Teachings() {
  const [current, setCurrent] = useState(0);
  const t = teachings[current];

  const prev = () => setCurrent((c) => (c > 0 ? c - 1 : teachings.length - 1));
  const next = () => setCurrent((c) => (c < teachings.length - 1 ? c + 1 : 0));

  return (
    <div className="page-container">
      <h1 className="page-title">Enseñanzas Bíblicas</h1>
      <p className="page-subtitle">Aprende de la Palabra de Dios para tu vida diaria</p>
      <div className="carousel-container">
        <div className="carousel-track">
          <div className="carousel-card teaching-card-featured">
            <h2>{t.title}</h2>
            <p className="teaching-verse">{t.verse}</p>
            <blockquote>{t.text}</blockquote>
            <p className="teaching-message">{t.message}</p>
          </div>
        </div>
        <div className="carousel-controls">
          <button className="carousel-btn" onClick={prev}>◀</button>
          <div className="carousel-dots">
            {teachings.map((_, i) => (
              <span
                key={i}
                className={`dot ${i === current ? "active" : ""}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <button className="carousel-btn" onClick={next}>▶</button>
        </div>
        <p className="carousel-counter">{current + 1} / {teachings.length}</p>
      </div>
    </div>
  );
}
