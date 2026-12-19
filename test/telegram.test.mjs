// The Telegram welcome and floating button (std 1.12.0) around TodoAnime's own donation welcome: that one goes first; the
// Telegram welcome waits for a later opening of the home.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createKino } from "../sdk/kino-shim.mjs";

const manifest = JSON.parse(readFileSync(new URL("../kino-plugin.json", import.meta.url), "utf8"));
const CONFIG = "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/config.json";
const TG = "https://t.me/Kinoapptv";
const ON = { enabled: true, welcome: true, button: true, welcomeVersion: 1, url: TG,
  imageTv: "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-tv.jpg",
  imagePhone: "https://raw.githubusercontent.com/xuper-plugin/kino-assets/main/telegram/welcome-phone.jpg", exclude: [] };
const installed = { "xuper-plugin/kino-plugin-kino-resolver": true };
const route = { name: "main", params: {} };
let telegram = ON, n = 0, plugin;
const fetchImpl = async (url) => String(url) === CONFIG
  ? (telegram ? new Response(JSON.stringify({ telegram }), { status: 200 }) : new Response("no", { status: 503 }))
  : new Response("nope", { status: 404 });
async function boot(tg = ON) {
  telegram = tg;
  globalThis.kino = createKino(manifest, { lang: "es-CO", device: "phone", fetchImpl }).kino;
  plugin = await import("../src/plugin.js?tg" + ++n);
}
const nodes = (t, out = []) => {
  if (Array.isArray(t)) { for (const x of t) nodes(x, out); return out; }
  if (!t || typeof t !== "object") return out;
  if (typeof t.type === "string") out.push(t);
  for (const v of Object.values(t)) if (v && typeof v === "object") nodes(v, out);
  return out;
};
const opensWelcome = (a) => !!(a && a.state && a.state.tg && a.state.tg.welcome === true);
const isWelcome = (t) => !!t && t.body && t.body.key === "tgWelcome";
const TITLE = "Vas a salir al grupo de Telegram oficial de Kino";
const hasTg = (t) => nodes(t).some((x) => x.type === "FloatingActionButton" || x.key === "tgWelcome");
const ev = (name, state = {}, device = "phone") => plugin.screenEvent({ name, state, route, device, installed });
const screenEventArg = (name, state, arg) => plugin.screenEvent({ name, state, arg, route, device: "phone", installed });
const view = (state, device = "phone") => plugin.screen({ state, device, installed, route });

test("the donation welcome goes first; Telegram's comes on a later opening, in place of the home, until Continuar; the button stays", async () => {
  await boot();
  const first = await ev("open");
  assert.ok(!opensWelcome(first), "not behind the donation welcome");
  assert.equal(first.ui, undefined, "no pop-up");
  assert.equal(kino.storage.get("tgSeen"), null);
  await ev("pwEnter");
  const later = await ev("open", first.state);
  assert.ok(opensWelcome(later));
  assert.equal(later.ui, undefined);
  assert.equal(kino.storage.get("tgSeen"), null, "the open does not mark it");
  const st = { ...first.state, ...later.state };
  assert.ok(isWelcome(await view(st)), "the home IS the welcome while due");
  const closed = await screenEventArg("tgJoin", st, "close");
  assert.equal(closed.go, undefined);
  assert.equal(closed.state.tg.welcome, false);
  assert.ok(kino.storage.get("tgSeen"), "seen on Continuar");
  const after = { ...st, ...closed.state };
  const home = await view(after);
  assert.equal(home.floatingActionButton.key, "tgFab");
  assert.ok(!isWelcome(home));
  assert.ok(!opensWelcome(await ev("open", first.state)), "never again");
  assert.deepEqual((await screenEventArg("tgJoin", after, "join")).go, { url: { href: TG, title: TITLE } });
});

test("the donation welcome itself carries neither button nor pop-up; switch off or unreadable shows nothing", async () => {
  await boot();
  const first = await ev("open");
  assert.ok(!hasTg(await view(first.state)));
  for (const tg of [{ ...ON, enabled: false }, null]) {
    await boot(tg);
    await ev("pwEnter");
    const later = await ev("open");
    assert.ok(!opensWelcome(later));
    assert.ok(!hasTg(await view(later.state)));
  }
});
