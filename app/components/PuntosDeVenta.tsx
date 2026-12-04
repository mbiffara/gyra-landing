"use client";

import { useEffect, useState } from "react";
import { IcArrow, IcLocate, IcSearch } from "./icons";
import StoreMap, { type LatLng, type MapPoint } from "./StoreMap";

type Punto = {
  id: number;
  nombre: string;
  barrio: string;
  calle: string;
  // Sin coordenadas = sin pin (tienda online).
  lat?: number;
  lng?: number;
  url?: string;
  type: "dietética" | "mercado" | "almacén" | "online";
};

const PDV: Punto[] = [
  { id: 1, nombre: "Selva Mercado", barrio: "Chacarita", calle: "Av. Álvarez Thomas 4", lat: -34.5832, lng: -58.4446, type: "mercado" },
  { id: 2, nombre: "Zoja Market", barrio: "Palermo", calle: "Av. Santa Fe 4872", lat: -34.5777, lng: -58.4284, type: "mercado" },
  { id: 3, nombre: "Soho Market", barrio: "Palermo Soho", calle: "Borges 1842", lat: -34.5871, lng: -58.4279, type: "almacén" },
  { id: 4, nombre: "Selva Mercado", barrio: "Palermo", calle: "Aráoz 2515", lat: -34.5857, lng: -58.4147, type: "mercado" },
  { id: 5, nombre: "Casa NOA", barrio: "Palermo", calle: "Castex 3390", lat: -34.578, lng: -58.4059, type: "almacén" },
  { id: 6, nombre: "Jaial", barrio: "Palermo", calle: "Av. Scalabrini Ortiz 3306", lat: -34.5895, lng: -58.4228, type: "dietética" },
  { id: 7, nombre: "Casa NOA", barrio: "Palermo", calle: "Árabe Siria 2990", lat: -34.581, lng: -58.4138, type: "almacén" },
  { id: 8, nombre: "E Kosher", barrio: "Palermo", calle: "Cabello 3719", lat: -34.5802, lng: -58.4121, type: "almacén" },
  { id: 9, nombre: "Le Pot Market", barrio: "Almagro", calle: "Av. Medrano 458", lat: -34.6054, lng: -58.4213, type: "mercado" },
  { id: 10, nombre: "Coquitos", barrio: "San Nicolás", calle: "Cerrito 204", lat: -34.6061, lng: -58.3822, type: "dietética" },
  { id: 11, nombre: "Vitalcer", barrio: "Recoleta", calle: "Av. Córdoba 1821", lat: -34.5995, lng: -58.3934, type: "dietética" },
  { id: 12, nombre: "Club Saludable", barrio: "Recoleta", calle: "Av. Callao 834", lat: -34.5993, lng: -58.3931, type: "dietética" },
  { id: 13, nombre: "Selva Mercado", barrio: "Recoleta", calle: "Av. Pueyrredón 1887", lat: -34.5895, lng: -58.3998, type: "mercado" },
  { id: 14, nombre: "Selva Mercado", barrio: "Las Cañitas", calle: "Ortega y Gasset 1808", lat: -34.5702, lng: -58.4325, type: "mercado" },
  { id: 15, nombre: "Almazen", barrio: "Las Cañitas", calle: "Gorostiaga 1891", lat: -34.5671, lng: -58.4381, type: "almacén" },
  { id: 16, nombre: "Eco Despensa", barrio: "Las Cañitas", calle: "Migueletes 734", lat: -34.5669, lng: -58.4335, type: "almacén" },
  { id: 17, nombre: "Eneldo", barrio: "Las Cañitas", calle: "Maure 1635", lat: -34.5661, lng: -58.4356, type: "mercado" },
  { id: 18, nombre: "Shafe Almacén", barrio: "Belgrano", calle: "Dragones 2000", lat: -34.5538, lng: -58.4402, type: "almacén" },
  { id: 19, nombre: "Supermercado chino La Pampa", barrio: "Belgrano", calle: "La Pampa 800", lat: -34.555, lng: -58.4374, type: "almacén" },
  { id: 20, nombre: "Jaial", barrio: "Belgrano", calle: "Moldes 2454", lat: -34.5604, lng: -58.4623, type: "dietética" },
  { id: 21, nombre: "Vitalcer", barrio: "Núñez", calle: "Congreso 2501", lat: -34.556, lng: -58.4639, type: "dietética" },
  { id: 22, nombre: "Vitalcer", barrio: "Saavedra", calle: "Av. Balbín 3945", lat: -34.5547, lng: -58.4858, type: "dietética" },
  { id: 23, nombre: "Vitalcer", barrio: "Saavedra", calle: "Av. Balbín 4151", lat: -34.5549, lng: -58.4903, type: "dietética" },
  { id: 24, nombre: "Eneldo", barrio: "Villa Devoto", calle: "Av. Beiró 5259", lat: -34.6135, lng: -58.5245, type: "mercado" },
  { id: 25, nombre: "Dietética Rojas", barrio: "Villa Devoto", calle: "Lope de Vega 3473", lat: -34.6339, lng: -58.5002, type: "dietética" },
  { id: 26, nombre: "Carmín", barrio: "Floresta", calle: "Caracas 1721", lat: -34.6112, lng: -58.471, type: "almacén" },
  { id: 27, nombre: "Le Pot Market", barrio: "Caballito", calle: "Av. Acoyte 216", lat: -34.6157, lng: -58.4378, type: "mercado" },
  { id: 28, nombre: "Eneldo Caballito", barrio: "Caballito", calle: "Av. Rivadavia 5595", lat: -34.6216, lng: -58.4442, type: "mercado" },
  { id: 29, nombre: "Vitalcer", barrio: "Caballito", calle: "Av. Directorio 405", lat: -34.6277, lng: -58.4325, type: "dietética" },
  { id: 30, nombre: "Vitalcer", barrio: "Caballito", calle: "Av. La Plata 71", lat: -34.616, lng: -58.4292, type: "dietética" },
  { id: 31, nombre: "Vitalcer", barrio: "Caballito", calle: "Av. Rivadavia 4984", lat: -34.6183, lng: -58.4361, type: "dietética" },
  { id: 32, nombre: "Quiero Natural", barrio: "Chacarita", calle: "Av. Jorge Newbery 1667", lat: -34.5964, lng: -58.459, type: "dietética" },
  { id: 33, nombre: "Vitalcer", barrio: "Vicente López", calle: "San Martín 2131", lat: -34.5279, lng: -58.4915, type: "dietética" },
  { id: 34, nombre: "Vitalcer", barrio: "Vicente López", calle: "Av. Maipú 1072", lat: -34.5257, lng: -58.4826, type: "dietética" },
  { id: 35, nombre: "Vitalcer", barrio: "Olivos", calle: "Av. Maipú 2693", lat: -34.5107, lng: -58.4906, type: "dietética" },
  { id: 36, nombre: "Vieja Aldea", barrio: "Olivos", calle: "Av. Maipú 2955", lat: -34.5087, lng: -58.4918, type: "dietética" },
  { id: 37, nombre: "Angélica", barrio: "Olivos", calle: "Av. Maipú 3105", lat: -34.5071, lng: -58.4925, type: "dietética" },
  { id: 38, nombre: "Más Orgánicos", barrio: "Gral. Pacheco", calle: "Cabildo 676", lat: -34.4648, lng: -58.6292, type: "almacén" },
  { id: 39, nombre: "Eneldo Pilar", barrio: "Pilar", calle: "Caamaño 1060, Officia Life local 10", lat: -34.4351, lng: -58.8302, type: "mercado" },
  { id: 40, nombre: "Adorato Almacén", barrio: "Rosario", calle: "Mendoza 1216", lat: -32.9512, lng: -60.6411, type: "almacén" },
  { id: 41, nombre: "Le Panem", barrio: "Rosario", calle: "Salta 1222", lat: -32.9391, lng: -60.6381, type: "almacén" },
  { id: 42, nombre: "Semilla Mercado", barrio: "Rosario", calle: "Güemes 2511", lat: -32.9325, lng: -60.655, type: "mercado" },
  { id: 43, nombre: "Senda Market", barrio: "Yerba Buena, Tucumán", calle: "Perú 1261", lat: -26.8085, lng: -65.2868, type: "mercado" },
  { id: 44, nombre: "Almazen", barrio: "Colegiales", calle: "Zabala 1693", lat: -34.5635, lng: -58.4425, type: "almacén" },
  { id: 45, nombre: "Almazen", barrio: "Belgrano", calle: "La Pampa 2085", lat: -34.563, lng: -58.4512, type: "almacén" },
  { id: 46, nombre: "Tina & Co", barrio: "Belgrano", calle: "Mendoza 1678", lat: -34.5571, lng: -58.4504, type: "almacén" },
  { id: 47, nombre: "Tienda Nova", barrio: "Barrio Norte", calle: "Arenales 2891", lat: -34.591, lng: -58.4059, type: "mercado" },
  { id: 48, nombre: "Tienda Nova", barrio: "Caballito", calle: "Av. Alberdi 298 (entrada por Viel 510)", lat: -34.6229, lng: -58.432, type: "mercado" },
  { id: 49, nombre: "Tienda Nova", barrio: "Villa Crespo", calle: "Av. Corrientes 5433", lat: -34.5977, lng: -58.4409, type: "mercado" },
  { id: 50, nombre: "Tienda Nova", barrio: "Recoleta", calle: "Av. Pueyrredón 1121", lat: -34.5974, lng: -58.4032, type: "mercado" },
  { id: 51, nombre: "Tienda Nova", barrio: "Colegiales", calle: "Av. Federico Lacroze 2559", lat: -34.572, lng: -58.4462, type: "mercado" },
  { id: 52, nombre: "Marquet", barrio: "Recoleta", calle: "Av. Santa Fe 2882", lat: -34.592, lng: -58.407, type: "mercado" },
  { id: 53, nombre: "Badian Natural Market", barrio: "Palermo", calle: "Bonpland 2013", lat: -34.5808, lng: -58.4342, type: "mercado" },
  { id: 54, nombre: "Kol Tov Mercado Natural", barrio: "Villa Urquiza", calle: "Franklin D. Roosevelt 5163", lat: -34.574, lng: -58.4875, type: "mercado" },
  { id: 55, nombre: "Kol Tov Mercado Natural", barrio: "Tigre", calle: "Club Náutico Hacoaj", lat: -34.4294, lng: -58.5865, type: "mercado" },
  { id: 56, nombre: "Tienda Nova", barrio: "Belgrano", calle: "Av. Juramento 2492", lat: -34.5625, lng: -58.46, type: "mercado" },
  { id: 57, nombre: "Vitaminate Mercado Natural", barrio: "Saavedra", calle: "Av. Balbín 3506", lat: -34.5545, lng: -58.4762, type: "mercado" },
];

// Distancia en km entre dos puntos (haversine).
const kmBetween = (a: LatLng, b: LatLng) => {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r;
  const dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};

const fmtKm = (km: number) =>
  km < 1 ? `${Math.round(km * 1000)} m` : `${km.toLocaleString("es-AR", { maximumFractionDigits: km < 10 ? 1 : 0 })} km`;

const mapsUrl = (p: Punto) =>
  p.url ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.nombre}, ${p.calle}, ${p.barrio}, Buenos Aires`)}`;

const FILTERS: [string, string][] = [
  ["todos", "Todos"],
  ["dietética", "Dietéticas"],
  ["mercado", "Mercados"],
  ["almacén", "Almacenes"],
];

export default function PuntosDeVenta() {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<string>("todos");
  const [active, setActive] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [user, setUser] = useState<LatLng | null>(null);
  const [geo, setGeo] = useState<"idle" | "locating" | "error">("idle");

  const locate = () => {
    if (!navigator.geolocation) return setGeo("error");
    setGeo("locating");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUser({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeo("idle");
      },
      () => setGeo("error"),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  };

  // Si el visitante ya dio permiso antes, lo ubicamos sin preguntar.
  useEffect(() => {
    navigator.permissions
      ?.query({ name: "geolocation" })
      .then((st) => st.state === "granted" && locate())
      .catch(() => {});
  }, []);

  const dist = (p: Punto) => (user && p.lat !== undefined && p.lng !== undefined ? kmBetween(user, { lat: p.lat, lng: p.lng }) : undefined);

  const filtered = PDV.filter((p) => {
    const okQ = !q || `${p.nombre} ${p.barrio} ${p.calle}`.toLowerCase().includes(q.toLowerCase());
    const okF = filter === "todos" || p.type === filter;
    return okQ && okF;
  });
  if (user) filtered.sort((a, b) => (dist(a) ?? Infinity) - (dist(b) ?? Infinity));
  const pinned = filtered.filter((p): p is Punto & MapPoint => p.lat !== undefined && p.lng !== undefined);
  const activePin = pinned.find((p) => p.id === active) || pinned[0];

  return (
    <section className="puntos" id="puntos" data-screen-label="07 Puntos de Venta">
      <div className="container">
        <div className="head">
          <span className="eb">Puntos de venta</span>
          <h2>
            No estamos en todos lados. <em>Estamos donde tiene sentido.</em>
          </h2>
          <p>
            Elegimos los puntos de venta con criterio. Si querés que lleguemos a tu barrio,{" "}
            <a href="#sumate" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>
              escribinos y lo vemos
            </a>
            .
          </p>
        </div>

        <div className="locator">
          <div className="panel">
            <div className="search">
              <input
                type="text"
                placeholder="Buscá por barrio, calle o nombre"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
              <span className="ic">
                <IcSearch />
              </span>
            </div>
            <button
              type="button"
              className={`near ${user ? "on" : ""}`}
              onClick={locate}
              disabled={geo === "locating"}
            >
              <IcLocate width={14} height={14} />
              {geo === "locating" ? "Buscando…" : user ? "Ordenado por cercanía" : "Cerca mío"}
            </button>
            {geo === "error" && (
              <div className="near-err">No pudimos acceder a tu ubicación. Buscá por barrio o calle.</div>
            )}
            <div className="filters">
              {FILTERS.map(([k, l]) => (
                <button key={k} className={filter === k ? "on" : ""} onClick={() => setFilter(k)} type="button">
                  {l}
                </button>
              ))}
            </div>
            <div className="results">
              {filtered.length === 0 && (
                <div style={{ padding: "24px 8px", fontStyle: "italic", opacity: 0.7, fontSize: 14 }}>
                  No encontramos nada por ahí. Pedí que lleguemos a tu barrio.
                </div>
              )}
              {filtered.map((p) => (
                <div
                  key={p.id}
                  className={`result ${active === p.id ? "active" : ""}`}
                  onMouseEnter={() => setActive(p.id)}
                  onClick={() => {
                    setActive(p.id);
                    setFocus(p.id);
                  }}
                >
                  <span className="pin">{p.id}</span>
                  <div>
                    <div className="nm">{p.nombre}</div>
                    <div className="ad">
                      {p.calle} · {p.barrio}
                      {dist(p) !== undefined && <> · {fmtKm(dist(p)!)}</>}
                    </div>
                  </div>
                  <a className="dist" href={mapsUrl(p)} target="_blank" rel="noreferrer">
                    {p.type === "online" ? "Comprar" : "Ver mapa"}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="map">
            <StoreMap points={pinned} activeId={activePin?.id} focusId={focus} user={user} onSelect={setActive} />

            {activePin && (
              <div className="tooltip">
                <strong>{activePin.nombre}</strong>
                {activePin.calle} · {activePin.barrio}
              </div>
            )}
          </div>
        </div>

        <div className="ask">
          <div className="txt">¿Querés que lleguemos a tu barrio?</div>
          <a
            href="#sumate"
            className="btn solid-azul"
            style={{ background: "var(--gyra-azul)", color: "var(--gyra-crema)" }}
          >
            Pedinos un punto <IcArrow width={14} height={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
