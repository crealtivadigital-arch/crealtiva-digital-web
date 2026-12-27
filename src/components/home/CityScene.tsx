// Ilustración de "Cómo funciona el marketing": una ciudad digital isométrica de noche.
// Una sola escena que se transforma en cada lámina: los edificios crecen por pisos, las rutas
// de luz salen de la web hacia cada red y el avión de la marca recorre la órbita.
// Todo es SVG. Los estados cambian con transiciones CSS; lo continuo (rutas, avión) usa SMIL
// y no se dibuja con movimiento reducido.

// Escenas (índice de lámina)
const S = { owner: 0, hq: 1, branches: 2, districts: 3, quality: 4, dust: 5, ads: 6, talk: 7, lift: 8 };

const TEAL = "#159AA2";
const AQUA = "#34C0C8";
const AQUA_SOFT = "#86D3D7";
const MAGENTA = "#EA1B7E";
const MAGENTA_LIVE = "#FC449C";
const CREAM = "#F1F1F1";

// Color de cada cara del edificio: techo, izquierda (sombra), derecha (luz), ventanas
type Skin = { top: string; left: string; right: string; glass: string; glassOpacity: number };
export const SKINS: Record<"teal" | "magenta" | "off" | "dust", Skin> = {
  teal: { top: "#5CCFD5", left: "#0B5A60", right: "#148C94", glass: "#E4FBFC", glassOpacity: 0.85 },
  magenta: { top: "#FF7DBB", left: "#8E104D", right: "#D81A75", glass: "#FFE6F2", glassOpacity: 0.85 },
  off: { top: "#4A4A70", left: "#25253F", right: "#343455", glass: "#86D3D7", glassOpacity: 0.28 },
  dust: { top: "#5A5A66", left: "#32323B", right: "#42424D", glass: "#1A1A2E", glassOpacity: 0.7 },
};

const HQ = { x: 200, y: 238 };
const ORBIT = "M40 226A160 140 0 0 1 360 226A160 140 0 0 1 40 226";
export const PLANE =
  "M195.8 41.3L131.2 147.1L111.2 134.3L91.3 147.1L91.3 125.6Q91.3 121.6 94.46 119.15L163.4 65.6L79.96 108.28Q76.4 110.1 73.14 107.78L53.4 93.7Z";

type Branch = { id: string; name: string; x: number; y: number; floors: number; tone: "teal" | "magenta"; district?: string };

// Ordenadas de atrás hacia adelante para que los edificios se tapen bien
const branches: Branch[] = [
  { id: "ig", name: "Instagram", x: 200, y: 86, floors: 3, tone: "magenta", district: "Centro comercial" },
  { id: "fb", name: "Facebook", x: 84, y: 124, floors: 3, tone: "teal" },
  { id: "in", name: "LinkedIn", x: 316, y: 124, floors: 4, tone: "teal", district: "Zona de oficinas" },
  { id: "tt", name: "TikTok", x: 62, y: 292, floors: 3, tone: "magenta", district: "Barrio artístico" },
  { id: "yt", name: "YouTube", x: 338, y: 292, floors: 3, tone: "magenta" },
  { id: "g", name: "Google Business", x: 200, y: 366, floors: 3, tone: "teal" },
];

const ease = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";

// Ruta curva de la matriz a cada sucursal, como un trayecto de vuelo
const route = (b: Branch) => {
  const mx = (HQ.x + b.x) / 2 + (b.x === HQ.x ? 34 : 0);
  const my = (HQ.y + b.y) / 2 - 26;
  return `M${HQ.x} ${HQ.y} Q${mx} ${my} ${b.x} ${b.y}`;
};

export default function CityScene({ step, reduced }: { step: number; reduced: boolean }) {
  const lift = step === S.lift;
  // La cámara empieza cerca de tu negocio y se aleja al aparecer la ciudad
  const zoom = step === S.owner ? 1.12 : step === S.hq ? 1.5 : lift ? 1.03 : 1;
  const live = (from: number) => !reduced && step >= from;

  return (
    <svg
      viewBox="0 0 400 430"
      className="mx-auto h-auto w-full max-w-[290px] sm:max-w-[320px] md:max-w-[400px] lg:max-w-[480px]"
      role="img"
      aria-label="Ejemplo visual: tu presencia digital como una ciudad"
    >
      <defs>
        <radialGradient id="city-aura">
          <stop offset="0%" stopColor={AQUA} stopOpacity="0.34" />
          <stop offset="55%" stopColor={TEAL} stopOpacity="0.12" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="city-fade">
          <stop offset="35%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="city-floor">
          <ellipse cx="200" cy="230" rx="215" ry="215" fill="url(#city-fade)" />
        </mask>
        <linearGradient id="city-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={AQUA_SOFT} stopOpacity="0.55" />
          <stop offset="100%" stopColor={AQUA_SOFT} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="city-beam-m" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={MAGENTA_LIVE} stopOpacity="0.5" />
          <stop offset="100%" stopColor={MAGENTA_LIVE} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="city-trail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor={AQUA} stopOpacity="0" />
          <stop offset="60%" stopColor={AQUA} />
          <stop offset="100%" stopColor={MAGENTA_LIVE} />
        </linearGradient>
        <filter id="city-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <g style={{ transition: "transform 1.2s cubic-bezier(0.3, 0.7, 0.2, 1)", transform: `scale(${zoom})`, transformOrigin: "200px 222px" }}>
        {/* Suelo: retícula isométrica que se pierde hacia los bordes */}
        <g mask="url(#city-floor)" stroke={AQUA_SOFT} strokeOpacity="0.16" strokeWidth="0.7">
          {Array.from({ length: 23 }, (_, i) => {
            const o = (i - 11) * 44;
            return (
              <g key={i}>
                <path d={`M${-240 + o} 10 L${640 + o} 450`} />
                <path d={`M${640 + o} 10 L${-240 + o} 450`} />
              </g>
            );
          })}
        </g>
        <ellipse cx="200" cy="240" rx="170" ry="120" fill="url(#city-aura)" style={{ transition: ease, opacity: step === S.dust ? 0.45 : lift ? 1 : 0.8 }} />

        {/* Órbita de la marca, con el avión recorriéndola */}
        <g style={{ transition: ease, opacity: step >= S.branches ? 1 : 0 }}>
          <path d={ORBIT} fill="none" stroke={MAGENTA} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 8" strokeLinecap="round" />
        </g>

        {/* Rutas de la matriz a cada sucursal */}
        {branches.map((b, i) => {
          const cut = step === S.dust && b.id === "yt";
          return (
            <g key={`r-${b.id}`} style={{ transition: ease, opacity: step >= S.branches ? 1 : 0 }}>
              <path
                d={route(b)}
                fill="none"
                stroke={step >= S.quality ? AQUA : AQUA_SOFT}
                strokeWidth={step >= S.quality ? 1.6 : 1.1}
                strokeDasharray={cut ? "2 9" : step >= S.quality ? "none" : "3 5"}
                strokeLinecap="round"
                style={{ transition: ease, opacity: cut ? 0.25 : 0.5 }}
              />
              {live(S.branches) && !cut && (
                <path d={route(b)} pathLength={100} fill="none" stroke={b.tone === "teal" ? AQUA_SOFT : MAGENTA_LIVE} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="10 110">
                  <animate attributeName="stroke-dashoffset" from="10" to="-110" dur={`${2.6 + (i % 3) * 0.4}s`} begin={`-${i * 0.7}s`} repeatCount="indefinite" />
                </path>
              )}
            </g>
          );
        })}

        {/* Ondas de la pauta: salen de la matriz y cubren la ciudad */}
        {step === S.ads && !reduced && (
          <g fill="none" stroke={MAGENTA_LIVE}>
            {[0, 1, 2].map((i) => (
              <ellipse key={i} cx={HQ.x} cy={HQ.y} rx="20" ry="12" strokeWidth="1.6">
                <animate attributeName="rx" from="40" to="195" dur="3s" begin={`-${i}s`} repeatCount="indefinite" />
                <animate attributeName="ry" from="24" to="150" dur="3s" begin={`-${i}s`} repeatCount="indefinite" />
                <animate attributeName="stroke-opacity" from="0.7" to="0" dur="3s" begin={`-${i}s`} repeatCount="indefinite" />
              </ellipse>
            ))}
          </g>
        )}

        {branches.filter((b) => b.y < HQ.y).map((b) => (
          <Store key={b.id} b={b} step={step} />
        ))}
        <Headquarters step={step} />
        {branches.filter((b) => b.y >= HQ.y).map((b) => (
          <Store key={b.id} b={b} step={step} />
        ))}

        <Owner visible={step === S.owner} reduced={reduced} />

        {/* Personas que llegan con la pauta */}
        {step === S.ads &&
          !reduced &&
          branches.flatMap((b, i) =>
            [0, 1, 2].map((n) => {
              const dx = (b.x - HQ.x) * 0.5 + (n - 1) * 44;
              const dy = (b.y < HQ.y ? -52 : 58) + n * 6;
              return (
                <circle key={`${b.id}-${n}`} r="2.6" fill={(i + n) % 2 ? AQUA_SOFT : MAGENTA_LIVE}>
                  <animateMotion dur="2.2s" begin={`-${i * 0.3 + n * 0.7}s`} repeatCount="indefinite" path={`M${b.x + dx} ${b.y + dy} L${b.x} ${b.y + 8}`} />
                  <animate attributeName="opacity" values="0;1;1;0" dur="2.2s" begin={`-${i * 0.3 + n * 0.7}s`} repeatCount="indefinite" />
                </circle>
              );
            })
          )}

        {/* El avión va por encima de los edificios */}
        {live(S.branches) && !lift && (
          <g>
            <animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path={ORBIT} />
            <path d={PLANE} fill={CREAM} transform="rotate(38) scale(0.13) translate(-120 -100)" />
          </g>
        )}

        {/* Conversación: avisos que aparecen sobre cada sucursal */}
        <Notice x={222} y={14} text="¡Me encantó!" icon="heart" show={step === S.talk} delay={0} />
        <Notice x={12} y={48} text="¿Precio?" icon="chat" show={step === S.talk} delay={180} />
        <Notice x={8} y={216} text="Compartido" icon="share" show={step === S.talk} delay={360} />
        <Notice x={286} y={216} text="Recomendado" icon="star" show={step === S.talk} delay={540} />

        {/* Reconocimiento */}
        <g style={{ transition: ease, transitionDelay: lift ? "0.3s" : "0s", opacity: lift ? 1 : 0 }}>
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} x={166 + i * 17} y={416} />
          ))}
        </g>
      </g>

      {/* Despegue: el avión sale de la ciudad dejando su estela */}
      <g style={{ transition: ease, opacity: lift ? 1 : 0 }}>
        <path d="M200 150 C236 120 270 96 366 26" fill="none" stroke="url(#city-trail)" strokeWidth="7" strokeLinecap="round" opacity="0.5" filter="url(#city-glow)" />
        <path
          d="M200 150 C236 120 270 96 366 26"
          pathLength={100}
          fill="none"
          stroke="url(#city-trail)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="100"
          style={{ transition: "stroke-dashoffset 1.3s cubic-bezier(0.3, 0.7, 0.2, 1)", strokeDashoffset: lift ? 0 : 100 }}
        />
        <g
          style={{
            transition: "transform 1.3s cubic-bezier(0.3, 0.7, 0.2, 1)",
            transform: lift ? "translate(370px, 23px)" : "translate(200px, 150px)",
          }}
        >
          <path d={PLANE} fill={CREAM} transform="scale(0.24) translate(-120 -100)" />
        </g>
      </g>
    </svg>
  );
}

/* ---------------------------------------------------------------- Edificios */

// Edificio isométrico por pisos: cada piso cae en su lugar con un pequeño retraso.
export function Tower({ x, y, w, fh, floors, max, skin, delay = 0 }: { x: number; y: number; w: number; fh: number; floors: number; max: number; skin: Skin; delay?: number }) {
  const h = w / 2;
  const paint = { transition: "fill 0.8s ease, fill-opacity 0.8s ease" };
  return (
    <g>
      {Array.from({ length: max }, (_, i) => {
        const b = y - i * (fh + 1.5);
        const t = b - fh;
        const on = i < floors;
        // Ventanas: tres por cara, siguiendo la perspectiva
        const win = (side: -1 | 1, n: number) => {
          const p = (u: number, v: number) => `${x + side * w * (1 - u)} ${b + h * u - fh * v}`;
          const u0 = 0.14 + n * 0.27;
          return `M${p(u0, 0.28)} L${p(u0 + 0.17, 0.28)} L${p(u0 + 0.17, 0.74)} L${p(u0, 0.74)}Z`;
        };
        return (
          <g
            key={i}
            style={{
              transition: "opacity 0.45s ease, transform 0.7s cubic-bezier(0.2, 0.9, 0.25, 1.1)",
              transitionDelay: on ? `${delay + i * 90}ms` : `${(max - i) * 40}ms`,
              opacity: on ? 1 : 0,
              transform: on ? "translateY(0)" : "translateY(-18px)",
            }}
          >
            <path d={`M${x - w} ${b} L${x} ${b + h} L${x} ${t + h} L${x - w} ${t}Z`} fill={skin.left} style={paint} />
            <path d={`M${x + w} ${b} L${x} ${b + h} L${x} ${t + h} L${x + w} ${t}Z`} fill={skin.right} style={paint} />
            <path d={`M${x} ${t - h} L${x + w} ${t} L${x} ${t + h} L${x - w} ${t}Z`} fill={skin.top} style={paint} />
            <path d={`M${x - w} ${t} L${x} ${t + h} L${x + w} ${t}`} fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.7" />
            {[0, 1, 2].map((n) => (
              <g key={n} fill={skin.glass}>
                <path d={win(-1, n)} fillOpacity={skin.glassOpacity * ((i + n) % 3 ? 0.6 : 0.25)} style={paint} />
                <path d={win(1, n)} fillOpacity={skin.glassOpacity * ((i * 2 + n) % 3 ? 1 : 0.4)} style={paint} />
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
}

export function Label({ x, y, text, tone, strong }: { x: number; y: number; text: string; tone?: string; strong?: boolean }) {
  const w = text.length * 6.5 + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y} width={w} height="17" rx="8.5" fill={strong ? tone : "#12121F"} fillOpacity={strong ? 1 : 0.82} stroke={tone ?? AQUA_SOFT} strokeOpacity={strong ? 0 : 0.4} strokeWidth="0.8" />
      <text x={x} y={y + 12.2} textAnchor="middle" fontSize="11" fontWeight="600" fill={CREAM}>
        {text}
      </text>
    </g>
  );
}

function Headquarters({ step }: { step: number }) {
  const big = step >= S.hq;
  const lift = step === S.lift;
  return (
    <g>
      {/* Halo en el suelo */}
      <ellipse cx={HQ.x} cy={HQ.y + 4} rx="72" ry="40" fill={AQUA} filter="url(#city-glow)" style={{ transition: ease, opacity: big ? 0.28 : 0.12 }} />
      <Tower x={HQ.x} y={HQ.y} w={42} fh={15} floors={big ? (lift ? 6 : 5) : 1} max={6} skin={big ? SKINS.teal : SKINS.off} />
      {/* Local de una planta: puerta encendida, así se reconoce como tienda */}
      <path d="M213 254.5 L225 248.5 L225 238 L213 244Z" fill={MAGENTA_LIVE} />
      <g style={{ transition: ease, opacity: big ? 0 : 1 }}>
        <Label x={HQ.x} y={265} text="Tu negocio" />
      </g>
      <g style={{ transition: ease, opacity: big ? 1 : 0 }}>
        <Label x={HQ.x} y={265} text="Tu web · matriz" tone={TEAL} strong />
      </g>
    </g>
  );
}

function Store({ b, step }: { b: Branch; step: number }) {
  const visible = step >= S.branches;
  const highlighted = step === S.districts && !!b.district;
  const dimmed = step === S.districts && !b.district;
  const dusty = step === S.dust && b.id === "yt";
  const branded = step >= S.quality || highlighted;
  const color = b.tone === "teal" ? TEAL : MAGENTA;
  const floors = !visible ? 0 : dusty ? 2 : step === S.lift ? b.floors + 1 : branded ? b.floors : 2;
  const beam = (step === S.ads || highlighted) && visible;
  const index = branches.indexOf(b);

  return (
    <g style={{ transition: ease, opacity: !visible ? 0 : dimmed ? 0.35 : 1 }}>
      <ellipse cx={b.x} cy={b.y + 3} rx="42" ry="22" fill={color} filter="url(#city-glow)" style={{ transition: ease, opacity: dusty ? 0 : branded ? 0.4 : 0.1 }} />
      <Tower
        x={b.x}
        y={b.y}
        w={25}
        fh={11}
        floors={floors}
        max={b.floors + 1}
        skin={dusty ? SKINS.dust : branded ? SKINS[b.tone] : SKINS.off}
        delay={step === S.branches ? index * 110 : 0}
      />
      {/* Haz de luz: barrio destacado o vitrina con pauta */}
      <path
        d={`M${b.x - 25} ${b.y} L${b.x - 34} ${b.y - 86} L${b.x + 34} ${b.y - 86} L${b.x + 25} ${b.y} L${b.x} ${b.y + 12.5}Z`}
        fill={b.tone === "teal" ? "url(#city-beam)" : "url(#city-beam-m)"}
        style={{ transition: ease, opacity: beam ? 0.75 : 0 }}
      />
      <Label x={b.x} y={b.y + 16} text={b.name} tone={dusty ? "#8A8A99" : branded ? color : undefined} />
      {b.district && (
        <g style={{ transition: ease, opacity: highlighted ? 1 : 0 }}>
          <Label x={b.x} y={b.y + 36} text={b.district} tone={color} strong />
        </g>
      )}
      {/* Abandono: polvo sobre la vitrina apagada */}
      <g style={{ transition: ease, opacity: dusty ? 1 : 0 }}>
        <ellipse cx={b.x} cy={b.y + 8} rx="38" ry="11" fill="#A9A9B8" opacity="0.28" filter="url(#city-glow)" />
        {[
          [-30, -26],
          [-14, -40],
          [8, -36],
          [26, -22],
          [-22, -8],
          [30, -4],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={b.x + dx} cy={b.y + dy} r={1.2 + (i % 3) * 0.5} fill="#C9C9D6" fillOpacity="0.7" />
        ))}
        <Label x={b.x} y={b.y - 66} text="Sin atención" tone="#8A8A99" />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- Tú y tu negocio */

// Íconos de línea del kit de marca (base Lucide, 24 px)
const ICONS: Record<string, React.ReactNode> = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  box: <path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8" />,
  accounts: <path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h4" />,
  team: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
    </>
  ),
};

function Owner({ visible, reduced }: { visible: boolean; reduced: boolean }) {
  const items = [
    { x: 86, y: 128, label: "Cuentas", icon: "accounts", color: MAGENTA_LIVE },
    { x: 314, y: 128, label: "Productos", icon: "box", color: AQUA },
    { x: 86, y: 304, label: "Equipo", icon: "team", color: MAGENTA_LIVE },
    { x: 314, y: 304, label: "Clientes", icon: "users", color: AQUA },
  ];
  return (
    <g>
      {items.map((it, i) => {
        const line = `M${it.x} ${it.y} Q${(it.x + HQ.x) / 2} ${(it.y + HQ.y) / 2 - 20} ${HQ.x} ${HQ.y - 6}`;
        return (
          <g
            key={it.label}
            style={{
              transition: ease,
              transitionDelay: visible ? `${i * 90}ms` : "0ms",
              opacity: visible ? 1 : 0,
              transform: visible ? "none" : "scale(0.6)",
              transformOrigin: `${HQ.x}px ${HQ.y}px`,
            }}
          >
            <path d={line} fill="none" stroke={it.color} strokeOpacity="0.4" strokeWidth="1.1" strokeDasharray="3 5" strokeLinecap="round" />
            {visible && !reduced && (
              <circle r="2.4" fill={it.color}>
                <animateMotion dur="2.4s" begin={`-${i * 0.6}s`} repeatCount="indefinite" path={line} />
              </circle>
            )}
            <circle cx={it.x} cy={it.y} r="27" fill={it.color} opacity="0.3" filter="url(#city-glow)" />
            <rect x={it.x - 23} y={it.y - 23} width="46" height="46" rx="14" fill="#1C1C33" stroke={it.color} strokeOpacity="0.75" strokeWidth="1.2" />
            <path d={`M${it.x - 13} ${it.y - 22} h26`} stroke="#fff" strokeOpacity="0.4" strokeWidth="1" strokeLinecap="round" />
            <g transform={`translate(${it.x - 11} ${it.y - 11}) scale(0.92)`} fill="none" stroke={it.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {ICONS[it.icon]}
            </g>
            <text x={it.x} y={it.y + 39} textAnchor="middle" fontSize="11" fontWeight="600" fill={CREAM}>
              {it.label}
            </text>
          </g>
        );
      })}

      {/* Marcador: aquí estás tú */}
      <g style={{ transition: ease, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(-14px)" }}>
        <path d="M200 206 L193 193 H207Z" fill={MAGENTA} />
        <circle cx="200" cy="180" r="17" fill={MAGENTA} />
        <g transform="translate(190.4 170) scale(0.8)" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {ICONS.team}
        </g>
        <text x="200" y="156" textAnchor="middle" fontSize="11" fontWeight="700" fill={CREAM}>
          Tú
        </text>
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------- Avisos */

function Notice({ x, y, text, icon, show, delay }: { x: number; y: number; text: string; icon: "heart" | "chat" | "share" | "star"; show: boolean; delay: number }) {
  const w = text.length * 6.7 + 32;
  const pink = icon === "heart" || icon === "share";
  const glyph = {
    heart: "M8 14S2 10.4 2 6.2A3.2 3.2 0 0 1 8 4.4a3.2 3.2 0 0 1 6 1.8C14 10.4 8 14 8 14Z",
    chat: "M2 3h12v8H7l-3 3v-3H2Z",
    share: "M9 3l5 4.5L9 12V9.3C5.5 9.3 3.5 10.5 2 13c.3-4 2.6-6.6 7-7Z",
    star: "M8 1.8l1.9 4 4.3.6-3.1 3 .8 4.3L8 11.6l-3.9 2.1.8-4.3-3.1-3 4.3-.6Z",
  }[icon];
  return (
    <g
      style={{
        transition: "opacity 0.4s ease, transform 0.6s cubic-bezier(0.2, 0.9, 0.25, 1.2)",
        transitionDelay: show ? `${delay}ms` : "0ms",
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(12px) scale(0.85)",
        transformOrigin: `${x + w / 2}px ${y + 24}px`,
      }}
    >
      <rect x={x} y={y} width={w} height="24" rx="12" fill="#22223C" stroke={pink ? MAGENTA_LIVE : AQUA} strokeOpacity="0.7" strokeWidth="1" />
      <circle cx={x + 12} cy={y + 12} r="8.5" fill={pink ? MAGENTA : TEAL} />
      <path d={glyph} fill="#fff" transform={`translate(${x + 7} ${y + 7}) scale(0.62)`} />
      <text x={x + 25} y={y + 15.6} fontSize="10" fontWeight="600" fill={CREAM}>
        {text}
      </text>
    </g>
  );
}

function Star({ x, y }: { x: number; y: number }) {
  return <path d="M8 1.8l1.9 4 4.3.6-3.1 3 .8 4.3L8 11.6l-3.9 2.1.8-4.3-3.1-3 4.3-.6Z" fill="#F5B400" transform={`translate(${x - 8} ${y - 8})`} />;
}
