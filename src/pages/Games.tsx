import { useState, useMemo } from "react";

/* ─── QUIZ BÍBLICO ─── */
interface Question {
  question: string;
  options: string[];
  correct: number;
}

const quizPool: Question[] = [
  { question: "¿Cuántos libros tiene la Biblia?", options: ["66", "73", "39", "27"], correct: 0 },
  { question: "¿Quién construyó el arca?", options: ["Moisés", "Abraham", "Noé", "David"], correct: 2 },
  { question: "¿Cuál es el primer libro de la Biblia?", options: ["Salmos", "Génesis", "Éxodo", "Apocalipsis"], correct: 1 },
  { question: "¿A quién ayudó Rut?", options: ["Sara", "Ana", "Noemí", "Ester"], correct: 2 },
  { question: "¿Cuántos días creó Dios el mundo?", options: ["7", "6", "5", "10"], correct: 1 },
  { question: "¿Qué animal habló en la Biblia?", options: ["El león", "El asna de Balaam", "El caballo", "La serpiente"], correct: 1 },
  { question: "¿Quién fue el rey más sabio?", options: ["David", "Salomón", "Saúl", "Josías"], correct: 1 },
  { question: "¿En qué ciudad nació Jesús?", options: ["Jerusalén", "Nazaret", "Belén", "Capernaúm"], correct: 2 },
  { question: "¿Cuál es el mandamiento más importante?", options: ["No robar", "Amar a Dios", "Honrar padres", "No mentir"], correct: 1 },
  { question: "¿Quién fue el primer asesino?", options: ["Caín", "Adán", "Lamec", "Sansón"], correct: 0 },
  { question: "¿Cuántos apóstoles escogió Jesús?", options: ["7", "10", "12", "14"], correct: 2 },
  { question: "¿Qué profeta fue tragado por un pez?", options: ["Elías", "Jonás", "Isaías", "Daniel"], correct: 1 },
  { question: "¿Quién escribió la mayor parte del Nuevo Testamento?", options: ["Pedro", "Juan", "Pablo", "Lucas"], correct: 2 },
  { question: "¿Cuál fue la primera plaga de Egipto?", options: ["Sangre", "Ranas", "Tinieblas", "Granizo"], correct: 0 },
  { question: "¿Quién traicionó a Jesús?", options: ["Pedro", "Tomás", "Judas", "Felipe"], correct: 2 },
  { question: "¿Cuántos días estuvo Jesús en el sepulcro?", options: ["1", "2", "3", "7"], correct: 2 },
  { question: "¿Qué rey construyó el templo en Jerusalén?", options: ["David", "Salomón", "Saúl", "Ezequías"], correct: 1 },
  { question: "¿Quién fue la madre de Jesús?", options: ["Marta", "María", "Elisabet", "Ana"], correct: 1 },
  { question: "¿Qué libro está después de los Evangelios?", options: ["Romanos", "Hechos", "Salmos", "Apocalipsis"], correct: 1 },
  { question: "¿Cuál fue el primer milagro de Jesús?", options: ["Multiplicar panes", "Calmar la tormenta", "Agua en vino", "Resucitar a Lázaro"], correct: 2 },
  { question: "¿Quién guió a Israel a la tierra prometida?", options: ["Moisés", "Josué", "Caleb", "Abraham"], correct: 1 },
  { question: "¿Qué gigante mató David?", options: ["Sansón", "Goliat", "Saúl", "Absalón"], correct: 1 },
  { question: "¿Cómo se llamaba el jardín donde vivieron Adán y Eva?", options: ["Getsemaní", "Edén", "Sinaí", "Cades"], correct: 1 },
  { question: "¿Quién fue el primer mártir cristiano?", options: ["Pedro", "Pablo", "Esteban", "Felipe"], correct: 2 },
  { question: "¿Qué profeta vio una zarza ardiente?", options: ["Josué", "Moisés", "Elías", "Samuel"], correct: 1 },
  { question: "¿Cuántos hijos tuvo Jacob?", options: ["10", "12", "7", "14"], correct: 1 },
  { question: "¿Quién negó a Jesús tres veces?", options: ["Juan", "Pedro", "Tomás", "Andrés"], correct: 1 },
  { question: "¿Qué ciudad cayó con el sonido de trompetas?", options: ["Jericó", "Jerusalén", "Sodoma", "Babilonia"], correct: 0 },
  { question: "¿Quién fue el padre de Juan el Bautista?", options: ["Zacarías", "Simeón", "José", "Anás"], correct: 0 },
  { question: "¿Cuál es el libro más largo de la Biblia?", options: ["Isaías", "Salmos", "Génesis", "Jeremías"], correct: 1 },
  { question: "¿A quién resucitó Jesús después de 4 días?", options: ["Jairo", "Lázaro", "El hijo de la viuda", "Dorcas"], correct: 1 },
  { question: "¿Cuántas plagas envió Dios a Egipto?", options: ["7", "10", "12", "40"], correct: 1 },
  { question: "¿Quién recibió los 10 mandamientos?", options: ["Josué", "Abraham", "Moisés", "Noé"], correct: 2 },
  { question: "¿Qué discípulo era cobrador de impuestos?", options: ["Pedro", "Mateo", "Juan", "Simón"], correct: 1 },
  { question: "¿Cuál es el último libro de la Biblia?", options: ["Hechos", "Romanos", "Apocalipsis", "Judas"], correct: 2 },
];

/* ─── COMPLETA EL VERSÍCULO ─── */
interface Verse {
  text: string;
  blank: string;
  options: string[];
}

interface Verse {
  text: string;
  ref: string;
  blank: string;
  options: string[];
}

const versePool: Verse[] = [
  { text: "Porque de tal manera ______ Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda, sino que tenga vida eterna.", ref: "Juan 3:16", blank: "amó", options: ["amó", "creó", "salvó", "bendijo"] },
  { text: "Todo lo puedo en ______ que me fortalece.", ref: "Filipenses 4:13", blank: "Cristo", options: ["Dios", "Cristo", "Jesús", "el Señor"] },
  { text: "El ______ es mi pastor; nada me faltará.", ref: "Salmos 23:1", blank: "Señor", options: ["Señor", "Dios", "Rey", "Padre"] },
  { text: "No temas, porque yo estoy ______; no desmayes, porque yo soy tu Dios que te fortalezco.", ref: "Isaías 41:10", blank: "contigo", options: ["contigo", "aquí", "cerca", "presente"] },
  { text: "En el principio creó ______ los cielos y la tierra.", ref: "Génesis 1:1", blank: "Dios", options: ["Dios", "el Señor", "Jesús", "el Padre"] },
  { text: "Jesús le dijo: Yo soy el camino, y la verdad, y la ______; nadie viene al Padre sino por mí.", ref: "Juan 14:6", blank: "vida", options: ["vida", "luz", "salvación", "paz"] },
  { text: "Bienaventurados los de limpio ______, porque ellos verán a Dios.", ref: "Mateo 5:8", blank: "corazón", options: ["corazón", "espíritu", "pensamiento", "andar"] },
  { text: "Ama al Señor tu Dios con todo tu ______, y con toda tu alma, y con toda tu mente.", ref: "Mateo 22:37", blank: "corazón", options: ["corazón", "ser", "poder", "entendimiento"] },
  { text: "Lámpara es a mis pies tu ______, y lumbrera a mi camino.", ref: "Salmos 119:105", blank: "palabra", options: ["palabra", "ley", "verdad", "luz"] },
  { text: "El que habita al abrigo del Altísimo morará bajo la sombra del ______.", ref: "Salmos 91:1", blank: "Todopoderoso", options: ["Todopoderoso", "Señor", "Dios", "Padre"] },
  { text: "Gustad y ved que es ______ el Señor; dichoso el hombre que confía en él.", ref: "Salmos 34:8", blank: "bueno", options: ["bueno", "grande", "fiel", "justo"] },
  { text: "Alégrense siempre en el ______. Otra vez lo diré: ¡Alégrense!", ref: "Filipenses 4:4", blank: "Señor", options: ["Señor", "amor", "Espíritu", "camino"] },
  { text: "No solo de pan vivirá el hombre, sino de toda ______ que sale de la boca de Dios.", ref: "Mateo 4:4", blank: "palabra", options: ["palabra", "ley", "enseñanza", "verdad"] },
  { text: "Por gracia ustedes han sido ______ mediante la fe; y esto no de ustedes, pues es don de Dios.", ref: "Efesios 2:8", blank: "salvos", options: ["salvos", "llamados", "benditos", "elegidos"] },
  { text: "El fruto del Espíritu es amor, alegría, paz, ______, amabilidad, bondad, fidelidad.", ref: "Gálatas 5:22", blank: "paciencia", options: ["paciencia", "gozo", "dominio propio", "humildad"] },
  { text: "Sé ______ hasta la muerte, y yo te daré la corona de la vida.", ref: "Apocalipsis 2:10", blank: "fiel", options: ["fiel", "valiente", "firme", "leal"] },
];

/* ─── ¿QUIÉN LO DIJO? ─── */
interface Quote {
  quote: string;
  options: string[];
  correct: number;
}

const quotePool: Quote[] = [
  { quote: "¿Acaso no estoy yo contigo? No temas.", options: ["Josué", "Dios a Jacob", "Moisés", "Samuel"], correct: 1 },
  { quote: "Yo soy el pan de vida.", options: ["Pablo", "Jesús", "Pedro", "Juan"], correct: 1 },
  { quote: "Para mí el vivir es Cristo y el morir es ganancia.", options: ["Pablo", "Pedro", "Juan", "Esteban"], correct: 0 },
  { quote: "Heme aquí, envíame a mí.", options: ["Isaías", "Jeremías", "Moisés", "Ezequiel"], correct: 0 },
  { quote: "Dios mío, ¿por qué me has desamparado?", options: ["David", "Job", "Jesús", "Jeremías"], correct: 2 },
  { quote: "Yo soy la resurrección y la vida.", options: ["Jesús", "Pablo", "Marta", "Lázaro"], correct: 0 },
  { quote: "Quiero ser bautizado.", options: ["El etíope", "Cornelio", "El carcelero de Filipos", "Lidia"], correct: 0 },
  { quote: "Señor, ¿a quién iremos? Tú tienes palabras de vida eterna.", options: ["Pedro", "Juan", "Tomás", "Andrés"], correct: 0 },
  { quote: "Yo soy la luz del mundo.", options: ["Jesús", "Juan el Bautista", "Pablo", "Pedro"], correct: 0 },
  { quote: "Levántate y resplandece, porque tu luz ha llegado.", options: ["Isaías", "David", "Moisés", "Jeremías"], correct: 0 },
  { quote: "Es necesario que él crezca y que yo disminuya.", options: ["Pedro", "Juan el Bautista", "Pablo", "Job"], correct: 1 },
  { quote: "Yo sé que mi Redentor vive.", options: ["David", "Job", "Isaías", "Moisés"], correct: 1 },
  { quote: "He peleado la buena batalla, he terminado la carrera.", options: ["Pedro", "Pablo", "Juan", "Timoteo"], correct: 1 },
  { quote: "Aquí soy yo mándame a mí.", options: ["Isaías", "Moisés", "Elías", "Samuel"], correct: 0 },
  { quote: "Señor, si quieres, puedes limpiarme.", options: ["Un leproso", "Bartimeo", "El centurión", "Zaqueo"], correct: 0 },
];

/* ─── HELPERS ─── */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickRandom<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, n);
}

/* ─── COMPONENTES DE CADA JUEGO ─── */

function QuizGame({ onBack }: { onBack: () => void }) {
  const [gameKey, setGameKey] = useState(0);
  return <QuizGameInner key={gameKey} onBack={onBack} onRestart={() => setGameKey(k => k + 1)} />;
}

function QuizGameInner({ onBack, onRestart }: { onBack: () => void; onRestart: () => void }) {
  const [questions] = useState(() => pickRandom(quizPool, 10));
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const q = questions[current];

  const handleAnswer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === q.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="page-container">
        <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
        <div className="result-card">
          <h2>Resultado Final</h2>
          <p className="result-score">{score} / {questions.length}</p>
          <p className="result-msg">
            {score === questions.length ? "¡Perfecto! Eres un experto en la Biblia 🙌" :
             score >= 7 ? "¡Muy bien! Sigue estudiando la Palabra 📖" :
             score >= 4 ? "Puedes mejorar, ¡sigue aprendiendo! 💪" :
             "Sigue estudiando, la Biblia tiene mucho que enseñarte ✝"}
          </p>
          <button className="btn" onClick={onRestart}>Jugar otra vez</button>
          <button className="btn btn-secondary" onClick={onBack}>Elegir otro juego</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
      <div className="quiz-card">
        <div className="quiz-header">
          <span className="quiz-progress">Pregunta {current + 1} de {questions.length}</span>
          <span className="quiz-score">Puntaje: {score}</span>
        </div>
        <h2 className="quiz-question">{q.question}</h2>
        <div className="quiz-options">
          {q.options.map((opt, i) => {
            let cls = "quiz-option";
            if (selected !== null) {
              if (i === q.correct) cls += " correct";
              else if (i === selected) cls += " wrong";
              else cls += " disabled";
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(i)}>{opt}</button>
            );
          })}
        </div>
        {selected !== null && (
          <button className="btn" onClick={next}>
            {current < questions.length - 1 ? "Siguiente →" : "Ver resultado"}
          </button>
        )}
      </div>
    </div>
  );
}

function VerseGame({ onBack }: { onBack: () => void }) {
  const [gameKey, setGameKey] = useState(0);
  return <VerseGameInner key={gameKey} onBack={onBack} onRestart={() => setGameKey(k => k + 1)} />;
}

function VerseGameInner({ onBack, onRestart }: { onBack: () => void; onRestart: () => void }) {
  const [verses] = useState(() => pickRandom(versePool, 8));
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const v = verses[current];
  const options = useMemo(() => shuffle(v.options), [current]);
  const parts = useMemo(() => v.text.split("______"), [current]);

  const isCorrect = selected !== null && selected === v.blank;

  const handleAnswer = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === v.blank) setScore((s) => s + 1);
  };

  const next = () => {
    if (current < verses.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="page-container">
        <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
        <div className="result-card">
          <h2>Resultado Final</h2>
          <p className="result-score">{score} / {verses.length}</p>
          <p className="result-msg">
            {score === verses.length ? "¡Memorizas muy bien la Palabra! 📖✨" :
             score >= 5 ? "¡Buen trabajo! Sigue practicando 💪" :
             "Sigue repasando los versículos, ¡tú puedes! 🙏"}
          </p>
          <button className="btn" onClick={onRestart}>Jugar otra vez</button>
          <button className="btn btn-secondary" onClick={onBack}>Elegir otro juego</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
      <div className="quiz-card">
        <div className="quiz-header">
          <span className="quiz-progress">Versículo {current + 1} de {verses.length}</span>
          <span className="quiz-score">Puntaje: {score}</span>
        </div>
        <span className="verse-ref">{v.ref}</span>
        <div className="verse-complete">
          <p className="verse-full">
            {parts.map((part, i) => (
              <span key={i}>
                {part}
                {i < parts.length - 1 && (
                  <span className={`verse-blank${selected !== null ? (isCorrect ? " correct-word" : " wrong-word") : ""}`}>
                    {selected || "______"}
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
        <div className="quiz-options">
          {options.map((opt, i) => {
            let cls = "quiz-option";
            if (selected !== null) {
              if (opt === v.blank) cls += " correct";
              else if (opt === selected) cls += " wrong";
              else cls += " disabled";
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(opt)}>{opt}</button>
            );
          })}
        </div>
        {selected !== null && (
          <button className="btn" onClick={next}>
            {current < verses.length - 1 ? "Siguiente →" : "Ver resultado"}
          </button>
        )}
      </div>
    </div>
  );
}

function QuotesGame({ onBack }: { onBack: () => void }) {
  const [gameKey, setGameKey] = useState(0);
  return <QuotesGameInner key={gameKey} onBack={onBack} onRestart={() => setGameKey(k => k + 1)} />;
}

function QuotesGameInner({ onBack, onRestart }: { onBack: () => void; onRestart: () => void }) {
  const [quotes] = useState(() => pickRandom(quotePool, 8));
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const q = quotes[current];

  const handleAnswer = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    if (index === q.correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (current < quotes.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="page-container">
        <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
        <div className="result-card">
          <h2>Resultado Final</h2>
          <p className="result-score">{score} / {quotes.length}</p>
          <p className="result-msg">
            {score === quotes.length ? "¡Conoces muy bien la Biblia! 🏆" :
             score >= 5 ? "¡Bien hecho! Sigue aprendiendo 📖" :
             "Sigue practicando, la Palabra tiene muchas voces 🙏"}
          </p>
          <button className="btn" onClick={onRestart}>Jugar otra vez</button>
          <button className="btn btn-secondary" onClick={onBack}>Elegir otro juego</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <button className="btn btn-back" onClick={onBack}>← Volver a juegos</button>
      <div className="quiz-card">
        <div className="quiz-header">
          <span className="quiz-progress">Frase {current + 1} de {quotes.length}</span>
          <span className="quiz-score">Puntaje: {score}</span>
        </div>
        <h2 className="quiz-question">¿Quién lo dijo?</h2>
        <p style={{
          fontSize: 22, fontStyle: "italic", color: "#1a1a2e", marginBottom: 28,
          lineHeight: 1.5, textAlign: "center",
        }}>
          "{q.quote}"
        </p>
        <div className="quiz-options">
          {q.options.map((opt, i) => {
            let cls = "quiz-option";
            if (selected !== null) {
              if (i === q.correct) cls += " correct";
              else if (i === selected) cls += " wrong";
              else cls += " disabled";
            }
            return (
              <button key={i} className={cls} onClick={() => handleAnswer(i)}>{opt}</button>
            );
          })}
        </div>
        {selected !== null && (
          <button className="btn" onClick={next}>
            {current < quotes.length - 1 ? "Siguiente →" : "Ver resultado"}
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── MENÚ PRINCIPAL DE JUEGOS ─── */

type GameMode = "menu" | "quiz" | "verse" | "quotes";

export default function Games() {
  const [mode, setMode] = useState<GameMode>("menu");

  if (mode === "quiz") return <QuizGame onBack={() => setMode("menu")} />;
  if (mode === "verse") return <VerseGame onBack={() => setMode("menu")} />;
  if (mode === "quotes") return <QuotesGame onBack={() => setMode("menu")} />;

  return (
    <div className="page-container">
      <h1 className="page-title">Juegos Bíblicos</h1>
      <p className="page-subtitle">Selecciona un juego y pon a prueba tu fe</p>
      <div className="game-selector">
        <button
          className="game-btn"
          style={{ background: "linear-gradient(135deg, #f9a8d4, #f472b6)" }}
          onClick={() => setMode("quiz")}
        >
          🎯 Quiz Bíblico
        </button>
        <button
          className="game-btn"
          style={{ background: "linear-gradient(135deg, #93c5fd, #60a5fa)" }}
          onClick={() => setMode("verse")}
        >
          ✏️ Completa el Versículo
        </button>
        <button
          className="game-btn"
          style={{ background: "linear-gradient(135deg, #86efac, #4ade80)" }}
          onClick={() => setMode("quotes")}
        >
          🗣️ ¿Quién lo dijo?
        </button>
      </div>
      <div style={{
        textAlign: "center", color: "#888", fontSize: 14, marginTop: 32,
        background: "#fff", borderRadius: 16, padding: 24,
        boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        border: "1px solid rgba(0,0,0,0.04)",
      }}>
        <p>🎲 Cada vez que juegas, las preguntas cambian aleatoriamente.</p>
        <p style={{ marginTop: 4 }}>📚 Más de 30 preguntas y 15 versículos para aprender.</p>
      </div>
    </div>
  );
}
