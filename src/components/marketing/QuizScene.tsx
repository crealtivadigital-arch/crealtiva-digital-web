import { Label, PLANE, SKINS, Tower } from "@/components/home/CityScene";
import type { Answers, FamilyId } from "@/content/marketing";

// Escena del quiz: tu negocio se construye con cada respuesta y, al final, muestra los cuatro
// niveles de plan con el recomendado encendido. Misma ciudad isométrica del inicio.

const AQUA = "#34C0C8";
const AQUA_SOFT = "#86D3D7";
const MAGENTA = "#EA1B7E";
const MAGENTA_LIVE = "#FC449C";
const CREAM = "#F1F1F1";
const ease = "all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)";

const C = { x: 200, y: 212 };
const ORBIT = "M44 214A156 122 0 0 1 356 214A156 122 0 0 1 44 214";

const channels = [
  { id: "meta", name: "Meta", x: 78, y: 120, tone: "magenta" },
  { id: "tiktok", name: "TikTok", x: 322, y: 120, tone: "teal" },
  { id: "linkedin", name: "LinkedIn", x: 52, y: 240, tone: "teal" },
  { id: "google", name: "Google", x: 122, y: 322, tone: "magenta" },
  { id: "whatsapp", name: "WhatsApp", x: 278, y: 322, tone: "teal" },
] as const;

const FLOORS: Record<string, number> = { emprendimiento: 1, crecimiento: 3, consolidada: 5 };

export default function QuizScene({ answers, family, reduced }: { answers: Answers; family?: FamilyId; reduced: boolean }) {
  const done = Boolean(family);
  return (
    <svg viewBox="0 0 400 372" className="mx-auto h-auto w-full max-w-[235px] sm:max-w-[380px] lg:max-w-[460px]" role="img" aria-label={done ? "Los cuatro niveles de plan, con el tuyo destacado" : "Tu negocio se construye con cada respuesta"}>
      <defs>
        <radialGradient id="quiz-aura">
          <stop offset="0%" stopColor={AQUA} stopOpacity="0.36" />
          <stop offset="100%" stopColor={AQUA} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="quiz-fade">
          <stop offset="30%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="quiz-floor">
          <ellipse cx="200" cy="210" rx="205" ry="165" fill="url(#quiz-fade)" />
        </mask>
        <filter id="quiz-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <g mask="url(#quiz-floor)" stroke={AQUA_SOFT} strokeOpacity="0.17" strokeWidth="0.7">
        {Array.from({ length: 21 }, (_, i) => {
          const o = (i - 10) * 44;
          return <path key={i} d={`M${-200 + o} 12 L${600 + o} 412 M${600 + o} 12 L${-200 + o} 412`} />;
        })}
      </g>
      <ellipse cx="200" cy="222" rx="170" ry="110" fill="url(#quiz-aura)" />

      <g style={{ transition: ease, opacity: done ? 0 : 1 }} aria-hidden={done}>
        <Business a={answers} reduced={reduced || done} />
      </g>
      <g style={{ transition: ease, opacity: done ? 1 : 0 }} aria-hidden={!done}>
        <Levels family={family} />
      </g>
    </svg>
  );
}

function Business({ a, reduced }: { a: Answers; reduced: boolean }) {
  const nets = a.networks ?? [];
  const floors = a.stage ? FLOORS[a.stage] : 1;
  const lit = Boolean(a.stage);
  const pin = a.kind === "fisico" || a.kind === "ambos";
  const online = a.kind === "digital" || a.kind === "ambos";
  const top = C.y - floors * 16.5 - 20;
  const speed = a.pace === "3m" ? 5 : a.pace === "6m" ? 9 : 15;

  return (
    <g>
      <path d={ORBIT} fill="none" stroke={MAGENTA} strokeOpacity={a.pace ? 0.65 : 0.25} strokeWidth="1.3" strokeDasharray="5 8" strokeLinecap="round" style={{ transition: ease }} />

      {/* Canales elegidos: se conectan con tu negocio */}
      {channels.map((c) => {
        const on = nets.includes(c.id);
        const color = c.tone === "teal" ? AQUA : MAGENTA_LIVE;
        const d = `M${C.x} ${C.y} Q${(C.x + c.x) / 2} ${(C.y + c.y) / 2 - 22} ${c.x} ${c.y}`;
        return (
          <g key={c.id} style={{ transition: ease, opacity: on ? 1 : 0 }}>
            <path d={d} fill="none" stroke={color} strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
            {on && !reduced && (
              <circle r="2.6" fill={CREAM}>
                <animateMotion dur="2s" repeatCount="indefinite" path={d} />
              </circle>
            )}
          </g>
        );
      })}
      {channels.map((c) => {
        const on = nets.includes(c.id);
        return (
          <g key={c.id}>
            <Tower x={c.x} y={c.y} w={19} fh={10} floors={on ? 2 : 0} max={2} skin={SKINS[c.tone]} />
            <g style={{ transition: ease, opacity: on ? 1 : 0 }}>
              <Label x={c.x} y={c.y + 13} text={c.name} tone={c.tone === "teal" ? AQUA : MAGENTA_LIVE} />
            </g>
          </g>
        );
      })}

      {/* Tu web: terreno por construir o edificio propio */}
      <g style={{ transition: ease, opacity: a.web ? 1 : 0 }}>
        <path d="M338 224 L362 236 L338 248 L314 236Z" fill={AQUA} fillOpacity="0.12" stroke={AQUA_SOFT} strokeOpacity="0.8" strokeWidth="1.2" strokeDasharray="4 4" />
        <Tower x={338} y={236} w={22} fh={11} floors={a.web === "si" ? 3 : 0} max={3} skin={SKINS.teal} />
        <Label x={338} y={252} text={a.web === "no" ? "Web por crear" : "Tu web"} tone={AQUA} />
      </g>

      {/* Tu negocio */}
      <ellipse cx={C.x} cy={C.y + 6} rx="66" ry="36" fill={lit ? AQUA : AQUA_SOFT} filter="url(#quiz-glow)" style={{ transition: ease, opacity: lit ? 0.32 : 0.12 }} />
      <Tower x={C.x} y={C.y} w={40} fh={15} floors={floors} max={5} skin={lit ? SKINS.teal : SKINS.off} />
      <path d="M212 227.5 L224 221.5 L224 211 L212 217Z" fill={MAGENTA_LIVE} />
      <Label x={C.x} y={238} text="Tu negocio" tone={AQUA} strong={false} />

      {/* Local físico (marcador) y atención en línea (señal) */}
      <g style={{ transition: ease, transform: `translateY(${top}px)` }}>
        <g style={{ transition: ease, opacity: pin ? 1 : 0, transform: pin ? "none" : "translateY(-14px)" }}>
          <path d={`M${C.x - (online ? 20 : 0)} 12 l-7 -12 h14z`} fill={MAGENTA} />
          <circle cx={C.x - (online ? 20 : 0)} cy="-11" r="14" fill={MAGENTA} />
          <circle cx={C.x - (online ? 20 : 0)} cy="-11" r="5" fill={CREAM} />
        </g>
        <g fill="none" stroke={AQUA_SOFT} strokeWidth="2.6" strokeLinecap="round" style={{ transition: ease, opacity: online ? 1 : 0 }} transform={`translate(${C.x + (pin ? 20 : 0)} 4)`}>
          <circle r="2.6" fill={AQUA_SOFT} stroke="none" />
          <path d="M-8 -7a11 11 0 0 1 16 0" />
          <path d="M-14 -13a20 20 0 0 1 28 0" />
        </g>
      </g>

      {/* Qué vendes */}
      <g style={{ transition: ease, opacity: a.offer ? 1 : 0 }}>
        <Label x={C.x} y={258} text={{ servicios: "Vendes servicios", productos: "Vendes productos", ambos: "Productos y servicios" }[a.offer ?? "servicios"]} />
      </g>

      {/* El ritmo elegido es la velocidad del avión */}
      {a.pace && !reduced && (
        <g key={a.pace}>
          <animateMotion dur={`${speed}s`} repeatCount="indefinite" rotate="auto" path={ORBIT} />
          <path d={PLANE} fill={CREAM} transform="rotate(38) scale(0.14) translate(-120 -100)" />
        </g>
      )}
    </g>
  );
}

// Cuatro niveles de plan, de menor a mayor
const levels: { id: FamilyId; name: string; caption: string; x: number; y: number; floors: number }[] = [
  { id: "full-house", name: "Full House", caption: "Todo un equipo", x: 326, y: 168, floors: 7 },
  { id: "elemental", name: "Elemental", caption: "Multiplataforma", x: 242, y: 210, floors: 5 },
  { id: "tasty", name: "Tasty", caption: "Posicionamiento", x: 158, y: 252, floors: 3 },
  { id: "bite", name: "Bite", caption: "Una red", x: 74, y: 294, floors: 1 },
];

function Levels({ family }: { family?: FamilyId }) {
  const picked = levels.find((l) => l.id === family);
  return (
    <g>
      <path d="M74 294 L326 168" stroke={AQUA_SOFT} strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 7" strokeLinecap="round" />
      {levels.map((l, i) => {
        const on = l.id === family;
        return (
          <g key={l.id} style={{ transition: ease, opacity: !family || on ? 1 : 0.55 }}>
            <ellipse cx={l.x} cy={l.y + 5} rx="50" ry="27" fill={MAGENTA_LIVE} filter="url(#quiz-glow)" style={{ transition: ease, opacity: on ? 0.5 : 0 }} />
            <Tower x={l.x} y={l.y} w={28} fh={13} floors={family ? l.floors : 0} max={l.floors} skin={on ? SKINS.magenta : SKINS.off} delay={(3 - i) * 160} />
            <Label x={l.x} y={l.y + 18} text={l.name} tone={on ? MAGENTA : undefined} strong={on} />
          </g>
        );
      })}
      {picked && (
        <g>
          <path d={PLANE} fill={CREAM} transform={`translate(${picked.x} ${picked.y - picked.floors * 14.5 - 32}) scale(0.22) translate(-120 -100)`} />
          <text x={picked.x} y={picked.y + 50} textAnchor="middle" fontSize="11" fontWeight="600" fill={CREAM}>
            {picked.caption}
          </text>
        </g>
      )}
    </g>
  );
}
