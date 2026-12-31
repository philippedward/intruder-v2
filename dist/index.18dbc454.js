// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, globalName) {
  /* eslint-disable no-undef */
  var globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
      ? self
      : typeof window !== 'undefined'
      ? window
      : typeof global !== 'undefined'
      ? global
      : {};
  /* eslint-enable no-undef */

  // Save the require from previous bundle to this closure if any
  var previousRequire =
    typeof globalObject[parcelRequireName] === 'function' &&
    globalObject[parcelRequireName];

  var cache = previousRequire.cache || {};
  // Do not use `require` to prevent Webpack from trying to bundle this call
  var nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module);

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire =
          typeof globalObject[parcelRequireName] === 'function' &&
          globalObject[parcelRequireName];
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error("Cannot find module '" + name + "'");
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = (cache[name] = new newRequire.Module(name));

      modules[name][0].call(
        module.exports,
        localRequire,
        module,
        module.exports,
        this
      );
    }

    return cache[name].exports;

    function localRequire(x) {
      var res = localRequire.resolve(x);
      return res === false ? {} : newRequire(res);
    }

    function resolve(x) {
      var id = modules[name][1][x];
      return id != null ? id : x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports;
      },
      {},
    ];
  };

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName];
    },
  });

  globalObject[parcelRequireName] = newRequire;

  for (var i = 0; i < entry.length; i++) {
    newRequire(entry[i]);
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(mainEntry);

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports;

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports;
      });

      // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }
})({"j2YDk":[function(require,module,exports) {
var global = arguments[3];
var HMR_HOST = null;
var HMR_PORT = null;
var HMR_SECURE = false;
var HMR_ENV_HASH = "d6ea1d42532a7575";
var HMR_USE_SSE = false;
module.bundle.HMR_BUNDLE_ID = "0bcb44a518dbc454";
"use strict";
/* global HMR_HOST, HMR_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ var OVERLAY_ID = "__parcel__error__overlay__";
var OldModule = module.bundle.Module;
function Module(moduleName) {
    OldModule.call(this, moduleName);
    this.hot = {
        data: module.bundle.hotData[moduleName],
        _acceptCallbacks: [],
        _disposeCallbacks: [],
        accept: function(fn) {
            this._acceptCallbacks.push(fn || function() {});
        },
        dispose: function(fn) {
            this._disposeCallbacks.push(fn);
        }
    };
    module.bundle.hotData[moduleName] = undefined;
}
module.bundle.Module = Module;
module.bundle.hotData = {};
var checkedAssets /*: {|[string]: boolean|} */ , assetsToDispose /*: Array<[ParcelRequire, string]> */ , assetsToAccept /*: Array<[ParcelRequire, string]> */ ;
function getHostname() {
    return HMR_HOST || (location.protocol.indexOf("http") === 0 ? location.hostname : "localhost");
}
function getPort() {
    return HMR_PORT || location.port;
}
// eslint-disable-next-line no-redeclare
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== "undefined") {
    var hostname = getHostname();
    var port = getPort();
    var protocol = HMR_SECURE || location.protocol == "https:" && ![
        "localhost",
        "127.0.0.1",
        "0.0.0.0"
    ].includes(hostname) ? "wss" : "ws";
    var ws;
    if (HMR_USE_SSE) ws = new EventSource("/__parcel_hmr");
    else try {
        ws = new WebSocket(protocol + "://" + hostname + (port ? ":" + port : "") + "/");
    } catch (err) {
        if (err.message) console.error(err.message);
        ws = {};
    }
    // Web extension context
    var extCtx = typeof browser === "undefined" ? typeof chrome === "undefined" ? null : chrome : browser;
    // Safari doesn't support sourceURL in error stacks.
    // eval may also be disabled via CSP, so do a quick check.
    var supportsSourceURL = false;
    try {
        (0, eval)('throw new Error("test"); //# sourceURL=test.js');
    } catch (err) {
        supportsSourceURL = err.stack.includes("test.js");
    }
    // $FlowFixMe
    ws.onmessage = async function(event /*: {data: string, ...} */ ) {
        checkedAssets = {} /*: {|[string]: boolean|} */ ;
        assetsToAccept = [];
        assetsToDispose = [];
        var data /*: HMRMessage */  = JSON.parse(event.data);
        if (data.type === "update") {
            // Remove error overlay if there is one
            if (typeof document !== "undefined") removeErrorOverlay();
            let assets = data.assets.filter((asset)=>asset.envHash === HMR_ENV_HASH);
            // Handle HMR Update
            let handled = assets.every((asset)=>{
                return asset.type === "css" || asset.type === "js" && hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle);
            });
            if (handled) {
                console.clear();
                // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
                if (typeof window !== "undefined" && typeof CustomEvent !== "undefined") window.dispatchEvent(new CustomEvent("parcelhmraccept"));
                await hmrApplyUpdates(assets);
                // Dispose all old assets.
                let processedAssets = {} /*: {|[string]: boolean|} */ ;
                for(let i = 0; i < assetsToDispose.length; i++){
                    let id = assetsToDispose[i][1];
                    if (!processedAssets[id]) {
                        hmrDispose(assetsToDispose[i][0], id);
                        processedAssets[id] = true;
                    }
                }
                // Run accept callbacks. This will also re-execute other disposed assets in topological order.
                processedAssets = {};
                for(let i = 0; i < assetsToAccept.length; i++){
                    let id = assetsToAccept[i][1];
                    if (!processedAssets[id]) {
                        hmrAccept(assetsToAccept[i][0], id);
                        processedAssets[id] = true;
                    }
                }
            } else fullReload();
        }
        if (data.type === "error") {
            // Log parcel errors to console
            for (let ansiDiagnostic of data.diagnostics.ansi){
                let stack = ansiDiagnostic.codeframe ? ansiDiagnostic.codeframe : ansiDiagnostic.stack;
                console.error("\uD83D\uDEA8 [parcel]: " + ansiDiagnostic.message + "\n" + stack + "\n\n" + ansiDiagnostic.hints.join("\n"));
            }
            if (typeof document !== "undefined") {
                // Render the fancy html overlay
                removeErrorOverlay();
                var overlay = createErrorOverlay(data.diagnostics.html);
                // $FlowFixMe
                document.body.appendChild(overlay);
            }
        }
    };
    if (ws instanceof WebSocket) {
        ws.onerror = function(e) {
            if (e.message) console.error(e.message);
        };
        ws.onclose = function() {
            console.warn("[parcel] \uD83D\uDEA8 Connection to the HMR server was lost");
        };
    }
}
function removeErrorOverlay() {
    var overlay = document.getElementById(OVERLAY_ID);
    if (overlay) {
        overlay.remove();
        console.log("[parcel] \u2728 Error resolved");
    }
}
function createErrorOverlay(diagnostics) {
    var overlay = document.createElement("div");
    overlay.id = OVERLAY_ID;
    let errorHTML = '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">';
    for (let diagnostic of diagnostics){
        let stack = diagnostic.frames.length ? diagnostic.frames.reduce((p, frame)=>{
            return `${p}
<a href="/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`;
        }, "") : diagnostic.stack;
        errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map((hint)=>"<div>\uD83D\uDCA1 " + hint + "</div>").join("")}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ""}
      </div>
    `;
    }
    errorHTML += "</div>";
    overlay.innerHTML = errorHTML;
    return overlay;
}
function fullReload() {
    if ("reload" in location) location.reload();
    else if (extCtx && extCtx.runtime && extCtx.runtime.reload) extCtx.runtime.reload();
}
function getParents(bundle, id) /*: Array<[ParcelRequire, string]> */ {
    var modules = bundle.modules;
    if (!modules) return [];
    var parents = [];
    var k, d, dep;
    for(k in modules)for(d in modules[k][1]){
        dep = modules[k][1][d];
        if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) parents.push([
            bundle,
            k
        ]);
    }
    if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id));
    return parents;
}
function updateLink(link) {
    var href = link.getAttribute("href");
    if (!href) return;
    var newLink = link.cloneNode();
    newLink.onload = function() {
        if (link.parentNode !== null) // $FlowFixMe
        link.parentNode.removeChild(link);
    };
    newLink.setAttribute("href", // $FlowFixMe
    href.split("?")[0] + "?" + Date.now());
    // $FlowFixMe
    link.parentNode.insertBefore(newLink, link.nextSibling);
}
var cssTimeout = null;
function reloadCSS() {
    if (cssTimeout) return;
    cssTimeout = setTimeout(function() {
        var links = document.querySelectorAll('link[rel="stylesheet"]');
        for(var i = 0; i < links.length; i++){
            // $FlowFixMe[incompatible-type]
            var href /*: string */  = links[i].getAttribute("href");
            var hostname = getHostname();
            var servedFromHMRServer = hostname === "localhost" ? new RegExp("^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):" + getPort()).test(href) : href.indexOf(hostname + ":" + getPort());
            var absolute = /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0 && !servedFromHMRServer;
            if (!absolute) updateLink(links[i]);
        }
        cssTimeout = null;
    }, 50);
}
function hmrDownload(asset) {
    if (asset.type === "js") {
        if (typeof document !== "undefined") {
            let script = document.createElement("script");
            script.src = asset.url + "?t=" + Date.now();
            if (asset.outputFormat === "esmodule") script.type = "module";
            return new Promise((resolve, reject)=>{
                var _document$head;
                script.onload = ()=>resolve(script);
                script.onerror = reject;
                (_document$head = document.head) === null || _document$head === void 0 || _document$head.appendChild(script);
            });
        } else if (typeof importScripts === "function") {
            // Worker scripts
            if (asset.outputFormat === "esmodule") return import(asset.url + "?t=" + Date.now());
            else return new Promise((resolve, reject)=>{
                try {
                    importScripts(asset.url + "?t=" + Date.now());
                    resolve();
                } catch (err) {
                    reject(err);
                }
            });
        }
    }
}
async function hmrApplyUpdates(assets) {
    global.parcelHotUpdate = Object.create(null);
    let scriptsToRemove;
    try {
        // If sourceURL comments aren't supported in eval, we need to load
        // the update from the dev server over HTTP so that stack traces
        // are correct in errors/logs. This is much slower than eval, so
        // we only do it if needed (currently just Safari).
        // https://bugs.webkit.org/show_bug.cgi?id=137297
        // This path is also taken if a CSP disallows eval.
        if (!supportsSourceURL) {
            let promises = assets.map((asset)=>{
                var _hmrDownload;
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0 ? void 0 : _hmrDownload.catch((err)=>{
                    // Web extension fix
                    if (extCtx && extCtx.runtime && extCtx.runtime.getManifest().manifest_version == 3 && typeof ServiceWorkerGlobalScope != "undefined" && global instanceof ServiceWorkerGlobalScope) {
                        extCtx.runtime.reload();
                        return;
                    }
                    throw err;
                });
            });
            scriptsToRemove = await Promise.all(promises);
        }
        assets.forEach(function(asset) {
            hmrApply(module.bundle.root, asset);
        });
    } finally{
        delete global.parcelHotUpdate;
        if (scriptsToRemove) scriptsToRemove.forEach((script)=>{
            if (script) {
                var _document$head2;
                (_document$head2 = document.head) === null || _document$head2 === void 0 || _document$head2.removeChild(script);
            }
        });
    }
}
function hmrApply(bundle /*: ParcelRequire */ , asset /*:  HMRAsset */ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (asset.type === "css") reloadCSS();
    else if (asset.type === "js") {
        let deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID];
        if (deps) {
            if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                let oldDeps = modules[asset.id][1];
                for(let dep in oldDeps)if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    let id = oldDeps[dep];
                    let parents = getParents(module.bundle.root, id);
                    if (parents.length === 1) hmrDelete(module.bundle.root, id);
                }
            }
            if (supportsSourceURL) // Global eval. We would use `new Function` here but browser
            // support for source maps is better with eval.
            (0, eval)(asset.output);
            // $FlowFixMe
            let fn = global.parcelHotUpdate[asset.id];
            modules[asset.id] = [
                fn,
                deps
            ];
        } else if (bundle.parent) hmrApply(bundle.parent, asset);
    }
}
function hmrDelete(bundle, id) {
    let modules = bundle.modules;
    if (!modules) return;
    if (modules[id]) {
        // Collect dependencies that will become orphaned when this module is deleted.
        let deps = modules[id][1];
        let orphans = [];
        for(let dep in deps){
            let parents = getParents(module.bundle.root, deps[dep]);
            if (parents.length === 1) orphans.push(deps[dep]);
        }
        // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
        delete modules[id];
        delete bundle.cache[id];
        // Now delete the orphans.
        orphans.forEach((id)=>{
            hmrDelete(module.bundle.root, id);
        });
    } else if (bundle.parent) hmrDelete(bundle.parent, id);
}
function hmrAcceptCheck(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true;
    // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
    let parents = getParents(module.bundle.root, id);
    let accepted = false;
    while(parents.length > 0){
        let v = parents.shift();
        let a = hmrAcceptCheckOne(v[0], v[1], null);
        if (a) // If this parent accepts, stop traversing upward, but still consider siblings.
        accepted = true;
        else {
            // Otherwise, queue the parents in the next level upward.
            let p = getParents(module.bundle.root, v[1]);
            if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false;
                break;
            }
            parents.push(...p);
        }
    }
    return accepted;
}
function hmrAcceptCheckOne(bundle /*: ParcelRequire */ , id /*: string */ , depsByBundle /*: ?{ [string]: { [string]: string } }*/ ) {
    var modules = bundle.modules;
    if (!modules) return;
    if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
        // If we reached the root bundle without finding where the asset should go,
        // there's nothing to do. Mark as "accepted" so we don't reload the page.
        if (!bundle.parent) return true;
        return hmrAcceptCheck(bundle.parent, id, depsByBundle);
    }
    if (checkedAssets[id]) return true;
    checkedAssets[id] = true;
    var cached = bundle.cache[id];
    assetsToDispose.push([
        bundle,
        id
    ]);
    if (!cached || cached.hot && cached.hot._acceptCallbacks.length) {
        assetsToAccept.push([
            bundle,
            id
        ]);
        return true;
    }
}
function hmrDispose(bundle /*: ParcelRequire */ , id /*: string */ ) {
    var cached = bundle.cache[id];
    bundle.hotData[id] = {};
    if (cached && cached.hot) cached.hot.data = bundle.hotData[id];
    if (cached && cached.hot && cached.hot._disposeCallbacks.length) cached.hot._disposeCallbacks.forEach(function(cb) {
        cb(bundle.hotData[id]);
    });
    delete bundle.cache[id];
}
function hmrAccept(bundle /*: ParcelRequire */ , id /*: string */ ) {
    // Execute the module.
    bundle(id);
    // Run the accept callbacks in the new version of the module.
    var cached = bundle.cache[id];
    if (cached && cached.hot && cached.hot._acceptCallbacks.length) cached.hot._acceptCallbacks.forEach(function(cb) {
        var assetsToAlsoAccept = cb(function() {
            return getParents(module.bundle.root, id);
        });
        if (assetsToAlsoAccept && assetsToAccept.length) {
            assetsToAlsoAccept.forEach(function(a) {
                hmrDispose(a[0], a[1]);
            });
            // $FlowFixMe[method-unbinding]
            assetsToAccept.push.apply(assetsToAccept, assetsToAlsoAccept);
        }
    });
}

},{}],"1SICI":[function(require,module,exports) {
/* =========================================================
   CONSTANTES & SEUILS
========================================================= */ const TRANSPARENCY_THRESHOLD = 0.1;
const CLICK_RADIUS_PX = 12;
/* =========================================================
   SÉLECTEURS DOM — ÉCRANS & NAVIGATION
========================================================= */ const firstScreen = document.getElementById("first-screen");
const startScreen = document.getElementById("start-screen");
const gameOverScreen = document.getElementById("game-over");
const gameOverMessage = document.getElementById("game-over-message");
const pauseMenu = document.getElementById("pause-menu");
const menuButton = document.getElementById("menu-button");
/* =========================================================
   SÉLECTEURS DOM — CAROUSEL NORMAL
========================================================= */ const track = document.querySelector(".carousel-track");
const rooms = document.querySelectorAll(".img-text");
const btnLeft = document.querySelector(".arrow-left");
const btnRight = document.querySelector(".arrow-right");
const carousel = document.getElementById("carousel");
/* =========================================================
   SÉLECTEURS DOM — CAROUSEL HARD
========================================================= */ const carouselHard = document.getElementById("carousel-hard");
const trackHard = document.querySelector(".carousel-track-hard");
const roomsHard = document.querySelectorAll(".img-text-hard");
const btnLeftHard = document.querySelector(".arrow-left-hard");
const btnRightHard = document.querySelector(".arrow-right-hard");
const timerElementHard = document.getElementById("timer-hard");
/* =========================================================
   SÉLECTEURS DOM — TIMER & BOUTONS
========================================================= */ const timerElement = document.getElementById("timer");
const difficultyButtons = document.querySelectorAll(".difficulty-button");
const restartButton = document.getElementById("restart-button");
const backButton = document.getElementById("back-button");
const resumeButton = document.getElementById("resume-button");
const quitButton = document.getElementById("quit-button");
/* =========================================================
   SÉLECTEURS DOM — SETTINGS
========================================================= */ const pauseTitle = document.getElementById("pause-title");
const pauseMainButtons = document.getElementById("pause-main-buttons");
const settingsMain = document.getElementById("settings-main");
const panelGraphics = document.getElementById("panel-graphics");
const panelSound = document.getElementById("panel-sound");
/* =========================================================
   VARIABLES GLOBALES — JEU
========================================================= */ let index = 0;
let indexHard = 0;
let timeLeft = 120;
let monsterCount = 0;
let timerInterval = null;
let monsterInterval = null;
let glitchInterval = null;
let timestampInterval = null;
let doorInterval = null;
let objectInterval = null;
let timeAlertPlayed = false;
let alarmPlayed = false;
/* =========================================================
   VARIABLES GLOBALES — MONSTRES
========================================================= */ let monsterQueue = [];
let lastSpawnedMonster = null;
let monsterQueueHard = [];
let lastSpawnedMonsterHard = null;
const monsterRegistry = [];
/* =========================================================
   VARIABLES GLOBALES — OBJETS (MODE HARD)
========================================================= */ let objectCount = 0;
let objectQueue = [];
let lastSpawnedObject = null;
let totalObjects = 10;
let missedObjects = 0;
/* =========================================================
   VARIABLES GLOBALES — SETTINGS & AUDIO
========================================================= */ let masterVolume = 0.5;
let musicVolume = 0.5;
let clickVolume = 0.5;
let settingsFromFirst = false;
let firstMusicStarted = false;
/* =========================================================
   VOLUME — BASE & HELPERS
========================================================= */ const BASE_VOLUMES = {
    "ambiance-music": 1.0,
    "first-screen-music": 0.9,
    "win-sound": 1.0,
    "alarm-sound": 0.1,
    "dead-sound": 1.0,
    "iiii-sound": 0.6,
    "time-sound": 0.9,
    "monster-glitch-sound": 0.9,
    "r-door-sound": 1.0,
    "l-door-sound": 1.0,
    "hover-sound": 0.8,
    "clicking-sound": 0.8,
    "camera-sound": 0.7,
    "missed-sound": 0.6,
    "loading-sound": 0.4
};
function getVolume(id) {
    const base = BASE_VOLUMES[id] ?? 0.5;
    const el = document.getElementById(id);
    if (!el) return 0;
    const isMusicClass = el.classList.contains("sound-music");
    const isClickClass = el.classList.contains("sound-click");
    if (isMusicClass) return Math.min(1, masterVolume * musicVolume * base);
    if (isClickClass) return Math.min(1, masterVolume * clickVolume * base);
    return Math.min(1, masterVolume * base);
}
function applyVolumes() {
    Object.keys(BASE_VOLUMES).forEach((id)=>{
        const el = document.getElementById(id);
        if (el) el.volume = getVolume(id);
    });
}
/* =========================================================
   AUDIO — STOP HELPERS
========================================================= */ function stopAllSounds() {
    document.querySelectorAll("audio:not(#first-screen-music):not(#alarm-sound)").forEach((el)=>{
        el.pause();
        el.currentTime = 0;
    });
}
function stopEverything() {
    clearIntervals();
    document.querySelectorAll("audio").forEach((el)=>{
        el.pause();
        el.currentTime = 0;
    });
}
/* =========================================================
   AUDIO — MUSIQUE PREMIER ÉCRAN
========================================================= */ function stopFirstScreenMusic() {
    const music = document.getElementById("first-screen-music");
    music.pause();
    music.currentTime = 0;
}
function playFirstScreenMusic() {
    const music = document.getElementById("first-screen-music");
    music.volume = getVolume("first-screen-music");
    music.play().catch(()=>{
        document.addEventListener("click", ()=>{
            music.play().catch((err)=>console.log("Erreur first-screen-music:", err));
        }, {
            once: true
        });
    });
}
document.addEventListener("click", ()=>{
    if (!firstMusicStarted) {
        firstMusicStarted = true;
        playFirstScreenMusic();
    }
}, {
    once: true
});
playFirstScreenMusic();
/* =========================================================
   CAROUSEL — NORMAL
========================================================= */ function updateCarousel() {
    track.style.transform = `translateX(-${index * 100}%)`;
}
/* =========================================================
   CAROUSEL — HARD
========================================================= */ function updateCarouselHard() {
    trackHard.style.transform = `translateX(-${indexHard * 100}%)`;
}
/* =========================================================
   TIMER — NORMAL
========================================================= */ function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = minutes + ":" + seconds.toString().padStart(2, "0");
    if (timeLeft === 0 && !alarmPlayed) {
        const alarm = document.getElementById("alarm-sound");
        alarm.currentTime = 0;
        alarm.volume = getVolume("alarm-sound");
        alarm.play().catch((err)=>console.log("Erreur alarm-sound:", err));
        alarmPlayed = true;
    }
    if (timeLeft <= 30 && !timeAlertPlayed) {
        const timeSound = document.getElementById("time-sound");
        timeSound.currentTime = 0;
        timeSound.volume = getVolume("time-sound");
        timeSound.play().catch((err)=>console.log("Erreur time-sound:", err));
        timeAlertPlayed = true;
    }
    if (timeLeft > 0) timeLeft--;
    else endGame(true);
}
/* =========================================================
   TIMER — HARD
========================================================= */ function updateTimerHard() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElementHard.textContent = minutes + ":" + seconds.toString().padStart(2, "0");
    if (timeLeft <= 30 && !timeAlertPlayed) {
        const timeSound = document.getElementById("time-sound");
        timeSound.currentTime = 0;
        timeSound.volume = getVolume("time-sound");
        timeSound.play().catch((err)=>console.log("Erreur time-sound:", err));
        timeAlertPlayed = true;
    }
    if (timeLeft > 0) timeLeft--;
    else endGame(true);
}
/* =========================================================
   INTERVALS — CLEAR & START
========================================================= */ function clearIntervals() {
    clearInterval(timerInterval);
    clearInterval(monsterInterval);
    clearInterval(glitchInterval);
    clearInterval(timestampInterval);
    clearInterval(doorInterval);
    clearInterval(objectInterval);
}
function _buildDoorInterval() {
    const doorSounds = [
        "r-door-sound",
        "l-door-sound"
    ];
    const doorPlayCount = {
        "r-door-sound": 0,
        "l-door-sound": 0
    };
    function playRandomDoor() {
        const notEnough = doorSounds.filter((id)=>doorPlayCount[id] < 2);
        const pool = notEnough.length > 0 ? notEnough : doorSounds;
        const randomId = pool[Math.floor(Math.random() * pool.length)];
        const sound = document.getElementById(randomId);
        sound.currentTime = 0;
        sound.volume = getVolume(randomId);
        sound.play().catch((err)=>console.log("Erreur door-sound:", err));
        doorPlayCount[randomId]++;
    }
    return setInterval(playRandomDoor, 25000);
}
function startIntervals() {
    timerInterval = setInterval(updateTimer, 1000);
    monsterInterval = setInterval(spawnMonster, 20000);
    doorInterval = _buildDoorInterval();
}
function startIntervalsHard() {
    timerInterval = setInterval(updateTimerHard, 1000);
    setTimeout(()=>{
        monsterInterval = setInterval(spawnMonsterHard, 20000);
        objectInterval = setInterval(spawnObject, 25000);
    }, 30000);
    doorInterval = _buildDoorInterval();
}
/* =========================================================
   MONSTRES — SPAWN NORMAL
========================================================= */ function buildMonsterQueue() {
    const allMonsters = Array.from(document.querySelectorAll(".monster-parent"));
    for(let i = allMonsters.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [allMonsters[i], allMonsters[j]] = [
            allMonsters[j],
            allMonsters[i]
        ];
    }
    if (lastSpawnedMonster !== null && allMonsters[0] === lastSpawnedMonster && allMonsters.length > 1) [allMonsters[0], allMonsters[1]] = [
        allMonsters[1],
        allMonsters[0]
    ];
    monsterQueue = allMonsters;
}
function spawnMonster() {
    if (monsterQueue.length === 0) buildMonsterQueue();
    let attempts = 0;
    while(monsterQueue.length > 0 && attempts < monsterQueue.length){
        const monster = monsterQueue.shift();
        if (monster.classList.contains("visible")) {
            monsterQueue.push(monster);
            attempts++;
            continue;
        }
        monster.classList.add("visible");
        monster.style.opacity = "1";
        lastSpawnedMonster = monster;
        monsterCount++;
        if (monsterCount >= 4) endGame(false);
        return;
    }
}
/* =========================================================
   MONSTRES — SPAWN HARD
========================================================= */ function buildMonsterQueueHard() {
    const allMonsters = Array.from(carouselHard.querySelectorAll(".monster-parent-hard"));
    for(let i = allMonsters.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [allMonsters[i], allMonsters[j]] = [
            allMonsters[j],
            allMonsters[i]
        ];
    }
    if (lastSpawnedMonsterHard !== null && allMonsters[0] === lastSpawnedMonsterHard && allMonsters.length > 1) [allMonsters[0], allMonsters[1]] = [
        allMonsters[1],
        allMonsters[0]
    ];
    monsterQueueHard = allMonsters;
}
function spawnMonsterHard() {
    if (monsterQueueHard.length === 0) buildMonsterQueueHard();
    let attempts = 0;
    while(monsterQueueHard.length > 0 && attempts < monsterQueueHard.length){
        const monster = monsterQueueHard.shift();
        if (monster.classList.contains("visible")) {
            monsterQueueHard.push(monster);
            attempts++;
            continue;
        }
        monster.classList.add("visible");
        monster.style.opacity = "1";
        lastSpawnedMonsterHard = monster;
        monsterCount++;
        if (monsterCount >= 4) endGame(false);
        return;
    }
}
/* =========================================================
   OBJETS — SPAWN & RESET (MODE HARD)
========================================================= */ function buildObjectQueue() {
    const allObjects = Array.from(carouselHard.querySelectorAll(".object-parent"));
    for(let i = allObjects.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [allObjects[i], allObjects[j]] = [
            allObjects[j],
            allObjects[i]
        ];
    }
    objectQueue = allObjects;
}
function spawnObject() {
    if (objectQueue.length === 0) buildObjectQueue();
    let obj = null;
    while(objectQueue.length > 0){
        const candidate = objectQueue.shift();
        if (!candidate.classList.contains("visible")) {
            obj = candidate;
            break;
        }
    }
    if (!obj) return;
    obj.classList.add("visible");
    obj.style.opacity = "1";
    setTimeout(()=>{
        if (!obj.classList.contains("visible")) return;
        obj.classList.remove("visible");
        obj.style.opacity = "0";
        missedObjects++;
        if (missedObjects >= 6) endGame(false);
    }, 20000);
}
function resetObjectsHard() {
    carouselHard.querySelectorAll(".object-parent").forEach((obj)=>{
        obj.classList.remove("visible", "found");
        obj.style.opacity = "1";
    });
    objectQueue = [];
    lastSpawnedObject = null;
    objectCount = 0;
}
/* =========================================================
   HIT TEST — DÉTECTION PIXEL ALPHA (MONSTRES)
========================================================= */ function setupMonsterClickTransparency(monsterImg) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = monsterImg.src;
    img.onload = ()=>{
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d", {
            willReadFrequently: true
        });
        ctx.drawImage(img, 0, 0, w, h);
        monsterRegistry.push({
            el: monsterImg,
            canvas,
            ctx
        });
    };
}
function hitTest(e) {
    const x = e.clientX, y = e.clientY;
    monsterRegistry.forEach(({ el, canvas, ctx })=>{
        const r = el.getBoundingClientRect();
        if (x < r.left || x > r.right || y < r.top || y > r.bottom) {
            el.style.pointerEvents = "auto";
            return;
        }
        const px = Math.floor((x - r.left) * canvas.width / r.width);
        const py = Math.floor((y - r.top) * canvas.height / r.height);
        const alpha = ctx.getImageData(px, py, 1, 1).data[3] / 255;
        el.style.pointerEvents = alpha <= TRANSPARENCY_THRESHOLD ? "none" : "auto";
    });
}
if (window.PointerEvent) {
    document.addEventListener("pointermove", hitTest, {
        passive: true
    });
    document.addEventListener("pointerdown", hitTest, {
        passive: true
    });
} else {
    document.addEventListener("touchmove", hitTest, {
        passive: true
    });
    document.addEventListener("touchstart", hitTest, {
        passive: true
    });
}
function hasOpaquePixelNearPoint(ctx, width, height, rect, cx, cy) {
    if (cx < rect.left - CLICK_RADIUS_PX || cx > rect.right + CLICK_RADIUS_PX || cy < rect.top - CLICK_RADIUS_PX || cy > rect.bottom + CLICK_RADIUS_PX) return false;
    const scaleX = rect.width / width;
    const scaleY = rect.height / height;
    if (!scaleX || !scaleY) return false;
    const imageX = (cx - rect.left) / scaleX;
    const imageY = (cy - rect.top) / scaleY;
    const radiusX = CLICK_RADIUS_PX / scaleX;
    const radiusY = CLICK_RADIUS_PX / scaleY;
    const left = Math.max(0, Math.floor(imageX - radiusX));
    const top = Math.max(0, Math.floor(imageY - radiusY));
    const right = Math.min(width - 1, Math.ceil(imageX + radiusX));
    const bottom = Math.min(height - 1, Math.ceil(imageY + radiusY));
    const pixels = ctx.getImageData(left, top, right - left + 1, bottom - top + 1);
    for(let y = top; y <= bottom; y++)for(let x = left; x <= right; x++){
        const screenX = rect.left + (x + 0.5) * scaleX;
        const screenY = rect.top + (y + 0.5) * scaleY;
        if ((screenX - cx) ** 2 + (screenY - cy) ** 2 > CLICK_RADIUS_PX ** 2) continue;
        const alphaIndex = ((y - top) * pixels.width + (x - left)) * 4 + 3;
        if (pixels.data[alphaIndex] >= 25) return true;
    }
    return false;
}
/* =========================================================
   HIT TEST — DÉTECTION MONSTRE SOUS LE CURSEUR (NORMAL)
========================================================= */ function getVisibleMonsterAtPoint(cx, cy) {
    const visibleMonsters = Array.from(document.querySelectorAll(".monster-parent.visible"));
    for (const monster of visibleMonsters){
        const rect = monster.getBoundingClientRect();
        if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) continue;
        const canvas = document.createElement("canvas");
        canvas.width = monster.naturalWidth;
        canvas.height = monster.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(monster, 0, 0);
        try {
            if (hasOpaquePixelNearPoint(ctx, monster.naturalWidth, monster.naturalHeight, rect, cx, cy)) return monster;
        } catch  {
            return monster;
        }
    }
    return null;
}
/* =========================================================
   HIT TEST — DÉTECTION MONSTRE SOUS LE CURSEUR (HARD)
========================================================= */ function getVisibleMonsterAtPointHard(cx, cy) {
    const visibleMonsters = Array.from(carouselHard.querySelectorAll(".monster-parent-hard.visible"));
    for (const monster of visibleMonsters){
        const rect = monster.getBoundingClientRect();
        if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) continue;
        const canvas = document.createElement("canvas");
        canvas.width = monster.naturalWidth;
        canvas.height = monster.naturalHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(monster, 0, 0);
        try {
            if (hasOpaquePixelNearPoint(ctx, monster.naturalWidth, monster.naturalHeight, rect, cx, cy)) return monster;
        } catch  {
            return monster;
        }
    }
    return null;
}
/* =========================================================
   HIT TEST — DÉTECTION OBJET SOUS LE CURSEUR (HARD)
========================================================= */ function getVisibleObjectAtPointHard(cx, cy) {
    const objects = Array.from(carouselHard.querySelectorAll(".object-parent:not(.found)"));
    for (const obj of objects){
        const rect = obj.getBoundingClientRect();
        if (cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom) continue;
        const canvas = document.createElement("canvas");
        canvas.width = obj.naturalWidth || 1;
        canvas.height = obj.naturalHeight || 1;
        const ctx = canvas.getContext("2d");
        try {
            ctx.drawImage(obj, 0, 0);
            if (hasOpaquePixelNearPoint(ctx, obj.naturalWidth || 1, obj.naturalHeight || 1, rect, cx, cy)) return obj;
        } catch  {
            return obj;
        }
    }
    return null;
}
/* =========================================================
   UI — BLACKOUT HELPER
========================================================= */ function createBlackout(fadeIn, callback) {
    const blackout = document.createElement("div");
    blackout.style.cssText = `
    position: fixed;
    inset: 0;
    background: black;
    z-index: 9999;
    opacity: ${fadeIn ? "0" : "1"};
    transition: opacity 1s ease;
    pointer-events: none;
    overflow: hidden;
  `;
    const scanLine = document.createElement("div");
    scanLine.style.cssText = `
    position: absolute;
    left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent);
    animation: blackout-scan 1.2s linear infinite;
    opacity: 0.5;
  `;
    const style = document.createElement("style");
    style.textContent = `
    @keyframes blackout-scan {
      0%   { top: -2px; }
      100% { top: 100%; }
    }
  `;
    document.head.appendChild(style);
    blackout.appendChild(scanLine);
    document.body.appendChild(blackout);
    requestAnimationFrame(()=>{
        blackout.style.opacity = fadeIn ? "1" : "0";
    });
    setTimeout(()=>{
        blackout.remove();
        style.remove();
        if (callback) callback();
    }, 1200);
}
/* =========================================================
   UI — LOADING BAR
========================================================= */ const loadingBar = document.createElement("div");
loadingBar.style.cssText = `
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  width: 80px;
  height: 7px;
  background: rgba(0, 255, 65, 0.2);
  border: 1px solid rgba(0, 255, 65, 0.4);
  display: none;
  overflow: hidden;
`;
const loadingFill = document.createElement("div");
loadingFill.style.cssText = `
  height: 100%;
  width: 0%;
  background: #00ff41;
  box-shadow: 0 0 6px #00ff41, 0 0 12px rgba(0,255,65,0.5);
`;
loadingBar.appendChild(loadingFill);
document.body.appendChild(loadingBar);
function moveBar(cx, cy) {
    loadingBar.style.left = cx - 40 + "px";
    loadingBar.style.top = cy + 35 + "px";
}
/* =========================================================
   UI — FAUX CURSEUR (boutons disabled)
========================================================= */ const fakeCursor = document.createElement("div");
fakeCursor.style.cssText = `
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  display: none;
  width: 60px;
  height: 60px;
`;
fakeCursor.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16">
  <line x1="2"  y1="2"  x2="14" y2="14" stroke="red" stroke-width="2.5"/>
  <line x1="14" y1="2"  x2="2"  y2="14" stroke="red" stroke-width="2.5"/>
</svg>`;
document.body.appendChild(fakeCursor);
let shakeFrame = null;
let mouseX = 0;
let mouseY = 0;
document.querySelectorAll("button[disabled]").forEach((btn)=>{
    btn.addEventListener("mouseenter", ()=>{
        fakeCursor.style.display = "block";
        let t = 0;
        function animateShake() {
            const dx = Math.sin(t * 0.8) * 4;
            const dy = Math.cos(t * 1.1) * 3;
            fakeCursor.style.left = mouseX + dx - 8 + "px";
            fakeCursor.style.top = mouseY + dy - 8 + "px";
            t += 0.4;
            shakeFrame = requestAnimationFrame(animateShake);
        }
        animateShake();
    });
    btn.addEventListener("mouseleave", ()=>{
        fakeCursor.style.display = "none";
        cancelAnimationFrame(shakeFrame);
    });
});
document.addEventListener("mousemove", (e)=>{
    mouseX = e.clientX;
    mouseY = e.clientY;
});
/* =========================================================
   HOLD LOGIC — HELPER PARTAGÉ
   Gère la barre de chargement + son + timeout de 2s
   Retourne { cancel } pour annuler depuis l'extérieur.
========================================================= */ function startHold(cx, cy, onComplete, onCancel) {
    let isHolding = true;
    moveBar(cx, cy);
    loadingBar.style.display = "block";
    loadingFill.style.transition = "none";
    loadingFill.style.width = "0%";
    const loadingSound = document.getElementById("loading-sound");
    loadingSound.currentTime = 0;
    loadingSound.volume = getVolume("loading-sound");
    loadingSound.play().catch((err)=>console.log("Erreur loading-sound:", err));
    requestAnimationFrame(()=>{
        loadingFill.style.transition = "width 2000ms linear";
        loadingFill.style.width = "100%";
    });
    function onMove(ev) {
        if (!isHolding) return;
        moveBar(ev.clientX, ev.clientY);
    }
    function cancelHold() {
        if (!isHolding) return;
        isHolding = false;
        clearTimeout(holdTimeout);
        loadingFill.style.transition = "none";
        loadingFill.style.width = "0%";
        loadingBar.style.display = "none";
        loadingSound.pause();
        loadingSound.currentTime = 0;
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", cancelHold);
        if (onCancel) onCancel();
    }
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", cancelHold);
    const holdTimeout = setTimeout(()=>{
        if (!isHolding) return;
        isHolding = false;
        loadingFill.style.transition = "none";
        loadingFill.style.width = "0%";
        loadingBar.style.display = "none";
        loadingSound.pause();
        loadingSound.currentTime = 0;
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", cancelHold);
        onComplete();
    }, 2000);
    return {
        cancel: cancelHold
    };
}
/* =========================================================
   HOLD LOGIC — EFFETS GLITCH POST-ÉLIMINATION
========================================================= */ function playGlitchEffect(container, withVideo) {
    container.classList.add("screen-glitch");
    const scanEl = document.createElement("div");
    scanEl.className = "screen-glitch-scan";
    container.appendChild(scanEl);
    const lineEl = document.createElement("div");
    lineEl.className = "screen-glitch-line";
    container.appendChild(lineEl);
    if (withVideo) {
        const glitchVideo = document.createElement("video");
        glitchVideo.src = "glitch1.mp4";
        glitchVideo.autoplay = true;
        glitchVideo.muted = true;
        glitchVideo.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.3;
      z-index: 102;
      pointer-events: none;
    `;
        container.appendChild(glitchVideo);
        setTimeout(()=>{
            container.classList.remove("screen-glitch");
            scanEl.remove();
            lineEl.remove();
            glitchVideo.remove();
        }, 2000);
    } else setTimeout(()=>{
        container.classList.remove("screen-glitch");
        scanEl.remove();
        lineEl.remove();
    }, 2000);
    const glitchSound = document.getElementById("monster-glitch-sound");
    glitchSound.currentTime = 0;
    glitchSound.volume = getVolume("monster-glitch-sound");
    glitchSound.play();
}
/* =========================================================
   HOLD LOGIC — CROIX ROUGE (clic dans le vide)
========================================================= */ function showMissedCross(cx, cy) {
    const missedSound = document.getElementById("missed-sound");
    missedSound.currentTime = 0;
    missedSound.volume = getVolume("missed-sound");
    missedSound.play().catch((err)=>console.log("Erreur missed-sound:", err));
    document.body.classList.add("cursor-locked");
    const shakeCross = document.createElement("div");
    shakeCross.style.cssText = `
    position: fixed;
    pointer-events: none;
    z-index: 9999;
    left: ${cx - 10}px;
    top:  ${cy - 10}px;
  `;
    shakeCross.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16">
    <line x1="2"  y1="2"  x2="14" y2="14" stroke="red" stroke-width="2.5"/>
    <line x1="14" y1="2"  x2="2"  y2="14" stroke="red" stroke-width="2.5"/>
  </svg>`;
    shakeCross.classList.add("cross-visible");
    document.body.appendChild(shakeCross);
    function followMouse(ev) {
        shakeCross.style.left = ev.clientX - 10 + "px";
        shakeCross.style.top = ev.clientY - 10 + "px";
    }
    document.addEventListener("mousemove", followMouse);
    setTimeout(()=>{
        shakeCross.remove();
        document.body.classList.remove("cursor-locked");
        document.removeEventListener("mousemove", followMouse);
    }, 800);
}
/* =========================================================
   CAROUSEL MOUSEDOWN — NORMAL
========================================================= */ document.getElementById("carousel").addEventListener("mousedown", (e)=>{
    if (e.button !== 0) return;
    if (e.target.closest("button, #timer, .text, .text-battery")) return;
    const cx = e.clientX;
    const cy = e.clientY;
    const hitMonster = getVisibleMonsterAtPoint(cx, cy);
    if (hitMonster) startHold(cx, cy, ()=>{
        hitMonster.classList.remove("visible");
        hitMonster.style.opacity = "0";
        monsterCount--;
        if (monsterCount < 0) monsterCount = 0;
        playGlitchEffect(carousel, true);
    });
    else {
        let lastCx = cx, lastCy = cy;
        startHold(cx, cy, ()=>showMissedCross(lastCx, lastCy), null);
        // suivi du curseur pendant le hold vide
        function trackVoid(ev) {
            lastCx = ev.clientX;
            lastCy = ev.clientY;
        }
        document.addEventListener("mousemove", trackVoid);
        document.addEventListener("mouseup", ()=>{
            document.removeEventListener("mousemove", trackVoid);
        }, {
            once: true
        });
    }
});
/* =========================================================
   CAROUSEL MOUSEDOWN — HARD
========================================================= */ carouselHard.addEventListener("mousedown", (e)=>{
    if (e.button !== 0) return;
    if (e.target.closest("button, #timer-hard, .text-hard, .text-battery-hard")) return;
    const cx = e.clientX;
    const cy = e.clientY;
    const hitMonster = getVisibleMonsterAtPointHard(cx, cy);
    const hitObject = getVisibleObjectAtPointHard(cx, cy);
    if (!hitMonster && hitObject) {
        startHold(cx, cy, ()=>{
            missedObjects--;
            if (missedObjects < 0) missedObjects = 0;
            hitObject.classList.add("visible");
            hitObject.style.opacity = "1";
            setTimeout(()=>{
                hitObject.classList.remove("visible");
                hitObject.style.opacity = "0";
            }, 20000);
            playGlitchEffect(carouselHard, false);
        });
        return;
    }
    if (hitMonster) startHold(cx, cy, ()=>{
        hitMonster.classList.remove("visible");
        hitMonster.style.opacity = "0";
        monsterCount--;
        if (monsterCount < 0) monsterCount = 0;
        playGlitchEffect(carouselHard, true);
    });
    else {
        let lastCx = cx, lastCy = cy;
        startHold(cx, cy, ()=>showMissedCross(lastCx, lastCy), null);
        function trackVoid(ev) {
            lastCx = ev.clientX;
            lastCy = ev.clientY;
        }
        document.addEventListener("mousemove", trackVoid);
        document.addEventListener("mouseup", ()=>{
            document.removeEventListener("mousemove", trackVoid);
        }, {
            once: true
        });
    }
});
carouselHard.addEventListener("dragstart", (e)=>e.preventDefault());
/* =========================================================
   LOGIQUE DE JEU — START / PAUSE / RESUME / END
========================================================= */ function startGame() {
    startScreen.style.display = "none";
    firstScreen.style.display = "none";
    gameOverScreen.style.display = "none";
    pauseMenu.style.display = "none";
    carousel.style.display = "block";
    menuButton.style.display = "block";
    timeLeft = 120;
    monsterCount = 0;
    monsterQueue = [];
    lastSpawnedMonster = null;
    timeAlertPlayed = false;
    alarmPlayed = false;
    const ambianceMusic = document.getElementById("ambiance-music");
    ambianceMusic.volume = getVolume("ambiance-music");
    ambianceMusic.currentTime = 0;
    ambianceMusic.play().catch((err)=>console.log("Erreur ambiance-music:", err));
    clearIntervals();
    document.getElementById("tuto-normal").style.display = "flex";
    createBlackout(false);
}
function startGameHard() {
    resetObjectsHard();
    startScreen.style.display = "none";
    firstScreen.style.display = "none";
    gameOverScreen.style.display = "none";
    pauseMenu.style.display = "none";
    carousel.style.display = "none";
    carouselHard.style.display = "block";
    menuButton.style.display = "block";
    timeLeft = 240;
    monsterCount = 0;
    missedObjects = 0;
    monsterQueueHard = [];
    lastSpawnedMonsterHard = null;
    timeAlertPlayed = false;
    timerElementHard.textContent = "4:00";
    const ambianceMusic = document.getElementById("ambiance-music");
    ambianceMusic.volume = getVolume("ambiance-music");
    ambianceMusic.currentTime = 0;
    ambianceMusic.play().catch((err)=>console.log("Erreur ambiance-music:", err));
    clearIntervals();
    document.getElementById("tuto-hard").style.display = "flex";
    createBlackout(false);
}
function pauseGame() {
    clearIntervals();
    menuButton.style.display = "none";
    document.getElementById("ambiance-music").pause();
    pauseTitle.innerHTML = `PAUSED<span class="point-animation-p">.</span>`;
    pauseMainButtons.style.display = "flex";
    settingsMain.style.display = "none";
    panelGraphics.style.display = "none";
    panelSound.style.display = "none";
    pauseMenu.style.display = "flex";
}
function resumeGame() {
    pauseMenu.style.display = "none";
    menuButton.style.display = "block";
    if (carouselHard.style.display === "block") startIntervalsHard();
    else startIntervals();
    const ambianceMusic = document.getElementById("ambiance-music");
    ambianceMusic.volume = getVolume("ambiance-music");
    ambianceMusic.play();
}
function endGame(won) {
    clearIntervals();
    stopAllSounds();
    restartButton.querySelector("h2").textContent = won ? "REPLAY" : "RETRY";
    if (!won) {
        const deadSound = document.getElementById("dead-sound");
        const iiiiSound = document.getElementById("iiii-sound");
        iiiiSound.currentTime = 0;
        iiiiSound.volume = getVolume("iiii-sound");
        iiiiSound.play().catch((err)=>console.log("Erreur iiii-sound:", err));
        deadSound.currentTime = 0;
        deadSound.volume = getVolume("dead-sound");
        deadSound.play().catch((err)=>console.log("Erreur dead-sound:", err));
        createBlackout(true, ()=>{
            carousel.style.display = "none";
            document.getElementById("carousel-hard").style.display = "none";
            pauseMenu.style.display = "none";
            gameOverScreen.style.display = "flex";
            menuButton.style.display = "none";
            gameOverMessage.innerHTML = "FAILED...";
        });
        return;
    }
    createBlackout(true, ()=>{
        carousel.style.display = "none";
        document.getElementById("carousel-hard").style.display = "none";
        pauseMenu.style.display = "none";
        gameOverScreen.style.display = "flex";
        menuButton.style.display = "none";
        gameOverMessage.innerHTML = `It's Gone... <span class="for-now-glow">For Now</span>`;
        const winSound = document.getElementById("win-sound");
        winSound.currentTime = 0;
        winSound.volume = getVolume("win-sound");
        winSound.play().catch((err)=>console.log("Erreur win-sound:", err));
    });
}
function resetGame() {
    stopAllSounds();
    index = 0;
    timeLeft = 120;
    monsterCount = 0;
    objectCount = 0;
    timeAlertPlayed = false;
    alarmPlayed = false;
    monsterQueue = [];
    lastSpawnedMonster = null;
    timerElement.textContent = "2:00";
    document.querySelectorAll(".monster-parent").forEach((monster)=>{
        monster.classList.remove("visible");
        monster.style.opacity = "0";
    });
    document.querySelectorAll(".object-parent").forEach((obj)=>{
        obj.classList.remove("visible");
        obj.style.opacity = "0";
    });
    updateCarousel();
    gameOverScreen.style.display = "none";
    carousel.style.display = "block";
    menuButton.style.display = "block";
    const ambianceMusic = document.getElementById("ambiance-music");
    ambianceMusic.volume = getVolume("ambiance-music");
    ambianceMusic.currentTime = 0;
    ambianceMusic.play().catch((err)=>console.log("Erreur ambiance-music:", err));
    clearIntervals();
    startIntervals();
    createBlackout(false);
}
function backToMenu() {
    clearIntervals();
    stopAllSounds();
    index = 0;
    timeLeft = 120;
    monsterCount = 0;
    objectCount = 0;
    monsterQueue = [];
    lastSpawnedMonster = null;
    timeAlertPlayed = false;
    alarmPlayed = false;
    resetObjectsHard();
    timerElement.textContent = "2:00";
    document.querySelectorAll(".monster-parent").forEach((monster)=>{
        monster.classList.remove("visible");
        monster.style.opacity = "0";
    });
    document.querySelectorAll(".object-parent").forEach((obj)=>{
        obj.classList.remove("visible");
        obj.style.opacity = "0";
    });
    updateCarousel();
    carousel.style.display = "none";
    document.getElementById("carousel-hard").style.display = "none";
    gameOverScreen.style.display = "none";
    pauseMenu.style.display = "none";
    startScreen.style.display = "none";
    firstScreen.style.display = "flex";
    menuButton.style.display = "none";
    resetSettings();
    playFirstScreenMusic();
}
/* =========================================================
   SETTINGS — FONCTIONS
========================================================= */ function resetSettings() {
    masterVolume = 0.5;
    musicVolume = 0.5;
    clickVolume = 0.5;
    document.getElementById("master-slider").value = 50;
    document.getElementById("music-slider").value = 50;
    document.getElementById("click-slider").value = 50;
    document.getElementById("master-value").textContent = "50%";
    document.getElementById("music-value").textContent = "50%";
    document.getElementById("click-value").textContent = "50%";
    document.getElementById("brightness-slider").value = 50;
    document.getElementById("brightness-value").textContent = "50%";
    document.querySelectorAll(".carousel-track img:not(.monster-parent)").forEach((img)=>{
        img.style.filter = "brightness(1)";
    });
}
function showPauseMain() {
    if (settingsFromFirst) {
        settingsFromFirst = false;
        pauseMenu.style.display = "none";
        firstScreen.style.display = "flex";
        const music = document.getElementById("first-screen-music");
        if (music.paused) music.play().catch((err)=>console.log("Erreur first-screen-music:", err));
        return;
    }
    pauseTitle.innerHTML = `PAUSED<span class="point-animation-p">.</span>`;
    pauseMainButtons.style.display = "flex";
    settingsMain.style.display = "none";
    panelGraphics.style.display = "none";
    panelSound.style.display = "none";
}
function showSettingsMain() {
    pauseTitle.innerHTML = `SETTINGS<span class="point-animation-p">.</span>`;
    pauseMainButtons.style.display = "none";
    settingsMain.style.display = "flex";
    panelGraphics.style.display = "none";
    panelSound.style.display = "none";
}
function showPanel(panel, title) {
    pauseTitle.innerHTML = `${title}<span class="point-animation-p">.</span>`;
    settingsMain.style.display = "none";
    panel.style.display = "flex";
}
/* =========================================================
   SETTINGS — EVENT LISTENERS
========================================================= */ document.getElementById("setting-button").addEventListener("click", ()=>{
    settingsFromFirst = false;
    showSettingsMain();
});
document.getElementById("settings-back").addEventListener("click", showPauseMain);
document.getElementById("btn-graphics").addEventListener("click", ()=>showPanel(panelGraphics, "GRAPHIC"));
document.getElementById("btn-sound").addEventListener("click", ()=>showPanel(panelSound, "SOUNDS"));
document.querySelectorAll(".panel-back").forEach((btn)=>{
    btn.addEventListener("click", showSettingsMain);
});
document.getElementById("brightness-slider").addEventListener("input", (e)=>{
    document.querySelectorAll(".carousel-track img:not(.monster-parent)").forEach((img)=>{
        img.style.filter = `brightness(${e.target.value / 100})`;
    });
    document.getElementById("brightness-value").textContent = e.target.value + "%";
});
document.getElementById("master-slider").addEventListener("input", (e)=>{
    masterVolume = e.target.value / 100;
    document.getElementById("master-value").textContent = e.target.value + "%";
    applyVolumes();
});
document.getElementById("music-slider").addEventListener("input", (e)=>{
    musicVolume = e.target.value / 100;
    document.getElementById("music-value").textContent = e.target.value + "%";
    applyVolumes();
});
document.getElementById("click-slider").addEventListener("input", (e)=>{
    clickVolume = e.target.value / 100;
    document.getElementById("click-value").textContent = e.target.value + "%";
    applyVolumes();
});
document.querySelectorAll("input[type='range']").forEach((slider)=>{
    slider.addEventListener("mousedown", ()=>slider.classList.add("dragging"));
    document.addEventListener("mouseup", ()=>slider.classList.remove("dragging"));
});
/* =========================================================
   BOUTONS PRINCIPAUX — EVENT LISTENERS
========================================================= */ menuButton.addEventListener("click", pauseGame);
resumeButton.addEventListener("click", resumeGame);
quitButton.addEventListener("click", backToMenu);
restartButton.addEventListener("click", resetGame);
backButton.addEventListener("click", backToMenu);
document.addEventListener("keydown", (event)=>{
    if (event.key !== "Escape" || event.repeat) return;
    if (pauseMenu.style.display === "flex") {
        if (settingsFromFirst) showPauseMain();
        else resumeGame();
        return;
    }
    const tutorialVisible = getComputedStyle(document.getElementById("tuto-normal")).display !== "none" || getComputedStyle(document.getElementById("tuto-hard")).display !== "none";
    const gameOverVisible = getComputedStyle(gameOverScreen).display !== "none";
    const gameActive = carousel.style.display === "block" || carouselHard.style.display === "block";
    if (gameActive && !tutorialVisible && !gameOverVisible) pauseGame();
});
document.getElementById("level-button").addEventListener("click", ()=>{
    firstScreen.style.display = "none";
    startScreen.style.display = "flex";
});
document.getElementById("back-to-first").addEventListener("click", ()=>{
    startScreen.style.display = "none";
    firstScreen.style.display = "flex";
});
document.getElementById("setting-button-first").addEventListener("click", ()=>{
    firstScreen.style.display = "none";
    pauseMenu.style.display = "flex";
    settingsFromFirst = true;
    showSettingsMain();
});
document.getElementById("skip-button").addEventListener("click", ()=>{
    document.getElementById("tuto-normal").style.display = "none";
    startIntervals();
});
document.getElementById("skip-button-hard").addEventListener("click", ()=>{
    document.getElementById("tuto-hard").style.display = "none";
    startIntervalsHard();
});
difficultyButtons.forEach((button)=>{
    if (button.getAttribute("data-difficulty") === "normal") button.addEventListener("click", ()=>{
        stopFirstScreenMusic();
        startGame();
    });
});
document.querySelector("[data-difficulty='hard']").addEventListener("click", ()=>{
    stopFirstScreenMusic();
    startGameHard();
});
/* =========================================================
   CAROUSEL — NAVIGATION (flèches)
========================================================= */ const cameraSound = document.getElementById("camera-sound");
function playCameraSound() {
    cameraSound.currentTime = 0;
    cameraSound.volume = getVolume("camera-sound");
    cameraSound.play();
}
function changeCamera(direction, hardMode) {
    if (hardMode) {
        indexHard = (indexHard + direction + roomsHard.length) % roomsHard.length;
        updateCarouselHard();
    } else {
        index = (index + direction + rooms.length) % rooms.length;
        updateCarousel();
    }
    playCameraSound();
}
btnRight.addEventListener("click", ()=>changeCamera(1, false));
btnLeft.addEventListener("click", ()=>changeCamera(-1, false));
btnRightHard.addEventListener("click", ()=>changeCamera(1, true));
btnLeftHard.addEventListener("click", ()=>changeCamera(-1, true));
document.addEventListener("keydown", (event)=>{
    if (getComputedStyle(pauseMenu).display !== "none" || getComputedStyle(gameOverScreen).display !== "none" || getComputedStyle(document.getElementById("tuto-normal")).display !== "none" || getComputedStyle(document.getElementById("tuto-hard")).display !== "none") return;
    const key = event.key.toLowerCase();
    if (key !== "arrowleft" && key !== "arrowright" && key !== "a" && key !== "d") return;
    const hardMode = carouselHard.style.display === "block";
    if (!hardMode && carousel.style.display !== "block") return;
    event.preventDefault();
    changeCamera(key === "arrowleft" || key === "a" ? -1 : 1, hardMode);
});
/* =========================================================
   AUDIO — HOVER & CLICK BOUTONS
========================================================= */ const hoverSound = document.getElementById("hover-sound");
document.querySelectorAll("button:not([disabled]):not(.arrows)").forEach((button)=>{
    let hasPlayed = false;
    button.addEventListener("mouseenter", ()=>{
        if (hasPlayed) return;
        hoverSound.currentTime = 0;
        hoverSound.volume = getVolume("hover-sound");
        hoverSound.play();
        hasPlayed = true;
    });
    button.addEventListener("mouseleave", ()=>{
        hasPlayed = false;
    });
    button.addEventListener("click", ()=>{
        const clickingSound = document.getElementById("clicking-sound");
        clickingSound.currentTime = 0;
        clickingSound.volume = getVolume("clicking-sound");
        clickingSound.play();
    });
});
/* =========================================================
   OEIL — SUIT LA SOURIS
========================================================= */ const eyeInside = document.querySelector(".insdie");
const eyeOutside = document.querySelector(".outside");
const videoAnimation = document.querySelector(".image-animation");
let eyeIdleTimeout = null;
document.addEventListener("mousemove", (e)=>{
    if (!eyeInside || !eyeOutside) return;
    eyeInside.style.opacity = "1";
    if (videoAnimation) videoAnimation.style.opacity = "0";
    const rect = eyeOutside.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const angle = Math.atan2(dy, dx);
    const maxDist = rect.width * 0.1;
    eyeInside.style.transform = `translate(calc(-50% + ${Math.cos(angle) * maxDist}px), calc(-50% + ${Math.sin(angle) * maxDist}px))`;
    clearTimeout(eyeIdleTimeout);
    eyeIdleTimeout = setTimeout(()=>{
        eyeInside.style.opacity = "0";
        if (videoAnimation) videoAnimation.style.opacity = "1";
    }, 1000);
});
/* =========================================================
   POP UP INFO
========================================================= */ const informationPop = document.getElementById("information-pop");
const info = document.getElementById("info");
const okButton = document.getElementById("ok-button");
informationPop.addEventListener("click", ()=>{
    info.style.display = "flex";
});
okButton.addEventListener("click", ()=>{
    info.style.display = "none";
});
info.addEventListener("click", (e)=>{
    if (e.target === info) info.style.display = "none";
});
/* =========================================================
   SÉCURITÉ — CLIC DROIT DÉSACTIVÉ
========================================================= */ document.addEventListener("contextmenu", (e)=>e.preventDefault());
document.addEventListener("mousedown", (e)=>{
    if (e.button === 2) e.preventDefault();
});
document.addEventListener("mouseup", (e)=>{
    if (e.button === 2) e.preventDefault();
});
/* =========================================================
   CYCLE DE VIE PAGE — STOP SONS
========================================================= */ window.addEventListener("pagehide", stopEverything);
window.addEventListener("beforeunload", stopEverything);
document.addEventListener("visibilitychange", ()=>{
    if (document.hidden) {
        document.querySelectorAll("audio").forEach((audio)=>audio.pause());
        return;
    }
    if (carousel.style.display !== "none" && pauseMenu.style.display === "none") document.getElementById("ambiance-music").play().catch(()=>{});
    if (firstScreen.style.display !== "none") document.getElementById("first-screen-music").play().catch(()=>{});
    if (gameOverScreen.style.display !== "none") {
        document.getElementById("win-sound").play().catch(()=>{});
        document.getElementById("alarm-sound").play().catch(()=>{});
        document.getElementById("dead-sound").play().catch(()=>{});
    }
});

},{}]},["j2YDk","1SICI"], "1SICI", "parcelRequire0300")

//# sourceMappingURL=index.18dbc454.js.map
