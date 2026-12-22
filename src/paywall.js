// TodoAnime welcome: an invitation to support the plugin, shown once per user (new and existing).
// "Ingresar" stores kino.storage "todoanime_welcomed" = { at } and opens the plugin.
import { LOGO, LOGO_ASPECT } from "./logo.js";

export const KOFI = "https://ko-fi.com/xuperplugins";
export const CAFECITO = "https://cafecito.app/xuperpluginx";

const STORAGE_KEY = "todoanime_welcomed";

export const hasSeenWelcome = () => { try { return !!kino.storage.get(STORAGE_KEY); } catch { return false; } };
export const markWelcomeSeen = () => { try { kino.storage.set(STORAGE_KEY, JSON.stringify({ at: Date.now() })); } catch { /* full storage */ } };

const T = {
  es: {
    title: "Hice este plugin con mucho cariño",
    body: "Si te gusta y quieres apoyar, con lo que sea desde 1 dólar me ayudas a mantenerlo vivo para todos.",
    support: "¿Quieres donar?",
    kofi: "☕ Donar en Ko-fi", cafecito: "☕ Donar en Cafecito", scan: "O escanea el código con tu celular:",
    enter: "Ingresar", enterHint: "Puedes entrar ahora, dones o no.",
  },
  en: {
    title: "I made this plugin with love",
    body: "If you enjoy it, any donation from 1 dollar helps keep it alive for everyone.",
    support: "Want to donate?",
    kofi: "☕ Donate on Ko-fi", cafecito: "☕ Donate on Cafecito", scan: "Or scan the code with your phone:",
    enter: "Enter", enterHint: "You can come in now, whether you donate or not.",
  },
};

/** The welcome/donation screen (pure view): phone and TV, D-pad friendly. */
export function welcomeView(ctx) {
  const tv = ctx && ctx.device === "tv";
  const children = [
    { type: "Image", key: "pwMark", url: LOGO, aspect: LOGO_ASPECT, fit: "contain", h: 72, alt: "TodoAnime", altEn: "TodoAnime" },
    { type: "Text", key: "pwTitle", style: "h2", bold: true, textAlign: "center", text: T.es.title, textEn: T.en.title },
    { type: "Text", key: "pwBody", style: "p", textAlign: "center", text: T.es.body, textEn: T.en.body },
    { type: "Card", key: "pwSupportCard", variant: "outlined", children: [{ type: "Column", key: "pwSupportIn", padding: 16, gap: 12, crossAxisAlignment: "center", children: [
      { type: "Text", key: "pwSupport", style: "h4", bold: true, textAlign: "center", text: T.es.support, textEn: T.en.support },
      { type: "ElevatedButton", key: "pwKofi", labelText: T.es.kofi, labelTextEn: T.en.kofi, onPressed: "pwKofi" },
      { type: "ElevatedButton", key: "pwCafecito", labelText: T.es.cafecito, labelTextEn: T.en.cafecito, onPressed: "pwCafecito" },
      ...(tv ? [
        { type: "Text", key: "pwScan", style: "caption", color: "muted", textAlign: "center", text: T.es.scan, textEn: T.en.scan },
        { type: "Row", key: "pwQrs", mainAxisAlignment: "center", gap: 24, children: [
          { type: "Column", key: "pwQrK", crossAxisAlignment: "center", gap: 4, children: [
            { type: "QrImage", key: "pwQr", value: KOFI, size: 140 },
            { type: "Text", key: "pwUrl", style: "caption", color: "muted", text: "Ko-fi" }] },
          { type: "Column", key: "pwQrC", crossAxisAlignment: "center", gap: 4, children: [
            { type: "QrImage", key: "pwQr2", value: CAFECITO, size: 140 },
            { type: "Text", key: "pwUrl2", style: "caption", color: "muted", text: "Cafecito" }] }] }] : []),
    ] }] },
    { type: "ElevatedButton", key: "pwEnter", labelText: T.es.enter, labelTextEn: T.en.enter, onPressed: "pwEnter" },
    { type: "Text", key: "pwEnterHint", style: "caption", color: "muted", textAlign: "center", text: T.es.enterHint, textEn: T.en.enterHint },
  ];
  return { type: "Scaffold",
    // TV: no app bar of the plugin's (Kino's own bar, with its close, is shown instead). Kino < 1.1.2 drops the D-pad focus
    // when the enter button turns busy and it lands on the screen's first stop: with the plugin's X there a second OK closed it.
    ...(tv ? {} : { appBar: { type: "AppBar", title: "TodoAnime", mergeWithKinoBar: true, dense: true,
      leading: { type: "IconButton", icon: "close", onPressed: "close_screen", labelText: "Cerrar", labelTextEn: "Close" } } }),
    body: { type: "SingleChildScrollView", key: "welcome", children: [{ type: "Column", key: "pwCol", crossAxisAlignment: "center", padding: 24, gap: 16, children }] } };
}
