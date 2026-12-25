const Ga = () => {};
var gs = {};
const Or = { NODE_ADMIN: !1, SDK_VERSION: "${JSCORE_VERSION}" };
const f = function (n, e) {
        if (!n) throw Ze(e);
    },
    Ze = function (n) {
        return new Error("Firebase Database (" + Or.SDK_VERSION + ") INTERNAL ASSERT FAILED: " + n);
    };
const Dr = function (n) {
        const e = [];
        let t = 0;
        for (let i = 0; i < n.length; i++) {
            let s = n.charCodeAt(i);
            s < 128
                ? (e[t++] = s)
                : s < 2048
                  ? ((e[t++] = (s >> 6) | 192), (e[t++] = (s & 63) | 128))
                  : (s & 64512) === 55296 && i + 1 < n.length && (n.charCodeAt(i + 1) & 64512) === 56320
                    ? ((s = 65536 + ((s & 1023) << 10) + (n.charCodeAt(++i) & 1023)), (e[t++] = (s >> 18) | 240), (e[t++] = ((s >> 12) & 63) | 128), (e[t++] = ((s >> 6) & 63) | 128), (e[t++] = (s & 63) | 128))
                    : ((e[t++] = (s >> 12) | 224), (e[t++] = ((s >> 6) & 63) | 128), (e[t++] = (s & 63) | 128));
        }
        return e;
    },
    qa = function (n) {
        const e = [];
        let t = 0,
            i = 0;
        for (; t < n.length; ) {
            const s = n[t++];
            if (s < 128) e[i++] = String.fromCharCode(s);
            else if (s > 191 && s < 224) {
                const r = n[t++];
                e[i++] = String.fromCharCode(((s & 31) << 6) | (r & 63));
            } else if (s > 239 && s < 365) {
                const r = n[t++],
                    o = n[t++],
                    a = n[t++],
                    c = (((s & 7) << 18) | ((r & 63) << 12) | ((o & 63) << 6) | (a & 63)) - 65536;
                ((e[i++] = String.fromCharCode(55296 + (c >> 10))), (e[i++] = String.fromCharCode(56320 + (c & 1023))));
            } else {
                const r = n[t++],
                    o = n[t++];
                e[i++] = String.fromCharCode(((s & 15) << 12) | ((r & 63) << 6) | (o & 63));
            }
        }
        return e.join("");
    },
    Ii = {
        byteToCharMap_: null,
        charToByteMap_: null,
        byteToCharMapWebSafe_: null,
        charToByteMapWebSafe_: null,
        ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        get ENCODED_VALS() {
            return this.ENCODED_VALS_BASE + "+/=";
        },
        get ENCODED_VALS_WEBSAFE() {
            return this.ENCODED_VALS_BASE + "-_.";
        },
        HAS_NATIVE_SUPPORT: typeof atob == "function",
        encodeByteArray(n, e) {
            if (!Array.isArray(n)) throw Error("encodeByteArray takes an array as a parameter");
            this.init_();
            const t = e ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
                i = [];
            for (let s = 0; s < n.length; s += 3) {
                const r = n[s],
                    o = s + 1 < n.length,
                    a = o ? n[s + 1] : 0,
                    c = s + 2 < n.length,
                    l = c ? n[s + 2] : 0,
                    h = r >> 2,
                    u = ((r & 3) << 4) | (a >> 4);
                let d = ((a & 15) << 2) | (l >> 6),
                    _ = l & 63;
                (c || ((_ = 64), o || (d = 64)), i.push(t[h], t[u], t[d], t[_]));
            }
            return i.join("");
        },
        encodeString(n, e) {
            return this.HAS_NATIVE_SUPPORT && !e ? btoa(n) : this.encodeByteArray(Dr(n), e);
        },
        decodeString(n, e) {
            return this.HAS_NATIVE_SUPPORT && !e ? atob(n) : qa(this.decodeStringToByteArray(n, e));
        },
        decodeStringToByteArray(n, e) {
            this.init_();
            const t = e ? this.charToByteMapWebSafe_ : this.charToByteMap_,
                i = [];
            for (let s = 0; s < n.length; ) {
                const r = t[n.charAt(s++)],
                    a = s < n.length ? t[n.charAt(s)] : 0;
                ++s;
                const l = s < n.length ? t[n.charAt(s)] : 64;
                ++s;
                const u = s < n.length ? t[n.charAt(s)] : 64;
                if ((++s, r == null || a == null || l == null || u == null)) throw new ja();
                const d = (r << 2) | (a >> 4);
                if ((i.push(d), l !== 64)) {
                    const _ = ((a << 4) & 240) | (l >> 2);
                    if ((i.push(_), u !== 64)) {
                        const p = ((l << 6) & 192) | u;
                        i.push(p);
                    }
                }
            }
            return i;
        },
        init_() {
            if (!this.byteToCharMap_) {
                ((this.byteToCharMap_ = {}), (this.charToByteMap_ = {}), (this.byteToCharMapWebSafe_ = {}), (this.charToByteMapWebSafe_ = {}));
                for (let n = 0; n < this.ENCODED_VALS.length; n++)
                    ((this.byteToCharMap_[n] = this.ENCODED_VALS.charAt(n)),
                        (this.charToByteMap_[this.byteToCharMap_[n]] = n),
                        (this.byteToCharMapWebSafe_[n] = this.ENCODED_VALS_WEBSAFE.charAt(n)),
                        (this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]] = n),
                        n >= this.ENCODED_VALS_BASE.length && ((this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)] = n), (this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)] = n)));
            }
        },
    };
class ja extends Error {
    constructor() {
        (super(...arguments), (this.name = "DecodeBase64StringError"));
    }
}
const Lr = function (n) {
        const e = Dr(n);
        return Ii.encodeByteArray(e, !0);
    },
    en = function (n) {
        return Lr(n).replace(/\./g, "");
    },
    tn = function (n) {
        try {
            return Ii.decodeString(n, !0);
        } catch (e) {
            console.error("base64Decode failed: ", e);
        }
        return null;
    };
function za(n) {
    return Mr(void 0, n);
}
function Mr(n, e) {
    if (!(e instanceof Object)) return e;
    switch (e.constructor) {
        case Date:
            const t = e;
            return new Date(t.getTime());
        case Object:
            n === void 0 && (n = {});
            break;
        case Array:
            n = [];
            break;
        default:
            return e;
    }
    for (const t in e) !e.hasOwnProperty(t) || !Ka(t) || (n[t] = Mr(n[t], e[t]));
    return n;
}
function Ka(n) {
    return n !== "__proto__";
}
function Ya() {
    if (typeof self < "u") return self;
    if (typeof window < "u") return window;
    if (typeof global < "u") return global;
    throw new Error("Unable to locate global object.");
}
const Qa = () => Ya().__FIREBASE_DEFAULTS__,
    Ja = () => {
        if (typeof process > "u" || typeof gs > "u") return;
        const n = gs.__FIREBASE_DEFAULTS__;
        if (n) return JSON.parse(n);
    },
    Xa = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,
    Za = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,
    ms = new Set();
function Wn(n) {
    ms.has(n) || (ms.add(n), console.warn(`[@firebase/util] ${n}`));
}
function ec(n) {
    if (typeof n != "string") return !1;
    const e = Za.exec(n);
    if (!e) return !1;
    const t = Number(e[1]);
    return t >= 1 && t <= 65535;
}
function tc(n) {
    if (!n || typeof n != "object" || Array.isArray(n)) return;
    const e = n;
    if (("forceEnvironment" in e && (Wn("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."), delete e.forceEnvironment), "emulatorHosts" in e)) {
        const t = typeof location < "u" && location ? location.hostname : document.location?.hostname;
        if (!t || !Xa.test(t)) (Wn(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t || "unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`), delete e.emulatorHosts);
        else if (!e.emulatorHosts || typeof e.emulatorHosts != "object" || Array.isArray(e.emulatorHosts)) delete e.emulatorHosts;
        else {
            for (const i of Object.keys(e.emulatorHosts)) {
                const s = e.emulatorHosts[i];
                ec(s) || (Wn(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`), delete e.emulatorHosts[i]);
            }
            Object.keys(e.emulatorHosts).length === 0 && delete e.emulatorHosts;
        }
    }
    return Object.keys(e).length > 0 ? e : void 0;
}
const nc = () => {
        if (typeof document > "u") return;
        let n;
        try {
            n = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
        } catch {
            return;
        }
        const e = n && tn(n[1]);
        return e ? tc(JSON.parse(e)) : void 0;
    },
    wi = () => {
        try {
            return Ga() || Qa() || Ja() || nc();
        } catch (n) {
            console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);
            return;
        }
    },
    xr = (n) => wi()?.emulatorHosts?.[n],
    ic = (n) => {
        const e = xr(n);
        if (!e) return;
        const t = e.lastIndexOf(":");
        if (t <= 0 || t + 1 === e.length) throw new Error(`Invalid host ${e} with no separate hostname and port!`);
        const i = parseInt(e.substring(t + 1), 10);
        return e[0] === "[" ? [e.substring(1, t - 1), i] : [e.substring(0, t), i];
    },
    Fr = () => wi()?.config,
    Ur = (n) => wi()?.[`_${n}`];
class Tn {
    constructor() {
        ((this.reject = () => {}),
            (this.resolve = () => {}),
            (this.promise = new Promise((e, t) => {
                ((this.resolve = e), (this.reject = t));
            })));
    }
    wrapCallback(e) {
        return (t, i) => {
            (t ? this.reject(t) : this.resolve(i), typeof e == "function" && (this.promise.catch(() => {}), e.length === 1 ? e(t) : e(t, i)));
        };
    }
}
function sc(n, e) {
    if (n.uid) throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
    const t = { alg: "none", type: "JWT" },
        i = e || "demo-project",
        s = n.iat || 0,
        r = n.sub || n.user_id;
    if (!r) throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
    const o = { iss: `https://securetoken.google.com/${i}`, aud: i, iat: s, exp: s + 3600, auth_time: s, sub: r, user_id: r, firebase: { sign_in_provider: "custom", identities: {} }, ...n };
    return [en(JSON.stringify(t)), en(JSON.stringify(o)), ""].join(".");
}
function F() {
    return typeof navigator < "u" && typeof navigator.userAgent == "string" ? navigator.userAgent : "";
}
function Ci() {
    return typeof window < "u" && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(F());
}
function rc() {
    return typeof navigator < "u" && navigator.userAgent === "Cloudflare-Workers";
}
function oc() {
    const n = typeof chrome == "object" ? chrome.runtime : typeof browser == "object" ? browser.runtime : void 0;
    return typeof n == "object" && n.id !== void 0;
}
function Wr() {
    return typeof navigator == "object" && navigator.product === "ReactNative";
}
function ac() {
    const n = F();
    return n.indexOf("MSIE ") >= 0 || n.indexOf("Trident/") >= 0;
}
function cc() {
    return Or.NODE_ADMIN === !0;
}
function lc() {
    try {
        return typeof indexedDB == "object";
    } catch {
        return !1;
    }
}
function hc() {
    return new Promise((n, e) => {
        try {
            let t = !0;
            const i = "validate-browser-context-for-indexeddb-analytics-module",
                s = self.indexedDB.open(i);
            ((s.onsuccess = () => {
                (s.result.close(), t || self.indexedDB.deleteDatabase(i), n(!0));
            }),
                (s.onupgradeneeded = () => {
                    t = !1;
                }),
                (s.onerror = () => {
                    e(s.error?.message || "");
                }));
        } catch (t) {
            e(t);
        }
    });
}
const uc = "FirebaseError";
class re extends Error {
    constructor(e, t, i) {
        (super(t), (this.code = e), (this.customData = i), (this.name = uc), Object.setPrototypeOf(this, re.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Ot.prototype.create));
    }
}
class Ot {
    constructor(e, t, i) {
        ((this.service = e), (this.serviceName = t), (this.errors = i));
    }
    create(e, ...t) {
        const i = t[0] || {},
            s = `${this.service}/${e}`,
            r = this.errors[e],
            o = r ? dc(r, i) : "Error",
            a = `${this.serviceName}: ${o} (${s}).`;
        return new re(s, a, i);
    }
}
function dc(n, e) {
    try {
        let t = 0,
            i = "";
        for (; t < n.length; ) {
            const s = n.indexOf("{$", t);
            if (s === -1) {
                i += n.substring(t);
                break;
            }
            const r = n.indexOf("}", s + 2);
            if (r === -1) {
                i += n.substring(t);
                break;
            }
            const o = n.substring(s + 2, r),
                a = e[o];
            ((i += n.substring(t, s) + (a != null ? String(a) : `<${o}?>`)), (t = r + 1));
        }
        return i;
    } catch {
        return n;
    }
}
function vt(n) {
    return JSON.parse(n);
}
function A(n) {
    return JSON.stringify(n);
}
const Br = function (n) {
        let e = {},
            t = {},
            i = {},
            s = "";
        try {
            const r = n.split(".");
            ((e = vt(tn(r[0]) || "")), (t = vt(tn(r[1]) || "")), (s = r[2]), (i = t.d || {}), delete t.d);
        } catch {}
        return { header: e, claims: t, data: i, signature: s };
    },
    fc = function (n) {
        const e = Br(n),
            t = e.claims;
        return !!t && typeof t == "object" && t.hasOwnProperty("iat");
    },
    pc = function (n) {
        const e = Br(n).claims;
        return typeof e == "object" && e.admin === !0;
    };
function X(n, e) {
    return Object.prototype.hasOwnProperty.call(n, e);
}
function ze(n, e) {
    if (Object.prototype.hasOwnProperty.call(n, e)) return n[e];
}
function ti(n) {
    for (const e in n) if (Object.prototype.hasOwnProperty.call(n, e)) return !1;
    return !0;
}
function nn(n, e, t) {
    const i = {};
    for (const s in n) Object.prototype.hasOwnProperty.call(n, s) && (i[s] = e.call(t, n[s], s, n));
    return i;
}
function Ne(n, e) {
    if (n === e) return !0;
    const t = Object.keys(n),
        i = Object.keys(e);
    for (const s of t) {
        if (!i.includes(s)) return !1;
        const r = n[s],
            o = e[s];
        if (ys(r) && ys(o)) {
            if (!Ne(r, o)) return !1;
        } else if (r !== o) return !1;
    }
    for (const s of i) if (!t.includes(s)) return !1;
    return !0;
}
function ys(n) {
    return n !== null && typeof n == "object";
}
function et(n) {
    const e = [];
    for (const [t, i] of Object.entries(n))
        Array.isArray(i)
            ? i.forEach((s) => {
                  e.push(encodeURIComponent(t) + "=" + encodeURIComponent(s));
              })
            : e.push(encodeURIComponent(t) + "=" + encodeURIComponent(i));
    return e.length ? "&" + e.join("&") : "";
}
function ut(n) {
    const e = {};
    return (
        n
            .replace(/^\?/, "")
            .split("&")
            .forEach((i) => {
                if (i) {
                    const [s, r] = i.split("=");
                    e[decodeURIComponent(s)] = decodeURIComponent(r);
                }
            }),
        e
    );
}
function dt(n) {
    const e = n.indexOf("?");
    if (!e) return "";
    const t = n.indexOf("#", e);
    return n.substring(e, t > 0 ? t : void 0);
}
class _c {
    constructor() {
        ((this.chain_ = []), (this.buf_ = []), (this.W_ = []), (this.pad_ = []), (this.inbuf_ = 0), (this.total_ = 0), (this.blockSize = 512 / 8), (this.pad_[0] = 128));
        for (let e = 1; e < this.blockSize; ++e) this.pad_[e] = 0;
        this.reset();
    }
    reset() {
        ((this.chain_[0] = 1732584193), (this.chain_[1] = 4023233417), (this.chain_[2] = 2562383102), (this.chain_[3] = 271733878), (this.chain_[4] = 3285377520), (this.inbuf_ = 0), (this.total_ = 0));
    }
    compress_(e, t) {
        t || (t = 0);
        const i = this.W_;
        if (typeof e == "string") for (let u = 0; u < 16; u++) ((i[u] = (e.charCodeAt(t) << 24) | (e.charCodeAt(t + 1) << 16) | (e.charCodeAt(t + 2) << 8) | e.charCodeAt(t + 3)), (t += 4));
        else for (let u = 0; u < 16; u++) ((i[u] = (e[t] << 24) | (e[t + 1] << 16) | (e[t + 2] << 8) | e[t + 3]), (t += 4));
        for (let u = 16; u < 80; u++) {
            const d = i[u - 3] ^ i[u - 8] ^ i[u - 14] ^ i[u - 16];
            i[u] = ((d << 1) | (d >>> 31)) & 4294967295;
        }
        let s = this.chain_[0],
            r = this.chain_[1],
            o = this.chain_[2],
            a = this.chain_[3],
            c = this.chain_[4],
            l,
            h;
        for (let u = 0; u < 80; u++) {
            u < 40 ? (u < 20 ? ((l = a ^ (r & (o ^ a))), (h = 1518500249)) : ((l = r ^ o ^ a), (h = 1859775393))) : u < 60 ? ((l = (r & o) | (a & (r | o))), (h = 2400959708)) : ((l = r ^ o ^ a), (h = 3395469782));
            const d = (((s << 5) | (s >>> 27)) + l + c + h + i[u]) & 4294967295;
            ((c = a), (a = o), (o = ((r << 30) | (r >>> 2)) & 4294967295), (r = s), (s = d));
        }
        ((this.chain_[0] = (this.chain_[0] + s) & 4294967295), (this.chain_[1] = (this.chain_[1] + r) & 4294967295), (this.chain_[2] = (this.chain_[2] + o) & 4294967295), (this.chain_[3] = (this.chain_[3] + a) & 4294967295), (this.chain_[4] = (this.chain_[4] + c) & 4294967295));
    }
    update(e, t) {
        if (e == null) return;
        t === void 0 && (t = e.length);
        const i = t - this.blockSize;
        let s = 0;
        const r = this.buf_;
        let o = this.inbuf_;
        for (; s < t; ) {
            if (o === 0) for (; s <= i; ) (this.compress_(e, s), (s += this.blockSize));
            if (typeof e == "string") {
                for (; s < t; )
                    if (((r[o] = e.charCodeAt(s)), ++o, ++s, o === this.blockSize)) {
                        (this.compress_(r), (o = 0));
                        break;
                    }
            } else
                for (; s < t; )
                    if (((r[o] = e[s]), ++o, ++s, o === this.blockSize)) {
                        (this.compress_(r), (o = 0));
                        break;
                    }
        }
        ((this.inbuf_ = o), (this.total_ += t));
    }
    digest() {
        const e = [];
        let t = this.total_ * 8;
        this.inbuf_ < 56 ? this.update(this.pad_, 56 - this.inbuf_) : this.update(this.pad_, this.blockSize - (this.inbuf_ - 56));
        for (let s = this.blockSize - 1; s >= 56; s--) ((this.buf_[s] = t & 255), (t /= 256));
        this.compress_(this.buf_);
        let i = 0;
        for (let s = 0; s < 5; s++) for (let r = 24; r >= 0; r -= 8) ((e[i] = (this.chain_[s] >> r) & 255), ++i);
        return e;
    }
}
function gc(n, e) {
    const t = new mc(n, e);
    return t.subscribe.bind(t);
}
class mc {
    constructor(e, t) {
        ((this.observers = []),
            (this.unsubscribes = []),
            (this.observerCount = 0),
            (this.task = Promise.resolve()),
            (this.finalized = !1),
            (this.onNoObservers = t),
            this.task
                .then(() => {
                    e(this);
                })
                .catch((i) => {
                    this.error(i);
                }));
    }
    next(e) {
        this.forEachObserver((t) => {
            t.next(e);
        });
    }
    error(e) {
        (this.forEachObserver((t) => {
            t.error(e);
        }),
            this.close(e));
    }
    complete() {
        (this.forEachObserver((e) => {
            e.complete();
        }),
            this.close());
    }
    subscribe(e, t, i) {
        let s;
        if (e === void 0 && t === void 0 && i === void 0) throw new Error("Missing Observer.");
        (yc(e, ["next", "error", "complete"]) ? (s = e) : (s = { next: e, error: t, complete: i }), s.next === void 0 && (s.next = Bn), s.error === void 0 && (s.error = Bn), s.complete === void 0 && (s.complete = Bn));
        const r = this.unsubscribeOne.bind(this, this.observers.length);
        return (
            this.finalized &&
                this.task.then(() => {
                    try {
                        this.finalError ? s.error(this.finalError) : s.complete();
                    } catch {}
                }),
            this.observers.push(s),
            r
        );
    }
    unsubscribeOne(e) {
        this.observers === void 0 || this.observers[e] === void 0 || (delete this.observers[e], (this.observerCount -= 1), this.observerCount === 0 && this.onNoObservers !== void 0 && this.onNoObservers(this));
    }
    forEachObserver(e) {
        if (!this.finalized) for (let t = 0; t < this.observers.length; t++) this.sendOne(t, e);
    }
    sendOne(e, t) {
        this.task.then(() => {
            if (this.observers !== void 0 && this.observers[e] !== void 0)
                try {
                    t(this.observers[e]);
                } catch (i) {
                    typeof console < "u" && console.error && console.error(i);
                }
        });
    }
    close(e) {
        this.finalized ||
            ((this.finalized = !0),
            e !== void 0 && (this.finalError = e),
            this.task.then(() => {
                ((this.observers = void 0), (this.onNoObservers = void 0));
            }));
    }
}
function yc(n, e) {
    if (typeof n != "object" || n === null) return !1;
    for (const t of e) if (t in n && typeof n[t] == "function") return !0;
    return !1;
}
function Bn() {}
function Ti(n, e) {
    return `${n} failed: ${e} argument `;
}
const Ec = function (n) {
        const e = [];
        let t = 0;
        for (let i = 0; i < n.length; i++) {
            let s = n.charCodeAt(i);
            if (s >= 55296 && s <= 56319) {
                const r = s - 55296;
                (i++, f(i < n.length, "Surrogate pair missing trail surrogate."));
                const o = n.charCodeAt(i) - 56320;
                s = 65536 + (r << 10) + o;
            }
            s < 128
                ? (e[t++] = s)
                : s < 2048
                  ? ((e[t++] = (s >> 6) | 192), (e[t++] = (s & 63) | 128))
                  : s < 65536
                    ? ((e[t++] = (s >> 12) | 224), (e[t++] = ((s >> 6) & 63) | 128), (e[t++] = (s & 63) | 128))
                    : ((e[t++] = (s >> 18) | 240), (e[t++] = ((s >> 12) & 63) | 128), (e[t++] = ((s >> 6) & 63) | 128), (e[t++] = (s & 63) | 128));
        }
        return e;
    },
    Sn = function (n) {
        let e = 0;
        for (let t = 0; t < n.length; t++) {
            const i = n.charCodeAt(t);
            i < 128 ? e++ : i < 2048 ? (e += 2) : i >= 55296 && i <= 56319 ? ((e += 4), t++) : (e += 3);
        }
        return e;
    };
function H(n) {
    return n && n._delegate ? n._delegate : n;
}
function Dt(n) {
    try {
        return (n.startsWith("http://") || n.startsWith("https://") ? new URL(n).hostname : n).endsWith(".cloudworkstations.dev");
    } catch {
        return !1;
    }
}
async function Hr(n) {
    return (await fetch(n, { credentials: "include" })).ok;
}
class Oe {
    constructor(e, t, i) {
        ((this.name = e), (this.instanceFactory = t), (this.type = i), (this.multipleInstances = !1), (this.serviceProps = {}), (this.instantiationMode = "LAZY"), (this.onInstanceCreated = null));
    }
    setInstantiationMode(e) {
        return ((this.instantiationMode = e), this);
    }
    setMultipleInstances(e) {
        return ((this.multipleInstances = e), this);
    }
    setServiceProps(e) {
        return ((this.serviceProps = e), this);
    }
    setInstanceCreatedCallback(e) {
        return ((this.onInstanceCreated = e), this);
    }
}
const Se = "[DEFAULT]";
class vc {
    constructor(e, t) {
        ((this.name = e), (this.container = t), (this.component = null), (this.instances = new Map()), (this.instancesDeferred = new Map()), (this.instancesOptions = new Map()), (this.onInitCallbacks = new Map()));
    }
    get(e) {
        const t = this.normalizeInstanceIdentifier(e);
        if (!this.instancesDeferred.has(t)) {
            const i = new Tn();
            if ((this.instancesDeferred.set(t, i), this.isInitialized(t) || this.shouldAutoInitialize()))
                try {
                    const s = this.getOrInitializeService({ instanceIdentifier: t });
                    s && i.resolve(s);
                } catch {}
        }
        return this.instancesDeferred.get(t).promise;
    }
    getImmediate(e) {
        const t = this.normalizeInstanceIdentifier(e?.identifier),
            i = e?.optional ?? !1;
        if (this.isInitialized(t) || this.shouldAutoInitialize())
            try {
                return this.getOrInitializeService({ instanceIdentifier: t });
            } catch (s) {
                if (i) return null;
                throw s;
            }
        else {
            if (i) return null;
            throw Error(`Service ${this.name} is not available`);
        }
    }
    getComponent() {
        return this.component;
    }
    setComponent(e) {
        if (e.name !== this.name) throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);
        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
        if (((this.component = e), !!this.shouldAutoInitialize())) {
            if (wc(e))
                try {
                    this.getOrInitializeService({ instanceIdentifier: Se });
                } catch {}
            for (const [t, i] of this.instancesDeferred.entries()) {
                const s = this.normalizeInstanceIdentifier(t);
                try {
                    const r = this.getOrInitializeService({ instanceIdentifier: s });
                    i.resolve(r);
                } catch {}
            }
        }
    }
    clearInstance(e = Se) {
        (this.instancesDeferred.delete(e), this.instancesOptions.delete(e), this.instances.delete(e));
    }
    async delete() {
        const e = Array.from(this.instances.values());
        await Promise.all([...e.filter((t) => "INTERNAL" in t).map((t) => t.INTERNAL.delete()), ...e.filter((t) => "_delete" in t).map((t) => t._delete())]);
    }
    isComponentSet() {
        return this.component != null;
    }
    isInitialized(e = Se) {
        return this.instances.has(e);
    }
    getOptions(e = Se) {
        return this.instancesOptions.get(e) || {};
    }
    initialize(e = {}) {
        const { options: t = {} } = e,
            i = this.normalizeInstanceIdentifier(e.instanceIdentifier);
        if (this.isInitialized(i)) throw Error(`${this.name}(${i}) has already been initialized`);
        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
        const s = this.getOrInitializeService({ instanceIdentifier: i, options: t });
        for (const [r, o] of this.instancesDeferred.entries()) {
            const a = this.normalizeInstanceIdentifier(r);
            i === a && o.resolve(s);
        }
        return s;
    }
    onInit(e, t) {
        const i = this.normalizeInstanceIdentifier(t),
            s = this.onInitCallbacks.get(i) ?? new Set();
        (s.add(e), this.onInitCallbacks.set(i, s));
        const r = this.instances.get(i);
        return (
            r && e(r, i),
            () => {
                s.delete(e);
            }
        );
    }
    invokeOnInitCallbacks(e, t) {
        const i = this.onInitCallbacks.get(t);
        if (i)
            for (const s of i)
                try {
                    s(e, t);
                } catch {}
    }
    getOrInitializeService({ instanceIdentifier: e, options: t = {} }) {
        let i = this.instances.get(e);
        if (!i && this.component && ((i = this.component.instanceFactory(this.container, { instanceIdentifier: Ic(e), options: t })), this.instances.set(e, i), this.instancesOptions.set(e, t), this.invokeOnInitCallbacks(i, e), this.component.onInstanceCreated))
            try {
                this.component.onInstanceCreated(this.container, e, i);
            } catch {}
        return i || null;
    }
    normalizeInstanceIdentifier(e = Se) {
        return this.component ? (this.component.multipleInstances ? e : Se) : e;
    }
    shouldAutoInitialize() {
        return !!this.component && this.component.instantiationMode !== "EXPLICIT";
    }
}
function Ic(n) {
    return n === Se ? void 0 : n;
}
function wc(n) {
    return n.instantiationMode === "EAGER";
}
class Cc {
    constructor(e) {
        ((this.name = e), (this.providers = new Map()));
    }
    addComponent(e) {
        const t = this.getProvider(e.name);
        if (t.isComponentSet()) throw new Error(`Component ${e.name} has already been registered with ${this.name}`);
        t.setComponent(e);
    }
    addOrOverwriteComponent(e) {
        (this.getProvider(e.name).isComponentSet() && this.providers.delete(e.name), this.addComponent(e));
    }
    getProvider(e) {
        if (this.providers.has(e)) return this.providers.get(e);
        const t = new vc(e, this);
        return (this.providers.set(e, t), t);
    }
    getProviders() {
        return Array.from(this.providers.values());
    }
}
var Es;
(function (n) {
    ((n.LAZY = "LAZY"), (n.EAGER = "EAGER"), (n.EXPLICIT = "EXPLICIT"));
})(Es || (Es = {}));
var vs;
(function (n) {
    ((n.PUBLIC = "PUBLIC"), (n.PRIVATE = "PRIVATE"), (n.VERSION = "VERSION"));
})(vs || (vs = {}));
var C;
(function (n) {
    ((n[(n.DEBUG = 0)] = "DEBUG"), (n[(n.VERBOSE = 1)] = "VERBOSE"), (n[(n.INFO = 2)] = "INFO"), (n[(n.WARN = 3)] = "WARN"), (n[(n.ERROR = 4)] = "ERROR"), (n[(n.SILENT = 5)] = "SILENT"));
})(C || (C = {}));
const Tc = { debug: C.DEBUG, verbose: C.VERBOSE, info: C.INFO, warn: C.WARN, error: C.ERROR, silent: C.SILENT },
    Sc = C.INFO,
    bc = { [C.DEBUG]: "log", [C.VERBOSE]: "log", [C.INFO]: "info", [C.WARN]: "warn", [C.ERROR]: "error" },
    Rc = (n, e, ...t) => {
        if (e < n.logLevel) return;
        const i = new Date().toISOString(),
            s = bc[e];
        if (s) console[s](`[${i}]  ${n.name}:`, ...t);
        else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`);
    };
class Si {
    constructor(e) {
        ((this.name = e), (this._logLevel = Sc), (this._logHandler = Rc), (this._userLogHandler = null));
    }
    get logLevel() {
        return this._logLevel;
    }
    set logLevel(e) {
        if (!(e in C)) throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);
        this._logLevel = e;
    }
    setLogLevel(e) {
        this._logLevel = typeof e == "string" ? Tc[e] : e;
    }
    get logHandler() {
        return this._logHandler;
    }
    set logHandler(e) {
        if (typeof e != "function") throw new TypeError("Value assigned to `logHandler` must be a function");
        this._logHandler = e;
    }
    get userLogHandler() {
        return this._userLogHandler;
    }
    set userLogHandler(e) {
        this._userLogHandler = e;
    }
    debug(...e) {
        (this._userLogHandler && this._userLogHandler(this, C.DEBUG, ...e), this._logHandler(this, C.DEBUG, ...e));
    }
    log(...e) {
        (this._userLogHandler && this._userLogHandler(this, C.VERBOSE, ...e), this._logHandler(this, C.VERBOSE, ...e));
    }
    info(...e) {
        (this._userLogHandler && this._userLogHandler(this, C.INFO, ...e), this._logHandler(this, C.INFO, ...e));
    }
    warn(...e) {
        (this._userLogHandler && this._userLogHandler(this, C.WARN, ...e), this._logHandler(this, C.WARN, ...e));
    }
    error(...e) {
        (this._userLogHandler && this._userLogHandler(this, C.ERROR, ...e), this._logHandler(this, C.ERROR, ...e));
    }
}
const Pc = (n, e) => e.some((t) => n instanceof t);
let Is, ws;
function Ac() {
    return Is || (Is = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction]);
}
function kc() {
    return ws || (ws = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey]);
}
const Vr = new WeakMap(),
    ni = new WeakMap(),
    $r = new WeakMap(),
    Hn = new WeakMap(),
    bi = new WeakMap();
function Nc(n) {
    const e = new Promise((t, i) => {
        const s = () => {
                (n.removeEventListener("success", r), n.removeEventListener("error", o));
            },
            r = () => {
                (t(pe(n.result)), s());
            },
            o = () => {
                (i(n.error), s());
            };
        (n.addEventListener("success", r), n.addEventListener("error", o));
    });
    return (
        e
            .then((t) => {
                t instanceof IDBCursor && Vr.set(t, n);
            })
            .catch(() => {}),
        bi.set(e, n),
        e
    );
}
function Oc(n) {
    if (ni.has(n)) return;
    const e = new Promise((t, i) => {
        const s = () => {
                (n.removeEventListener("complete", r), n.removeEventListener("error", o), n.removeEventListener("abort", o));
            },
            r = () => {
                (t(), s());
            },
            o = () => {
                (i(n.error || new DOMException("AbortError", "AbortError")), s());
            };
        (n.addEventListener("complete", r), n.addEventListener("error", o), n.addEventListener("abort", o));
    });
    ni.set(n, e);
}
let ii = {
    get(n, e, t) {
        if (n instanceof IDBTransaction) {
            if (e === "done") return ni.get(n);
            if (e === "objectStoreNames") return n.objectStoreNames || $r.get(n);
            if (e === "store") return t.objectStoreNames[1] ? void 0 : t.objectStore(t.objectStoreNames[0]);
        }
        return pe(n[e]);
    },
    set(n, e, t) {
        return ((n[e] = t), !0);
    },
    has(n, e) {
        return n instanceof IDBTransaction && (e === "done" || e === "store") ? !0 : e in n;
    },
};
function Dc(n) {
    ii = n(ii);
}
function Lc(n) {
    return n === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype)
        ? function (e, ...t) {
              const i = n.call(Vn(this), e, ...t);
              return ($r.set(i, e.sort ? e.sort() : [e]), pe(i));
          }
        : kc().includes(n)
          ? function (...e) {
                return (n.apply(Vn(this), e), pe(Vr.get(this)));
            }
          : function (...e) {
                return pe(n.apply(Vn(this), e));
            };
}
function Mc(n) {
    return typeof n == "function" ? Lc(n) : (n instanceof IDBTransaction && Oc(n), Pc(n, Ac()) ? new Proxy(n, ii) : n);
}
function pe(n) {
    if (n instanceof IDBRequest) return Nc(n);
    if (Hn.has(n)) return Hn.get(n);
    const e = Mc(n);
    return (e !== n && (Hn.set(n, e), bi.set(e, n)), e);
}
const Vn = (n) => bi.get(n);
function xc(n, e, { blocked: t, upgrade: i, blocking: s, terminated: r } = {}) {
    const o = indexedDB.open(n, e),
        a = pe(o);
    return (
        i &&
            o.addEventListener("upgradeneeded", (c) => {
                i(pe(o.result), c.oldVersion, c.newVersion, pe(o.transaction), c);
            }),
        t && o.addEventListener("blocked", (c) => t(c.oldVersion, c.newVersion, c)),
        a
            .then((c) => {
                (r && c.addEventListener("close", () => r()), s && c.addEventListener("versionchange", (l) => s(l.oldVersion, l.newVersion, l)));
            })
            .catch(() => {}),
        a
    );
}
const Fc = ["get", "getKey", "getAll", "getAllKeys", "count"],
    Uc = ["put", "add", "delete", "clear"],
    $n = new Map();
function Cs(n, e) {
    if (!(n instanceof IDBDatabase && !(e in n) && typeof e == "string")) return;
    if ($n.get(e)) return $n.get(e);
    const t = e.replace(/FromIndex$/, ""),
        i = e !== t,
        s = Uc.includes(t);
    if (!(t in (i ? IDBIndex : IDBObjectStore).prototype) || !(s || Fc.includes(t))) return;
    const r = async function (o, ...a) {
        const c = this.transaction(o, s ? "readwrite" : "readonly");
        let l = c.store;
        return (i && (l = l.index(a.shift())), (await Promise.all([l[t](...a), s && c.done]))[0]);
    };
    return ($n.set(e, r), r);
}
Dc((n) => ({ ...n, get: (e, t, i) => Cs(e, t) || n.get(e, t, i), has: (e, t) => !!Cs(e, t) || n.has(e, t) }));
class Wc {
    constructor(e) {
        this.container = e;
    }
    getPlatformInfoString() {
        return this.container
            .getProviders()
            .map((t) => {
                if (Bc(t)) {
                    const i = t.getImmediate();
                    return `${i.library}/${i.version}`;
                } else return null;
            })
            .filter((t) => t)
            .join(" ");
    }
}
function Bc(n) {
    return n.getComponent()?.type === "VERSION";
}
const si = "@firebase/app",
    Ts = "0.16.8";
const Q = new Si("@firebase/app"),
    Hc = "@firebase/app-compat",
    Vc = "@firebase/analytics-compat",
    $c = "@firebase/analytics",
    Gc = "@firebase/app-check-compat",
    qc = "@firebase/app-check",
    jc = "@firebase/auth",
    zc = "@firebase/auth-compat",
    Kc = "@firebase/crashlytics",
    Yc = "@firebase/database",
    Qc = "@firebase/data-connect",
    Jc = "@firebase/database-compat",
    Xc = "@firebase/functions",
    Zc = "@firebase/functions-compat",
    el = "@firebase/installations",
    tl = "@firebase/installations-compat",
    nl = "@firebase/messaging",
    il = "@firebase/messaging-compat",
    sl = "@firebase/performance",
    rl = "@firebase/performance-compat",
    ol = "@firebase/remote-config",
    al = "@firebase/remote-config-compat",
    cl = "@firebase/storage",
    ll = "@firebase/storage-compat",
    hl = "@firebase/firestore",
    ul = "@firebase/ai",
    dl = "@firebase/firestore-compat",
    fl = "firebase",
    pl = "13.5.0";
const ri = "[DEFAULT]",
    _l = {
        [si]: "fire-core",
        [Hc]: "fire-core-compat",
        [$c]: "fire-analytics",
        [Vc]: "fire-analytics-compat",
        [qc]: "fire-app-check",
        [Gc]: "fire-app-check-compat",
        [jc]: "fire-auth",
        [zc]: "fire-auth-compat",
        [Kc]: "fire-cls",
        [Yc]: "fire-rtdb",
        [Qc]: "fire-data-connect",
        [Jc]: "fire-rtdb-compat",
        [Xc]: "fire-fn",
        [Zc]: "fire-fn-compat",
        [el]: "fire-iid",
        [tl]: "fire-iid-compat",
        [nl]: "fire-fcm",
        [il]: "fire-fcm-compat",
        [sl]: "fire-perf",
        [rl]: "fire-perf-compat",
        [ol]: "fire-rc",
        [al]: "fire-rc-compat",
        [cl]: "fire-gcs",
        [ll]: "fire-gcs-compat",
        [hl]: "fire-fst",
        [dl]: "fire-fst-compat",
        [ul]: "fire-vertex",
        "fire-js": "fire-js",
        [fl]: "fire-js-all",
    };
const sn = new Map(),
    gl = new Map(),
    oi = new Map();
function Ss(n, e) {
    try {
        n.container.addComponent(e);
    } catch (t) {
        Q.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`, t);
    }
}
function Ke(n) {
    const e = n.name;
    if (oi.has(e)) return (Q.debug(`There were multiple attempts to register component ${e}.`), !1);
    oi.set(e, n);
    for (const t of sn.values()) Ss(t, n);
    for (const t of gl.values()) Ss(t, n);
    return !0;
}
function Ri(n, e) {
    const t = n.container.getProvider("heartbeat").getImmediate({ optional: !0 });
    return (t && t.triggerHeartbeat(), n.container.getProvider(e));
}
function $(n) {
    return n == null ? !1 : n.settings !== void 0;
}
const ml = {
        "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
        "bad-app-name": "Illegal App name: '{$appName}'",
        "duplicate-app": "Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.",
        "app-deleted": "Firebase App named '{$appName}' already deleted",
        "server-app-deleted": "Firebase Server App has been deleted",
        "no-options": "Need to provide options, when not being deployed to hosting via source.",
        "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
        "invalid-log-argument": "First argument to `onLog` must be null or a function.",
        "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
        "finalization-registry-not-supported": "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
        "invalid-server-app-environment": "FirebaseServerApp is not for use in browser environments.",
    },
    Z = new Ot("app", "Firebase", ml);
class yl {
    constructor(e, t, i) {
        ((this._isDeleted = !1), (this._options = { ...e }), (this._config = { ...t }), (this._name = t.name), (this._automaticDataCollectionEnabled = t.automaticDataCollectionEnabled), (this._container = i), this.container.addComponent(new Oe("app", () => this, "PUBLIC")));
    }
    get automaticDataCollectionEnabled() {
        return (this.checkDestroyed(), this._automaticDataCollectionEnabled);
    }
    set automaticDataCollectionEnabled(e) {
        (this.checkDestroyed(), (this._automaticDataCollectionEnabled = e));
    }
    get name() {
        return (this.checkDestroyed(), this._name);
    }
    get options() {
        return (this.checkDestroyed(), this._options);
    }
    get config() {
        return (this.checkDestroyed(), this._config);
    }
    get container() {
        return this._container;
    }
    get isDeleted() {
        return this._isDeleted;
    }
    set isDeleted(e) {
        this._isDeleted = e;
    }
    checkDestroyed() {
        if (this.isDeleted) throw Z.create("app-deleted", { appName: this._name });
    }
}
const tt = pl;
function El(n, e = {}) {
    let t = n;
    typeof e != "object" && (e = { name: e });
    const i = { name: ri, automaticDataCollectionEnabled: !0, ...e },
        s = i.name;
    if (typeof s != "string" || !s) throw Z.create("bad-app-name", { appName: String(s) });
    if ((t || (t = Fr()), !t)) throw Z.create("no-options");
    const r = sn.get(s);
    if (r)
        if (Ne(t, r.options)) {
            if (Ne(i, r.config)) return r;
            throw Z.create("duplicate-app", { appName: s, mismatchedParam: "config", oldValue: JSON.stringify(r.config), newValue: JSON.stringify(i) });
        } else throw Z.create("duplicate-app", { appName: s, mismatchedParam: "options", oldValue: JSON.stringify(r.options), newValue: JSON.stringify(t) });
    const o = new Cc(s);
    for (const c of oi.values()) o.addComponent(c);
    const a = new yl(t, i, o);
    return (sn.set(s, a), a);
}
function Gr(n = ri) {
    const e = sn.get(n);
    if (!e && n === ri && Fr()) return El();
    if (!e) throw Z.create("no-app", { appName: n });
    return e;
}
function _e(n, e, t) {
    let i = _l[n] ?? n;
    t && (i += `-${t}`);
    const s = i.match(/\s|\//),
        r = e.match(/\s|\//);
    if (s || r) {
        const o = [`Unable to register library "${i}" with version "${e}":`];
        (s && o.push(`library name "${i}" contains illegal characters (whitespace or "/")`), s && r && o.push("and"), r && o.push(`version name "${e}" contains illegal characters (whitespace or "/")`), Q.warn(o.join(" ")));
        return;
    }
    Ke(new Oe(`${i}-version`, () => ({ library: i, version: e }), "VERSION"));
}
const vl = "firebase-heartbeat-database",
    Il = 1,
    It = "firebase-heartbeat-store";
let Gn = null;
function qr() {
    return (
        Gn ||
            (Gn = xc(vl, Il, {
                upgrade: (n, e) => {
                    switch (e) {
                        case 0:
                            try {
                                n.createObjectStore(It);
                            } catch (t) {
                                console.warn(t);
                            }
                    }
                },
            }).catch((n) => {
                throw Z.create("idb-open", { originalErrorMessage: n.message });
            })),
        Gn
    );
}
async function wl(n) {
    try {
        const t = (await qr()).transaction(It),
            i = await t.objectStore(It).get(jr(n));
        return (await t.done, i);
    } catch (e) {
        if (e instanceof re) Q.warn(e.message);
        else {
            const t = Z.create("idb-get", { originalErrorMessage: e?.message });
            Q.warn(t.message);
        }
    }
}
async function bs(n, e) {
    try {
        const i = (await qr()).transaction(It, "readwrite");
        (await i.objectStore(It).put(e, jr(n)), await i.done);
    } catch (t) {
        if (t instanceof re) Q.warn(t.message);
        else {
            const i = Z.create("idb-set", { originalErrorMessage: t?.message });
            Q.warn(i.message);
        }
    }
}
function jr(n) {
    return `${n.name}!${n.options.appId}`;
}
const Cl = 1024,
    Tl = 30;
class Sl {
    constructor(e) {
        ((this.container = e), (this._heartbeatsCache = null));
        const t = this.container.getProvider("app").getImmediate();
        ((this._storage = new Rl(t)), (this._heartbeatsCachePromise = this._storage.read().then((i) => ((this._heartbeatsCache = i), i))));
    }
    async triggerHeartbeat() {
        try {
            const t = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
                i = Rs();
            if ((this._heartbeatsCache?.heartbeats == null && ((this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache?.heartbeats == null)) || this._heartbeatsCache.lastSentHeartbeatDate === i || this._heartbeatsCache.heartbeats.some((s) => s.date === i)) return;
            if ((this._heartbeatsCache.heartbeats.push({ date: i, agent: t }), this._heartbeatsCache.heartbeats.length > Tl)) {
                const s = Pl(this._heartbeatsCache.heartbeats);
                this._heartbeatsCache.heartbeats.splice(s, 1);
            }
            return this._storage.overwrite(this._heartbeatsCache);
        } catch (e) {
            Q.warn(e);
        }
    }
    async getHeartbeatsHeader() {
        try {
            if ((this._heartbeatsCache === null && (await this._heartbeatsCachePromise), this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0)) return "";
            const e = Rs(),
                { heartbeatsToSend: t, unsentEntries: i } = bl(this._heartbeatsCache.heartbeats),
                s = en(JSON.stringify({ version: 2, heartbeats: t }));
            return ((this._heartbeatsCache.lastSentHeartbeatDate = e), i.length > 0 ? ((this._heartbeatsCache.heartbeats = i), await this._storage.overwrite(this._heartbeatsCache)) : ((this._heartbeatsCache.heartbeats = []), this._storage.overwrite(this._heartbeatsCache)), s);
        } catch (e) {
            return (Q.warn(e), "");
        }
    }
}
function Rs() {
    return new Date().toISOString().substring(0, 10);
}
function bl(n, e = Cl) {
    const t = [];
    let i = n.slice();
    for (const s of n) {
        const r = t.find((o) => o.agent === s.agent);
        if (r) {
            if ((r.dates.push(s.date), Ps(t) > e)) {
                r.dates.pop();
                break;
            }
        } else if ((t.push({ agent: s.agent, dates: [s.date] }), Ps(t) > e)) {
            t.pop();
            break;
        }
        i = i.slice(1);
    }
    return { heartbeatsToSend: t, unsentEntries: i };
}
class Rl {
    constructor(e) {
        ((this.app = e), (this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()));
    }
    async runIndexedDBEnvironmentCheck() {
        return lc()
            ? hc()
                  .then(() => !0)
                  .catch(() => !1)
            : !1;
    }
    async read() {
        if (await this._canUseIndexedDBPromise) {
            const t = await wl(this.app);
            return t?.heartbeats ? t : { heartbeats: [] };
        } else return { heartbeats: [] };
    }
    async overwrite(e) {
        if (await this._canUseIndexedDBPromise) {
            const i = await this.read();
            return bs(this.app, { lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? i.lastSentHeartbeatDate, heartbeats: e.heartbeats });
        } else return;
    }
    async add(e) {
        if (await this._canUseIndexedDBPromise) {
            const i = await this.read();
            return bs(this.app, { lastSentHeartbeatDate: e.lastSentHeartbeatDate ?? i.lastSentHeartbeatDate, heartbeats: [...i.heartbeats, ...e.heartbeats] });
        } else return;
    }
}
function Ps(n) {
    return en(JSON.stringify({ version: 2, heartbeats: n })).length;
}
function Pl(n) {
    if (n.length === 0) return -1;
    let e = 0,
        t = n[0].date;
    for (let i = 1; i < n.length; i++) n[i].date < t && ((t = n[i].date), (e = i));
    return e;
}
function Al(n) {
    (Ke(new Oe("platform-logger", (e) => new Wc(e), "PRIVATE")), Ke(new Oe("heartbeat", (e) => new Sl(e), "PRIVATE")), _e(si, Ts, n), _e(si, Ts, "esm2020"), _e("fire-js", ""));
}
const ai = "firebase-js-sdk-policy",
    kl = ["https://www.googletagmanager.com/gtag/js", "https://apis.google.com/js/api.js", "https://www.google.com/recaptcha/api.js", "https://www.google.com/recaptcha/enterprise.js"];
let qt,
    zr = !1;
function Kr(n) {
    if (!kl.some((t) => n.startsWith(t) && (n.length === t.length || n.charAt(t.length) === "?"))) throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${n}`);
    return n;
}
function Nl() {
    if (qt === void 0) {
        qt = null;
        const n = typeof window < "u" ? window.trustedTypes : void 0;
        if (n?.createPolicy)
            try {
                qt = n.createPolicy(ai, { createScriptURL: Kr });
            } catch {
                zr = !0;
            }
    }
    return qt;
}
function Ol(n, e) {
    Kr(e);
    const t = Nl();
    if (t) {
        n.src = t.createScriptURL(e);
        return;
    }
    try {
        n.src = e;
    } catch (i) {
        throw (zr && Q.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ai}" Trusted Types policy. To fix this, add "${ai}" to the trusted-types directive of the page's Content-Security-Policy.`), i);
    }
}
Al("");
var Dl = "firebase",
    Ll = "13.5.1";
_e(Dl, Ll, "app");
function Yr() {
    return { "dependent-sdk-initialized-before-auth": "Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK." };
}
const Ml = Yr,
    Qr = new Ot("auth", "Firebase", Yr());
const rn = new Si("@firebase/auth");
function ft(n, ...e) {
    rn.logLevel <= C.WARN && rn.warn(`Auth (${tt}): ${n}`, ...e);
}
function Yt(n, ...e) {
    rn.logLevel <= C.ERROR && rn.error(`Auth (${tt}): ${n}`, ...e);
}
function J(n, ...e) {
    throw Pi(n, ...e);
}
function z(n, ...e) {
    return Pi(n, ...e);
}
function on(n, e, t) {
    const i = { ...Ml(), [e]: t };
    return new Ot("auth", "Firebase", i).create(e, { appName: n.name });
}
function ge(n) {
    return on(n, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function Pi(n, ...e) {
    if (typeof n != "string") {
        const t = e[0],
            i = [...e.slice(1)];
        return (i[0] && (i[0].appName = n.name), n._errorFactory.create(t, ...i));
    }
    return Qr.create(n, ...e);
}
function g(n, e, ...t) {
    if (!n) throw Pi(e, ...t);
}
function ee(n) {
    const e = "INTERNAL ASSERTION FAILED: " + n;
    throw (Yt(e), new Error(e));
}
function De(n, e) {
    n || ee(e);
}
function ci() {
    return (typeof self < "u" && self.location?.href) || "";
}
function xl() {
    return As() === "http:" || As() === "https:";
}
function As() {
    return (typeof self < "u" && self.location?.protocol) || null;
}
function Fl() {
    return typeof navigator < "u" && navigator && "onLine" in navigator && typeof navigator.onLine == "boolean" && (xl() || oc() || "connection" in navigator) ? navigator.onLine : !0;
}
function Ul() {
    if (typeof navigator > "u") return null;
    const n = navigator;
    return (n.languages && n.languages[0]) || n.language || null;
}
class Lt {
    constructor(e, t) {
        ((this.shortDelay = e), (this.longDelay = t), De(t > e, "Short delay should be less than long delay!"), (this.isMobile = Ci() || Wr()));
    }
    get() {
        return Fl() ? (this.isMobile ? this.longDelay : this.shortDelay) : Math.min(5e3, this.shortDelay);
    }
}
function Ai(n, e) {
    De(n.emulator, "Emulator should always be set here");
    const { url: t } = n.emulator;
    return e ? `${t}${e.startsWith("/") ? e.slice(1) : e}` : t;
}
class Jr {
    static initialize(e, t, i) {
        ((this.fetchImpl = e), t && (this.headersImpl = t), i && (this.responseImpl = i));
    }
    static fetch() {
        if (this.fetchImpl) return this.fetchImpl;
        if (typeof self < "u" && "fetch" in self) return self.fetch;
        if (typeof globalThis < "u" && globalThis.fetch) return globalThis.fetch;
        if (typeof fetch < "u") return fetch;
        ee("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
    static headers() {
        if (this.headersImpl) return this.headersImpl;
        if (typeof self < "u" && "Headers" in self) return self.Headers;
        if (typeof globalThis < "u" && globalThis.Headers) return globalThis.Headers;
        if (typeof Headers < "u") return Headers;
        ee("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
    static response() {
        if (this.responseImpl) return this.responseImpl;
        if (typeof self < "u" && "Response" in self) return self.Response;
        if (typeof globalThis < "u" && globalThis.Response) return globalThis.Response;
        if (typeof Response < "u") return Response;
        ee("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
    }
}
const Wl = {
    CREDENTIAL_MISMATCH: "custom-token-mismatch",
    MISSING_CUSTOM_TOKEN: "internal-error",
    INVALID_IDENTIFIER: "invalid-email",
    MISSING_CONTINUE_URI: "internal-error",
    INVALID_PASSWORD: "wrong-password",
    MISSING_PASSWORD: "missing-password",
    INVALID_LOGIN_CREDENTIALS: "invalid-credential",
    EMAIL_EXISTS: "email-already-in-use",
    PASSWORD_LOGIN_DISABLED: "operation-not-allowed",
    INVALID_IDP_RESPONSE: "invalid-credential",
    INVALID_PENDING_TOKEN: "invalid-credential",
    FEDERATED_USER_ID_ALREADY_LINKED: "credential-already-in-use",
    MISSING_REQ_TYPE: "internal-error",
    EMAIL_NOT_FOUND: "user-not-found",
    RESET_PASSWORD_EXCEED_LIMIT: "too-many-requests",
    EXPIRED_OOB_CODE: "expired-action-code",
    INVALID_OOB_CODE: "invalid-action-code",
    MISSING_OOB_CODE: "internal-error",
    CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "requires-recent-login",
    INVALID_ID_TOKEN: "invalid-user-token",
    TOKEN_EXPIRED: "user-token-expired",
    USER_NOT_FOUND: "user-token-expired",
    TOO_MANY_ATTEMPTS_TRY_LATER: "too-many-requests",
    PASSWORD_DOES_NOT_MEET_REQUIREMENTS: "password-does-not-meet-requirements",
    INVALID_CODE: "invalid-verification-code",
    INVALID_SESSION_INFO: "invalid-verification-id",
    INVALID_TEMPORARY_PROOF: "invalid-credential",
    MISSING_SESSION_INFO: "missing-verification-id",
    SESSION_EXPIRED: "code-expired",
    MISSING_ANDROID_PACKAGE_NAME: "missing-android-pkg-name",
    UNAUTHORIZED_DOMAIN: "unauthorized-continue-uri",
    INVALID_OAUTH_CLIENT_ID: "invalid-oauth-client-id",
    ADMIN_ONLY_OPERATION: "admin-restricted-operation",
    INVALID_MFA_PENDING_CREDENTIAL: "invalid-multi-factor-session",
    MFA_ENROLLMENT_NOT_FOUND: "multi-factor-info-not-found",
    MISSING_MFA_ENROLLMENT_ID: "missing-multi-factor-info",
    MISSING_MFA_PENDING_CREDENTIAL: "missing-multi-factor-session",
    SECOND_FACTOR_EXISTS: "second-factor-already-in-use",
    SECOND_FACTOR_LIMIT_EXCEEDED: "maximum-second-factor-count-exceeded",
    BLOCKING_FUNCTION_ERROR_RESPONSE: "internal-error",
    RECAPTCHA_NOT_ENABLED: "recaptcha-not-enabled",
    MISSING_RECAPTCHA_TOKEN: "missing-recaptcha-token",
    INVALID_RECAPTCHA_TOKEN: "invalid-recaptcha-token",
    INVALID_RECAPTCHA_ACTION: "invalid-recaptcha-action",
    MISSING_CLIENT_TYPE: "missing-client-type",
    MISSING_RECAPTCHA_VERSION: "missing-recaptcha-version",
    INVALID_RECAPTCHA_VERSION: "invalid-recaptcha-version",
    INVALID_REQ_TYPE: "invalid-req-type",
};
const Bl = ["/v1/accounts:signInWithCustomToken", "/v1/accounts:signInWithEmailLink", "/v1/accounts:signInWithIdp", "/v1/accounts:signInWithPassword", "/v1/accounts:signInWithPhoneNumber", "/v1/token"],
    Hl = new Lt(3e4, 6e4),
    Xr = new WeakMap();
function Vl(n) {
    return n instanceof re ? Xr.get(n) : void 0;
}
function Ue(n, e) {
    return n.tenantId && !e.tenantId ? { ...e, tenantId: n.tenantId } : e;
}
async function Ce(n, e, t, i, s = {}) {
    return Zr(n, s, async () => {
        let r = {},
            o = {};
        i && (e === "GET" ? (o = i) : (r = { body: JSON.stringify(i) }));
        const a = et({ ...o, key: n.config.apiKey }).slice(1),
            c = await n._getAdditionalHeaders();
        ((c["Content-Type"] = "application/json"), n.languageCode && (c["X-Firebase-Locale"] = n.languageCode));
        const l = { method: e, headers: c, ...r };
        return (rc() || (l.referrerPolicy = "strict-origin-when-cross-origin"), n.emulatorConfig && Dt(n.emulatorConfig.host) && (l.credentials = "include"), Jr.fetch()(await eo(n, n.config.apiHost, t, a), l));
    });
}
async function Zr(n, e, t) {
    n._canInitEmulator = !1;
    const i = { ...Wl, ...e };
    try {
        const s = new Gl(n),
            r = await Promise.race([t(), s.promise]);
        s.clearNetworkTimeout();
        const o = await r.json();
        if ("needConfirmation" in o) throw jt(n, "account-exists-with-different-credential", o);
        if (r.ok && !("errorMessage" in o)) return o;
        {
            const a = r.ok ? o.errorMessage : o.error.message,
                [c, l] = a.split(" : ");
            let h;
            if (c === "FEDERATED_USER_ID_ALREADY_LINKED") h = jt(n, "credential-already-in-use", o);
            else if (c === "EMAIL_EXISTS") h = jt(n, "email-already-in-use", o);
            else if (c === "USER_DISABLED") h = jt(n, "user-disabled", o);
            else {
                const u = i[c] || c.toLowerCase().replace(/[_\s]+/g, "-");
                h = l ? on(n, u, l) : z(n, u);
            }
            throw (r.ok || Xr.set(h, r.status), h);
        }
    } catch (s) {
        if (s instanceof re) throw s;
        J(n, "network-request-failed", { message: String(s) });
    }
}
async function bn(n, e, t, i, s = {}) {
    const r = await Ce(n, e, t, i, s);
    return ("mfaPendingCredential" in r && J(n, "multi-factor-auth-required", { _serverResponse: r }), r);
}
async function eo(n, e, t, i) {
    const s = `${e}${t}?${i}`,
        r = n,
        o = r.config.emulator ? Ai(n.config, s) : `${n.config.apiScheme}://${s}`;
    return Bl.includes(t) && (await r._persistenceManagerAvailable, r._getPersistenceType() === "COOKIE") ? r._getPersistence()._getFinalTarget(o).toString() : o;
}
function $l(n) {
    switch (n) {
        case "ENFORCE":
            return "ENFORCE";
        case "AUDIT":
            return "AUDIT";
        case "OFF":
            return "OFF";
        default:
            return "ENFORCEMENT_STATE_UNSPECIFIED";
    }
}
class Gl {
    clearNetworkTimeout() {
        clearTimeout(this.timer);
    }
    constructor(e) {
        ((this.auth = e),
            (this.timer = null),
            (this.promise = new Promise((t, i) => {
                this.timer = setTimeout(() => i(z(this.auth, "network-request-failed")), Hl.get());
            })));
    }
}
function jt(n, e, t) {
    const i = { appName: n.name };
    (t.email && (i.email = t.email), t.phoneNumber && (i.phoneNumber = t.phoneNumber));
    const s = z(n, e, i);
    return ((s.customData._tokenResponse = t), s);
}
function ks(n) {
    return n !== void 0 && n.enterprise !== void 0;
}
class ql {
    constructor(e) {
        if (((this.siteKey = ""), (this.recaptchaEnforcementState = []), e.recaptchaKey === void 0)) throw new Error("recaptchaKey undefined");
        ((this.siteKey = e.recaptchaKey.split("/")[3]), (this.recaptchaEnforcementState = e.recaptchaEnforcementState));
    }
    getProviderEnforcementState(e) {
        if (!this.recaptchaEnforcementState || this.recaptchaEnforcementState.length === 0) return null;
        for (const t of this.recaptchaEnforcementState) if (t.provider && t.provider === e) return $l(t.enforcementState);
        return null;
    }
    isProviderEnabled(e) {
        return this.getProviderEnforcementState(e) === "ENFORCE" || this.getProviderEnforcementState(e) === "AUDIT";
    }
    isAnyProviderEnabled() {
        return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") || this.isProviderEnabled("PHONE_PROVIDER");
    }
}
async function jl(n, e) {
    return Ce(n, "GET", "/v2/recaptchaConfig", Ue(n, e));
}
async function zl(n, e) {
    return Ce(n, "POST", "/v1/accounts:delete", e);
}
async function an(n, e) {
    return Ce(n, "POST", "/v1/accounts:lookup", e);
}
function pt(n) {
    if (n)
        try {
            const e = new Date(Number(n));
            if (!isNaN(e.getTime())) return e.toUTCString();
        } catch {}
}
async function Kl(n, e = !1) {
    const t = H(n),
        i = await t.getIdToken(e),
        s = ki(i);
    g(s && s.exp && s.auth_time && s.iat, t.auth, "internal-error");
    const r = typeof s.firebase == "object" ? s.firebase : void 0,
        o = r?.sign_in_provider;
    return { claims: s, token: i, authTime: pt(qn(s.auth_time)), issuedAtTime: pt(qn(s.iat)), expirationTime: pt(qn(s.exp)), signInProvider: o || null, signInSecondFactor: r?.sign_in_second_factor || null };
}
function qn(n) {
    return Number(n) * 1e3;
}
function ki(n) {
    const [e, t, i] = n.split(".");
    if (e === void 0 || t === void 0 || i === void 0) return (Yt("JWT malformed, contained fewer than 3 sections"), null);
    try {
        const s = tn(t);
        return s ? JSON.parse(s) : (Yt("Failed to decode base64 JWT payload"), null);
    } catch (s) {
        return (Yt("Caught error parsing JWT payload as JSON", s?.toString()), null);
    }
}
function Ns(n) {
    const e = ki(n);
    return (g(e, "internal-error"), g(typeof e.exp < "u", "internal-error"), g(typeof e.iat < "u", "internal-error"), Number(e.exp) - Number(e.iat));
}
async function wt(n, e, t = !1) {
    if (t) return e;
    try {
        return await e;
    } catch (i) {
        throw (Ni(i) && n.auth.currentUser === n && (await n.auth.signOut()), i);
    }
}
function Ni(n) {
    return n instanceof re ? n.code === "auth/user-disabled" || n.code === "auth/user-token-expired" : !1;
}
class Yl {
    constructor(e) {
        ((this.user = e), (this.isRunning = !1), (this.timerId = null), (this.errorBackoff = 3e4), (this.runId = 0));
    }
    _start() {
        this.isRunning || ((this.isRunning = !0), this.runId++, this.schedule(this.runId));
    }
    _stop() {
        this.isRunning && ((this.isRunning = !1), this.runId++, this.timerId !== null && (clearTimeout(this.timerId), (this.timerId = null)));
    }
    getInterval(e) {
        if (e) {
            const t = this.errorBackoff;
            return ((this.errorBackoff = Math.min(this.errorBackoff * 2, 96e4)), t);
        } else {
            this.errorBackoff = 3e4;
            const i = (this.user.stsTokenManager.expirationTime ?? 0) - Date.now() - 3e5;
            return Math.max(0, i);
        }
    }
    schedule(e, t = !1) {
        if (!this.isRunning || e !== this.runId) return;
        this.timerId !== null && (clearTimeout(this.timerId), (this.timerId = null));
        const i = this.getInterval(t);
        this.timerId = setTimeout(async () => {
            ((this.timerId = null), await this.iteration(e));
        }, i);
    }
    isRetryableError(e) {
        if (Ni(e)) return !1;
        const t = e?.code;
        if (t === "auth/network-request-failed" || t === "auth/too-many-requests" || t === "auth/quota-exceeded" || t === "auth/try-again-later") return !0;
        const i = Vl(e);
        return i !== void 0 && (i === 429 || (i >= 500 && i < 600));
    }
    async iteration(e) {
        if (!(!this.isRunning || e !== this.runId)) {
            try {
                await this.user.getIdToken(!0);
            } catch (t) {
                if (!this.isRunning || e !== this.runId) return;
                this.isRetryableError(t) ? this.schedule(e, !0) : this._stop();
                return;
            }
            this.schedule(e);
        }
    }
}
class li {
    constructor(e, t) {
        ((this.createdAt = e), (this.lastLoginAt = t), this._initializeTime());
    }
    _initializeTime() {
        ((this.lastSignInTime = pt(this.lastLoginAt)), (this.creationTime = pt(this.createdAt)));
    }
    _copy(e) {
        ((this.createdAt = e.createdAt), (this.lastLoginAt = e.lastLoginAt), this._initializeTime());
    }
    toJSON() {
        return { createdAt: this.createdAt, lastLoginAt: this.lastLoginAt };
    }
}
async function cn(n) {
    const e = n.auth,
        t = await n.getIdToken(),
        i = await wt(n, an(e, { idToken: t }));
    g(i?.users.length, e, "internal-error");
    const s = i.users[0];
    n._notifyReloadListener(s);
    const r = s.providerUserInfo?.length ? to(s.providerUserInfo) : [],
        o = Jl(n.providerData, r),
        a = n.isAnonymous,
        c = !(n.email && s.passwordHash) && !o?.length,
        l = a ? c : !1,
        h = {
            uid: s.localId,
            displayName: s.displayName || null,
            photoURL: s.photoUrl || null,
            email: s.email || null,
            emailVerified: s.emailVerified || !1,
            phoneNumber: s.phoneNumber || null,
            tenantId: s.tenantId || null,
            providerData: o,
            metadata: new li(s.createdAt, s.lastLoginAt),
            isAnonymous: l,
        };
    Object.assign(n, h);
}
async function Ql(n) {
    const e = H(n);
    (await cn(e), await e.auth._persistUserIfCurrent(e), e.auth._notifyListenersIfCurrent(e));
}
function Jl(n, e) {
    return [...n.filter((i) => !e.some((s) => s.providerId === i.providerId)), ...e];
}
function to(n) {
    return n.map(({ providerId: e, ...t }) => ({ providerId: e, uid: t.rawId || "", displayName: t.displayName || null, email: t.email || null, phoneNumber: t.phoneNumber || null, photoURL: t.photoUrl || null }));
}
async function Xl(n, e) {
    const t = await Zr(n, {}, async () => {
        const i = et({ grant_type: "refresh_token", refresh_token: e }).slice(1),
            { tokenApiHost: s, apiKey: r } = n.config,
            o = await eo(n, s, "/v1/token", `key=${r}`),
            a = await n._getAdditionalHeaders();
        a["Content-Type"] = "application/x-www-form-urlencoded";
        const c = { method: "POST", headers: a, body: i };
        return (n.emulatorConfig && Dt(n.emulatorConfig.host) && (c.credentials = "include"), Jr.fetch()(o, c));
    });
    return { accessToken: t.access_token, expiresIn: t.expires_in, refreshToken: t.refresh_token };
}
async function Zl(n, e) {
    return Ce(n, "POST", "/v2/accounts:revokeToken", Ue(n, e));
}
class $e {
    constructor() {
        ((this.refreshToken = null), (this.accessToken = null), (this.expirationTime = null));
    }
    get isExpired() {
        return !this.expirationTime || Date.now() > this.expirationTime - 3e5;
    }
    updateFromServerResponse(e) {
        (g(e.idToken, "internal-error"), g(typeof e.idToken < "u", "internal-error"), g(typeof e.refreshToken < "u", "internal-error"));
        const t = "expiresIn" in e && typeof e.expiresIn < "u" ? Number(e.expiresIn) : Ns(e.idToken);
        this.updateTokensAndExpiration(e.idToken, e.refreshToken, t);
    }
    updateFromIdToken(e) {
        g(e.length !== 0, "internal-error");
        const t = Ns(e);
        this.updateTokensAndExpiration(e, null, t);
    }
    async getToken(e, t = !1) {
        return !t && this.accessToken && !this.isExpired ? this.accessToken : (g(this.refreshToken, e, "user-token-expired"), this.refreshToken ? (await this.refresh(e, this.refreshToken), this.accessToken) : null);
    }
    clearRefreshToken() {
        this.refreshToken = null;
    }
    async refresh(e, t) {
        const { accessToken: i, refreshToken: s, expiresIn: r } = await Xl(e, t);
        this.updateTokensAndExpiration(i, s, Number(r));
    }
    updateTokensAndExpiration(e, t, i) {
        ((this.refreshToken = t || null), (this.accessToken = e || null), (this.expirationTime = Date.now() + i * 1e3));
    }
    static fromJSON(e, t) {
        const { refreshToken: i, accessToken: s, expirationTime: r } = t,
            o = new $e();
        return (i && (g(typeof i == "string", "internal-error", { appName: e }), (o.refreshToken = i)), s && (g(typeof s == "string", "internal-error", { appName: e }), (o.accessToken = s)), r && (g(typeof r == "number", "internal-error", { appName: e }), (o.expirationTime = r)), o);
    }
    toJSON() {
        return { refreshToken: this.refreshToken, accessToken: this.accessToken, expirationTime: this.expirationTime };
    }
    _assign(e) {
        ((this.accessToken = e.accessToken), (this.refreshToken = e.refreshToken), (this.expirationTime = e.expirationTime));
    }
    _clone() {
        return Object.assign(new $e(), this.toJSON());
    }
    _performRefresh() {
        return ee("not implemented");
    }
}
function ce(n, e) {
    g(typeof n == "string" || typeof n > "u", "internal-error", { appName: e });
}
class V {
    constructor({ uid: e, auth: t, stsTokenManager: i, ...s }) {
        ((this.providerId = "firebase"),
            (this.proactiveRefresh = new Yl(this)),
            (this.reloadUserInfo = null),
            (this.reloadListener = null),
            (this.uid = e),
            (this.auth = t),
            (this.stsTokenManager = i),
            (this.accessToken = i.accessToken),
            (this.displayName = s.displayName || null),
            (this.email = s.email || null),
            (this.emailVerified = s.emailVerified || !1),
            (this.phoneNumber = s.phoneNumber || null),
            (this.photoURL = s.photoURL || null),
            (this.isAnonymous = s.isAnonymous || !1),
            (this.tenantId = s.tenantId || null),
            (this.providerData = s.providerData ? [...s.providerData] : []),
            (this.metadata = new li(s.createdAt || void 0, s.lastLoginAt || void 0)));
    }
    async getIdToken(e) {
        const t = await wt(this, this.stsTokenManager.getToken(this.auth, e));
        if ((g(t, this.auth, "internal-error"), this.accessToken !== t)) {
            this.accessToken = t;
            try {
                await this.auth._persistUserIfCurrent(this);
            } catch (i) {
                ft(`Failed to persist refreshed token: ${i}`);
            }
            this.auth._notifyListenersIfCurrent(this);
        }
        return t;
    }
    getIdTokenResult(e) {
        return Kl(this, e);
    }
    reload() {
        return Ql(this);
    }
    _assign(e) {
        this !== e &&
            (g(this.uid === e.uid, this.auth, "internal-error"),
            (this.displayName = e.displayName),
            (this.photoURL = e.photoURL),
            (this.email = e.email),
            (this.emailVerified = e.emailVerified),
            (this.phoneNumber = e.phoneNumber),
            (this.isAnonymous = e.isAnonymous),
            (this.tenantId = e.tenantId),
            (this.providerData = e.providerData.map((t) => ({ ...t }))),
            this.metadata._copy(e.metadata),
            this.stsTokenManager._assign(e.stsTokenManager),
            (this.accessToken = this.stsTokenManager.accessToken));
    }
    _clone(e) {
        const t = new V({ ...this, auth: e, stsTokenManager: this.stsTokenManager._clone() });
        return (t.metadata._copy(this.metadata), t);
    }
    _onReload(e) {
        (g(!this.reloadListener, this.auth, "internal-error"), (this.reloadListener = e), this.reloadUserInfo && (this._notifyReloadListener(this.reloadUserInfo), (this.reloadUserInfo = null)));
    }
    _notifyReloadListener(e) {
        this.reloadListener ? this.reloadListener(e) : (this.reloadUserInfo = e);
    }
    _startProactiveRefresh() {
        this.proactiveRefresh._start();
    }
    _stopProactiveRefresh() {
        this.proactiveRefresh._stop();
    }
    async _updateTokensIfNecessary(e, t = !1) {
        let i = !1;
        (e.idToken && e.idToken !== this.stsTokenManager.accessToken && (this.stsTokenManager.updateFromServerResponse(e), (i = !0)), t && (await cn(this)), await this.auth._persistUserIfCurrent(this), i && this.auth._notifyListenersIfCurrent(this));
    }
    async delete() {
        if ($(this.auth.app)) return Promise.reject(ge(this.auth));
        const e = await this.getIdToken();
        return (await wt(this, zl(this.auth, { idToken: e })), this.stsTokenManager.clearRefreshToken(), this.auth.signOut());
    }
    toJSON() {
        return {
            uid: this.uid,
            email: this.email || void 0,
            emailVerified: this.emailVerified,
            displayName: this.displayName || void 0,
            isAnonymous: this.isAnonymous,
            photoURL: this.photoURL || void 0,
            phoneNumber: this.phoneNumber || void 0,
            tenantId: this.tenantId || void 0,
            providerData: this.providerData.map((e) => ({ ...e })),
            stsTokenManager: this.stsTokenManager.toJSON(),
            _redirectEventId: this._redirectEventId,
            ...this.metadata.toJSON(),
            apiKey: this.auth.config.apiKey,
            appName: this.auth.name,
        };
    }
    get refreshToken() {
        return this.stsTokenManager.refreshToken || "";
    }
    static _fromJSON(e, t) {
        const i = t.displayName ?? void 0,
            s = t.email ?? void 0,
            r = t.phoneNumber ?? void 0,
            o = t.photoURL ?? void 0,
            a = t.tenantId ?? void 0,
            c = t._redirectEventId ?? void 0,
            l = t.createdAt ?? void 0,
            h = t.lastLoginAt ?? void 0,
            { uid: u, emailVerified: d, isAnonymous: _, providerData: p, stsTokenManager: y } = t;
        g(u && y, e, "internal-error");
        const S = $e.fromJSON(this.name, y);
        (g(typeof u == "string", e, "internal-error"), ce(i, e.name), ce(s, e.name), g(typeof d == "boolean", e, "internal-error"), g(typeof _ == "boolean", e, "internal-error"), ce(r, e.name), ce(o, e.name), ce(a, e.name), ce(c, e.name), ce(l, e.name), ce(h, e.name));
        const N = new V({ uid: u, auth: e, email: s, emailVerified: d, displayName: i, isAnonymous: _, photoURL: o, phoneNumber: r, tenantId: a, stsTokenManager: S, createdAt: l, lastLoginAt: h });
        return (p && Array.isArray(p) && (N.providerData = p.map((ae) => ({ ...ae }))), c && (N._redirectEventId = c), N);
    }
    static async _fromIdTokenResponse(e, t, i = !1) {
        const s = new $e();
        s.updateFromServerResponse(t);
        const r = new V({ uid: t.localId, auth: e, stsTokenManager: s, isAnonymous: i });
        return (await cn(r), r);
    }
    static async _fromGetAccountInfoResponse(e, t, i) {
        const s = t.users[0];
        g(s.localId !== void 0, "internal-error");
        const r = s.providerUserInfo !== void 0 ? to(s.providerUserInfo) : [],
            o = !(s.email && s.passwordHash) && !r?.length,
            a = new $e();
        a.updateFromIdToken(i);
        const c = new V({ uid: s.localId, auth: e, stsTokenManager: a, isAnonymous: o }),
            l = {
                uid: s.localId,
                displayName: s.displayName || null,
                photoURL: s.photoUrl || null,
                email: s.email || null,
                emailVerified: s.emailVerified || !1,
                phoneNumber: s.phoneNumber || null,
                tenantId: s.tenantId || null,
                providerData: r,
                metadata: new li(s.createdAt, s.lastLoginAt),
                isAnonymous: !(s.email && s.passwordHash) && !r?.length,
            };
        return (Object.assign(c, l), c);
    }
}
const Os = new Map();
function te(n) {
    De(n instanceof Function, "Expected a class definition");
    let e = Os.get(n);
    return e ? (De(e instanceof n, "Instance stored in cache mismatched with class"), e) : ((e = new n()), Os.set(n, e), e);
}
class no {
    constructor() {
        ((this.type = "NONE"), (this.storage = {}));
    }
    async _isAvailable() {
        return !0;
    }
    async _set(e, t) {
        this.storage[e] = t;
    }
    async _get(e) {
        const t = this.storage[e];
        return t === void 0 ? null : t;
    }
    async _remove(e) {
        delete this.storage[e];
    }
    _addListener(e, t) {}
    _removeListener(e, t) {}
}
no.type = "NONE";
const Ds = no;
function Qt(n, e, t) {
    return `firebase:${n}:${e}:${t}`;
}
class Ae {
    constructor(e, t, i, s = null) {
        ((this.persistence = e), (this.auth = t), (this.userKey = i));
        const { config: r, name: o } = this.auth;
        ((this.fullUserKey = Qt(this.userKey, r.apiKey, o)),
            (this.fullPersistenceKey = Qt("persistence", r.apiKey, o)),
            (this.initialUser = s),
            (this.boundEventHandler = () => {
                Promise.resolve(t._onStorageEvent()).catch(() => {});
            }));
        try {
            this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
        } catch {}
    }
    clearInitialUser() {
        this.initialUser = null;
    }
    _consumeInitialUser() {
        const e = this.initialUser;
        return (this.clearInitialUser(), e);
    }
    setCurrentUser(e) {
        return (this.clearInitialUser(), this.persistence._set(this.fullUserKey, e.toJSON()));
    }
    async setCurrentUserIfSameUid(e) {
        if ((this.clearInitialUser(), !this.persistence._setIf)) return (await this.persistence._set(this.fullUserKey, e.toJSON()), { persisted: !0 });
        const t = await this.persistence._setIf(this.fullUserKey, e.toJSON(), (s) => typeof s == "object" && s !== null && s.uid === e.uid);
        if (t.persisted) return { persisted: !0 };
        const i = t.existingValue ?? null;
        if (!i || typeof i != "object") return { persisted: !1, storedUser: null };
        try {
            return { persisted: !1, storedUser: V._fromJSON(this.auth, i) };
        } catch {
            return { persisted: !1, storedUser: null };
        }
    }
    async getCurrentUser() {
        this.clearInitialUser();
        const e = await this.persistence._get(this.fullUserKey);
        if (!e) return null;
        if (typeof e == "string") {
            const t = await an(this.auth, { idToken: e }).catch(() => {});
            return t ? V._fromGetAccountInfoResponse(this.auth, t, e) : null;
        }
        return V._fromJSON(this.auth, e);
    }
    removeCurrentUser() {
        return (this.clearInitialUser(), this.persistence._remove(this.fullUserKey));
    }
    savePersistenceForRedirect() {
        return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
    }
    async setPersistence(e) {
        if (this.persistence === e) return;
        this.clearInitialUser();
        const t = await this.getCurrentUser();
        if ((await this.removeCurrentUser(), (this.persistence = e), t)) return this.setCurrentUser(t);
    }
    delete() {
        this.clearInitialUser();
        try {
            this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
        } catch {}
    }
    static async create(e, t, i = "authUser") {
        if (!t.length) return new Ae(te(Ds), e, i);
        const s = Qt(i, e.config.apiKey, e.name);
        let r = null,
            o = null;
        const a = new Set();
        for (const p of t) {
            let y = null;
            try {
                y = await p._get(s);
            } catch {
                a.add(p);
                continue;
            }
            if (y)
                try {
                    let S;
                    if (typeof y == "string") {
                        const N = await an(e, { idToken: y }).catch(() => {});
                        if (!N) break;
                        S = await V._fromGetAccountInfoResponse(e, N, y);
                    } else S = V._fromJSON(e, y);
                    ((r = S), (o = p));
                    break;
                } catch {}
        }
        const c = new Set(),
            l = (
                await Promise.all(
                    t.map(async (p) => {
                        try {
                            if (p._probeAvailability) {
                                const { available: y, timedOut: S } = await p._probeAvailability();
                                if (y) return p;
                                S && (a.add(p), c.add(p));
                                return;
                            }
                            if (await p._isAvailable()) return p;
                        } catch {
                            return;
                        }
                    }),
                )
            ).filter((p) => p);
        let h = l[0] || te(Ds),
            u = null;
        o && r && (o !== h && (u = r), (h = o));
        const d = c.has(h) ? r : null,
            _ = l.filter((p) => p._shouldAllowMigration);
        return !h._shouldAllowMigration || (!_.length && !c.has(h))
            ? new Ae(h, e, i, d)
            : (c.has(h) || ((h = _[0]), u && (await h._set(s, u.toJSON()))),
              await Promise.all(
                  t.map(async (p) => {
                      if (p !== h && !a.has(p))
                          try {
                              await p._remove(s);
                          } catch {}
                  }),
              ),
              new Ae(h, e, i, d));
    }
}
function Ls(n) {
    const e = n.toLowerCase();
    if (e.includes("opera/") || e.includes("opr/") || e.includes("opios/")) return "Opera";
    if (oo(e)) return "IEMobile";
    if (e.includes("msie") || e.includes("trident/")) return "IE";
    if (e.includes("edge/")) return "Edge";
    if (io(e)) return "Firefox";
    if (e.includes("silk/")) return "Silk";
    if (co(e)) return "Blackberry";
    if (lo(e)) return "Webos";
    if (so(e)) return "Safari";
    if ((e.includes("chrome/") || ro(e)) && !e.includes("edge/")) return "Chrome";
    if (ao(e)) return "Android";
    {
        const t = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
            i = n.match(t);
        if (i?.length === 2) return i[1];
    }
    return "Other";
}
function io(n = F()) {
    return /firefox\//i.test(n);
}
function so(n = F()) {
    const e = n.toLowerCase();
    return e.includes("safari/") && !e.includes("chrome/") && !e.includes("crios/") && !e.includes("android");
}
function ro(n = F()) {
    return /crios\//i.test(n);
}
function oo(n = F()) {
    return /iemobile/i.test(n);
}
function ao(n = F()) {
    return /android/i.test(n);
}
function co(n = F()) {
    return /blackberry/i.test(n);
}
function lo(n = F()) {
    return /webos/i.test(n);
}
function Oi(n = F()) {
    return /iphone|ipad|ipod/i.test(n) || (/macintosh/i.test(n) && /mobile/i.test(n));
}
function eh(n = F()) {
    return Oi(n) && !!window.navigator?.standalone;
}
function th() {
    return ac() && document.documentMode === 10;
}
function ho(n = F()) {
    return Oi(n) || ao(n) || lo(n) || co(n) || /windows phone/i.test(n) || oo(n);
}
function uo(n, e = []) {
    let t;
    switch (n) {
        case "Browser":
            t = Ls(F());
            break;
        case "Worker":
            t = `${Ls(F())}-${n}`;
            break;
        default:
            t = n;
    }
    const i = e.length ? e.join(",") : "FirebaseCore-web";
    return `${t}/JsCore/${tt}/${i}`;
}
class nh {
    constructor(e) {
        ((this.auth = e), (this.queue = []));
    }
    pushCallback(e, t) {
        const i = (r) =>
            new Promise((o, a) => {
                try {
                    const c = e(r);
                    o(c);
                } catch (c) {
                    a(c);
                }
            });
        ((i.onAbort = t), this.queue.push(i));
        const s = this.queue.length - 1;
        return () => {
            this.queue[s] = () => Promise.resolve();
        };
    }
    async runMiddleware(e) {
        if (this.auth.currentUser === e) return;
        const t = [];
        try {
            for (const i of this.queue) (await i(e), i.onAbort && t.push(i.onAbort));
        } catch (i) {
            t.reverse();
            for (const s of t)
                try {
                    s();
                } catch {}
            throw this.auth._errorFactory.create("login-blocked", { originalMessage: i?.message });
        }
    }
}
async function ih(n, e = {}) {
    return Ce(n, "GET", "/v2/passwordPolicy", Ue(n, e));
}
const sh = 6;
class rh {
    constructor(e) {
        const t = e.customStrengthOptions;
        ((this.customStrengthOptions = {}),
            (this.customStrengthOptions.minPasswordLength = t.minPasswordLength ?? sh),
            t.maxPasswordLength && (this.customStrengthOptions.maxPasswordLength = t.maxPasswordLength),
            t.containsLowercaseCharacter !== void 0 && (this.customStrengthOptions.containsLowercaseLetter = t.containsLowercaseCharacter),
            t.containsUppercaseCharacter !== void 0 && (this.customStrengthOptions.containsUppercaseLetter = t.containsUppercaseCharacter),
            t.containsNumericCharacter !== void 0 && (this.customStrengthOptions.containsNumericCharacter = t.containsNumericCharacter),
            t.containsNonAlphanumericCharacter !== void 0 && (this.customStrengthOptions.containsNonAlphanumericCharacter = t.containsNonAlphanumericCharacter),
            (this.enforcementState = e.enforcementState),
            this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED" && (this.enforcementState = "OFF"),
            (this.allowedNonAlphanumericCharacters = e.allowedNonAlphanumericCharacters?.join("") ?? ""),
            (this.forceUpgradeOnSignin = e.forceUpgradeOnSignin ?? !1),
            (this.schemaVersion = e.schemaVersion));
    }
    validatePassword(e) {
        const t = { isValid: !0, passwordPolicy: this };
        return (
            this.validatePasswordLengthOptions(e, t),
            this.validatePasswordCharacterOptions(e, t),
            t.isValid && (t.isValid = t.meetsMinPasswordLength ?? !0),
            t.isValid && (t.isValid = t.meetsMaxPasswordLength ?? !0),
            t.isValid && (t.isValid = t.containsLowercaseLetter ?? !0),
            t.isValid && (t.isValid = t.containsUppercaseLetter ?? !0),
            t.isValid && (t.isValid = t.containsNumericCharacter ?? !0),
            t.isValid && (t.isValid = t.containsNonAlphanumericCharacter ?? !0),
            t
        );
    }
    validatePasswordLengthOptions(e, t) {
        const i = this.customStrengthOptions.minPasswordLength,
            s = this.customStrengthOptions.maxPasswordLength;
        (i && (t.meetsMinPasswordLength = e.length >= i), s && (t.meetsMaxPasswordLength = e.length <= s));
    }
    validatePasswordCharacterOptions(e, t) {
        this.updatePasswordCharacterOptionsStatuses(t, !1, !1, !1, !1);
        let i;
        for (let s = 0; s < e.length; s++) ((i = e.charAt(s)), this.updatePasswordCharacterOptionsStatuses(t, i >= "a" && i <= "z", i >= "A" && i <= "Z", i >= "0" && i <= "9", this.allowedNonAlphanumericCharacters.includes(i)));
    }
    updatePasswordCharacterOptionsStatuses(e, t, i, s, r) {
        (this.customStrengthOptions.containsLowercaseLetter && (e.containsLowercaseLetter || (e.containsLowercaseLetter = t)),
            this.customStrengthOptions.containsUppercaseLetter && (e.containsUppercaseLetter || (e.containsUppercaseLetter = i)),
            this.customStrengthOptions.containsNumericCharacter && (e.containsNumericCharacter || (e.containsNumericCharacter = s)),
            this.customStrengthOptions.containsNonAlphanumericCharacter && (e.containsNonAlphanumericCharacter || (e.containsNonAlphanumericCharacter = r)));
    }
}
class oh {
    constructor(e, t, i, s) {
        ((this.app = e),
            (this.heartbeatServiceProvider = t),
            (this.appCheckServiceProvider = i),
            (this.config = s),
            (this.currentUser = null),
            (this.emulatorConfig = null),
            (this.operations = Promise.resolve()),
            (this.authStateSubscription = new Ms(this)),
            (this.idTokenSubscription = new Ms(this)),
            (this.beforeStateQueue = new nh(this)),
            (this.redirectUser = null),
            (this.isProactiveRefreshEnabled = !1),
            (this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1),
            (this._canInitEmulator = !0),
            (this._isInitialized = !1),
            (this._deleted = !1),
            (this._initializationPromise = null),
            (this._popupRedirectResolver = null),
            (this._errorFactory = Qr),
            (this._agentRecaptchaConfig = null),
            (this._tenantRecaptchaConfigs = {}),
            (this._projectPasswordPolicy = null),
            (this._tenantPasswordPolicies = {}),
            (this._resolvePersistenceManagerAvailable = void 0),
            (this.lastNotifiedUid = void 0),
            (this.languageCode = null),
            (this.tenantId = null),
            (this.settings = { appVerificationDisabledForTesting: !1 }),
            (this.frameworks = []),
            (this.name = e.name),
            (this.clientVersion = s.sdkClientVersion),
            (this._persistenceManagerAvailable = new Promise((r) => (this._resolvePersistenceManagerAvailable = r))));
    }
    _initializeWithPersistence(e, t) {
        return (
            t && (this._popupRedirectResolver = te(t)),
            (this._initializationPromise = this.queue(async () => {
                if (!this._deleted) {
                    try {
                        this.persistenceManager = await Ae.create(this, e);
                    } catch (i) {
                        (ft(`Failed to initialize persistence: ${i}`), (this.persistenceManager = await Ae.create(this, [])));
                    } finally {
                        this._resolvePersistenceManagerAvailable?.();
                    }
                    if (!this._deleted) {
                        if (this._popupRedirectResolver?._shouldInitProactively)
                            try {
                                await this._popupRedirectResolver._initialize(this);
                            } catch {}
                        try {
                            await this.initializeCurrentUser(t);
                        } catch (i) {
                            ft(`Failed to initialize current user: ${i}`);
                        }
                        ((this.lastNotifiedUid = this.currentUser?.uid || null), !this._deleted && (this._isInitialized = !0));
                    }
                }
            })),
            this._initializationPromise
        );
    }
    async _onStorageEvent() {
        if (this._deleted) return;
        let e = null;
        (await this.queue(async () => {
            if (this._deleted) return;
            const t = await this.assertedPersistence.getCurrentUser();
            if (!this._deleted && !(!this.currentUser && !t)) {
                if (this.currentUser && t && this.currentUser.uid === t.uid) {
                    const i = this._currentUser.stsTokenManager.accessToken;
                    if ((this._currentUser._assign(t), this._currentUser.stsTokenManager.accessToken && !this._currentUser.stsTokenManager.isExpired)) {
                        i !== this._currentUser.stsTokenManager.accessToken && this.notifyAuthListeners();
                        return;
                    }
                    e = this._currentUser;
                    return;
                }
                (t && g(this.tenantId === t.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(t, !1, !0), this.notifyAuthListeners());
            }
        }),
            e && !this._deleted && (await e.getIdToken()));
    }
    async initializeCurrentUserFromIdToken(e) {
        try {
            const t = await an(this, { idToken: e }),
                i = await V._fromGetAccountInfoResponse(this, t, e);
            await this.directlySetCurrentUser(i);
        } catch (t) {
            (console.warn("FirebaseServerApp could not login user with provided authIdToken: ", t), await this.directlySetCurrentUser(null));
        }
    }
    async initializeCurrentUser(e) {
        if ($(this.app)) {
            const o = this.app.settings.authIdToken;
            return o
                ? new Promise((a) => {
                      setTimeout(() => this.initializeCurrentUserFromIdToken(o).then(a, a));
                  })
                : this.directlySetCurrentUser(null);
        }
        const t = this.assertedPersistence._consumeInitialUser() ?? (await this.assertedPersistence.getCurrentUser()),
            i = t ? JSON.stringify(t.toJSON()) : null;
        let s = t,
            r = !1;
        if (e && this.config.authDomain) {
            await this.getOrInitRedirectPersistenceManager();
            const o = this.redirectUser?._redirectEventId,
                a = s?._redirectEventId,
                c = await this.tryRedirectSignIn(e);
            (!o || o === a) && c?.user && ((s = c.user), (r = !0));
        }
        if (!s) return this.directlySetCurrentUser(null);
        if (!s._redirectEventId) {
            if (r)
                try {
                    await this.beforeStateQueue.runMiddleware(s);
                } catch (o) {
                    ((s = t), this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(o)));
                }
            return s ? this.reloadAndSetCurrentUserOrClear(s, s === t ? i : null) : this.directlySetCurrentUser(null);
        }
        return (
            g(this._popupRedirectResolver, this, "argument-error"),
            await this.getOrInitRedirectPersistenceManager(),
            this.redirectUser && this.redirectUser._redirectEventId === s._redirectEventId ? this.directlySetCurrentUser(s, !1, s === t) : this.reloadAndSetCurrentUserOrClear(s, s === t ? i : null)
        );
    }
    async tryRedirectSignIn(e) {
        let t = null;
        try {
            t = await this._popupRedirectResolver._completeRedirectFn(this, e, !0);
        } catch {
            await this._setRedirectUser(null);
        }
        return t;
    }
    async reloadAndSetCurrentUserOrClear(e, t = null) {
        try {
            await cn(e);
        } catch (r) {
            if (Ni(r)) return this.directlySetCurrentUser(null);
        }
        const i = t !== null,
            s = i && JSON.stringify(e.toJSON()) === t;
        return !i || s ? this.directlySetCurrentUser(e, !1, s) : (await this.directlySetCurrentUser(e, !1, !0), this.directlyPersistUserIfSameUid(e));
    }
    useDeviceLanguage() {
        this.languageCode = Ul();
    }
    async _delete() {
        this._deleted = !0;
    }
    async updateCurrentUser(e) {
        if ($(this.app)) return Promise.reject(ge(this));
        const t = e ? H(e) : null;
        return (t && g(t.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(t && t._clone(this)));
    }
    async _updateCurrentUser(e, t = !1) {
        if (!this._deleted)
            return (
                e && g(this.tenantId === e.tenantId, this, "tenant-id-mismatch"),
                t || (await this.beforeStateQueue.runMiddleware(e)),
                this.queue(async () => {
                    this._deleted || (await this.directlySetCurrentUser(e, !0), this.notifyAuthListeners());
                })
            );
    }
    async signOut() {
        return $(this.app) ? Promise.reject(ge(this)) : (await this.beforeStateQueue.runMiddleware(null), (this.redirectPersistenceManager || this._popupRedirectResolver) && (await this._setRedirectUser(null)), this._updateCurrentUser(null, !0));
    }
    setPersistence(e) {
        return $(this.app)
            ? Promise.reject(ge(this))
            : this.queue(async () => {
                  await this.assertedPersistence.setPersistence(te(e));
              });
    }
    _getRecaptchaConfig() {
        return this.tenantId == null ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId];
    }
    async validatePassword(e) {
        this._getPasswordPolicyInternal() || (await this._updatePasswordPolicy());
        const t = this._getPasswordPolicyInternal();
        return t.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION ? Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {})) : t.validatePassword(e);
    }
    _getPasswordPolicyInternal() {
        return this.tenantId === null ? this._projectPasswordPolicy : this._tenantPasswordPolicies[this.tenantId];
    }
    async _updatePasswordPolicy() {
        const e = await ih(this),
            t = new rh(e);
        this.tenantId === null ? (this._projectPasswordPolicy = t) : (this._tenantPasswordPolicies[this.tenantId] = t);
    }
    _getPersistenceType() {
        return this.assertedPersistence.persistence.type;
    }
    _getPersistence() {
        return this.assertedPersistence.persistence;
    }
    _updateErrorMap(e) {
        this._errorFactory = new Ot("auth", "Firebase", e());
    }
    onAuthStateChanged(e, t, i) {
        return this.registerStateListener(this.authStateSubscription, e, t, i);
    }
    beforeAuthStateChanged(e, t) {
        return this.beforeStateQueue.pushCallback(e, t);
    }
    onIdTokenChanged(e, t, i) {
        return this.registerStateListener(this.idTokenSubscription, e, t, i);
    }
    authStateReady() {
        return new Promise((e, t) => {
            if (this.currentUser) e();
            else {
                const i = this.onAuthStateChanged(() => {
                    (i(), e());
                }, t);
            }
        });
    }
    async revokeAccessToken(e) {
        if (this.currentUser) {
            const t = await this.currentUser.getIdToken(),
                i = { providerId: "apple.com", tokenType: "ACCESS_TOKEN", token: e, idToken: t };
            (this.tenantId != null && (i.tenantId = this.tenantId), await Zl(this, i));
        }
    }
    toJSON() {
        return { apiKey: this.config.apiKey, authDomain: this.config.authDomain, appName: this.name, currentUser: this._currentUser?.toJSON() };
    }
    async _setRedirectUser(e, t) {
        const i = await this.getOrInitRedirectPersistenceManager(t);
        return e === null ? i.removeCurrentUser() : i.setCurrentUser(e);
    }
    async getOrInitRedirectPersistenceManager(e) {
        if (!this.redirectPersistenceManager) {
            const t = (e && te(e)) || this._popupRedirectResolver;
            (g(t, this, "argument-error"), (this.redirectPersistenceManager = await Ae.create(this, [te(t._redirectPersistence)], "redirectUser")), (this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()));
        }
        return this.redirectPersistenceManager;
    }
    async _redirectUserForId(e) {
        return (this._isInitialized && (await this.queue(async () => {})), this._currentUser?._redirectEventId === e ? this._currentUser : this.redirectUser?._redirectEventId === e ? this.redirectUser : null);
    }
    async directlyPersistUserIfSameUid(e) {
        if (e !== this.currentUser || this._deleted || !this.persistenceManager) return;
        let t;
        try {
            t = await this.persistenceManager.setCurrentUserIfSameUid(e);
        } catch (i) {
            const s = i?.message || String(i),
                r = on(this, "internal-error", `An internal AuthError has occurred: ${s}`);
            throw ((r.customData = { originalError: i }), r);
        }
        if (!(this._deleted || e !== this.currentUser) && !t.persisted) {
            const i = t.storedUser ?? null;
            (i && g(this.tenantId === i.tenantId, this, "tenant-id-mismatch"), await this.directlySetCurrentUser(i, !1, !0), this.notifyAuthListeners());
        }
    }
    async _persistUserIfCurrent(e) {
        if (e === this.currentUser) return this.queue(() => this.directlyPersistUserIfSameUid(e));
    }
    _notifyListenersIfCurrent(e) {
        e === this.currentUser && this.notifyAuthListeners();
    }
    _key() {
        return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
    }
    _startProactiveRefresh() {
        ((this.isProactiveRefreshEnabled = !0), this.currentUser && this._currentUser._startProactiveRefresh());
    }
    _stopProactiveRefresh() {
        ((this.isProactiveRefreshEnabled = !1), this.currentUser && this._currentUser._stopProactiveRefresh());
    }
    get _currentUser() {
        return this.currentUser;
    }
    notifyAuthListeners() {
        if (!this._isInitialized || this._deleted) return;
        this.idTokenSubscription.next(this.currentUser);
        const e = this.currentUser?.uid ?? null;
        this.lastNotifiedUid !== e && ((this.lastNotifiedUid = e), this.authStateSubscription.next(this.currentUser));
    }
    registerStateListener(e, t, i, s) {
        if (this._deleted) return () => {};
        const r = typeof t == "function" ? t : t.next.bind(t);
        let o = !1;
        const a = this._isInitialized ? Promise.resolve() : this._initializationPromise;
        if (
            (g(a, this, "internal-error"),
            a
                .then(() => {
                    o || r(this.currentUser);
                })
                .catch((c) => {
                    if (!o)
                        if (typeof t != "function" && t.error) t.error(c);
                        else if (i) i(c);
                        else throw c;
                }),
            typeof t == "function")
        ) {
            const c = e.addObserver(t, i, s);
            return () => {
                ((o = !0), c());
            };
        } else {
            const c = e.addObserver(t);
            return () => {
                ((o = !0), c());
            };
        }
    }
    async directlySetCurrentUser(e, t = !1, i = !1) {
        const s = () => {
            (this.currentUser && this.currentUser !== e && this._currentUser._stopProactiveRefresh(), e && this.isProactiveRefreshEnabled && !this._deleted && e._startProactiveRefresh(), (this.currentUser = e));
        };
        if (((!t || i) && s(), this.persistenceManager && !i))
            try {
                e ? await this.persistenceManager.setCurrentUser(e) : await this.persistenceManager.removeCurrentUser();
            } catch (r) {
                const o = r?.message || String(r),
                    a = on(this, "internal-error", `An internal AuthError has occurred: ${o}`);
                throw ((a.customData = { originalError: r }), a);
            }
        if (t && !i) {
            if (this._deleted) {
                this.currentUser && this._currentUser._stopProactiveRefresh();
                return;
            }
            s();
        }
    }
    queue(e) {
        return ((this.operations = this.operations.then(e, e)), this.operations);
    }
    get assertedPersistence() {
        return (g(this.persistenceManager, this, "internal-error"), this.persistenceManager);
    }
    _logFramework(e) {
        !e || this.frameworks.includes(e) || (this.frameworks.push(e), this.frameworks.sort(), (this.clientVersion = uo(this.config.clientPlatform, this._getFrameworks())));
    }
    _getFrameworks() {
        return this.frameworks;
    }
    async _getAdditionalHeaders() {
        const e = { "X-Client-Version": this.clientVersion };
        this.app.options.appId && (e["X-Firebase-gmpid"] = this.app.options.appId);
        const t = await this.heartbeatServiceProvider.getImmediate({ optional: !0 })?.getHeartbeatsHeader();
        t && (e["X-Firebase-Client"] = t);
        const i = await this._getAppCheckToken();
        return (i && (e["X-Firebase-AppCheck"] = i), e);
    }
    async _getAppCheckToken() {
        if ($(this.app) && this.app.settings.appCheckToken) return this.app.settings.appCheckToken;
        const e = await this.appCheckServiceProvider.getImmediate({ optional: !0 })?.getToken();
        return (e?.error && ft(`Error while retrieving App Check token: ${e.error}`), e?.token);
    }
}
function nt(n) {
    return H(n);
}
class Ms {
    constructor(e) {
        ((this.auth = e), (this.observer = null), (this.addObserver = gc((t) => (this.observer = t))));
    }
    get next() {
        return (g(this.observer, this.auth, "internal-error"), this.observer.next.bind(this.observer));
    }
}
let Rn = {
    async loadJS() {
        throw new Error("Unable to load external scripts");
    },
    recaptchaV2Script: "",
    recaptchaEnterpriseScript: "",
    gapiScript: "",
};
function ah(n) {
    Rn = n;
}
function fo(n) {
    return Rn.loadJS(n);
}
function ch() {
    return Rn.recaptchaEnterpriseScript;
}
function lh() {
    return Rn.gapiScript;
}
function hh(n) {
    return `__${n}${Math.floor(Math.random() * 1e6)}`;
}
class uh {
    constructor() {
        this.enterprise = new dh();
    }
    ready(e) {
        e();
    }
    execute(e, t) {
        return Promise.resolve("token");
    }
    render(e, t) {
        return "";
    }
}
class dh {
    ready(e) {
        e();
    }
    execute(e, t) {
        return Promise.resolve("token");
    }
    render(e, t) {
        return "";
    }
}
const fh = "recaptcha-enterprise",
    po = "NO_RECAPTCHA",
    xs = "onFirebaseAuthREInstanceReady";
class le {
    constructor(e) {
        ((this.type = fh), (this.auth = nt(e)));
    }
    async verify(e = "verify", t = !1) {
        async function i(r) {
            if (!t) {
                if (r.tenantId == null && r._agentRecaptchaConfig != null) return r._agentRecaptchaConfig.siteKey;
                if (r.tenantId != null && r._tenantRecaptchaConfigs[r.tenantId] !== void 0) return r._tenantRecaptchaConfigs[r.tenantId].siteKey;
            }
            return new Promise(async (o, a) => {
                jl(r, { clientType: "CLIENT_TYPE_WEB", version: "RECAPTCHA_ENTERPRISE" })
                    .then((c) => {
                        if (c.recaptchaKey === void 0) a(new Error("recaptcha Enterprise site key undefined"));
                        else {
                            const l = new ql(c);
                            return (r.tenantId == null ? (r._agentRecaptchaConfig = l) : (r._tenantRecaptchaConfigs[r.tenantId] = l), o(l.siteKey));
                        }
                    })
                    .catch((c) => {
                        a(c);
                    });
            });
        }
        function s(r, o, a) {
            const c = window.grecaptcha;
            ks(c)
                ? c.enterprise.ready(() => {
                      c.enterprise
                          .execute(r, { action: e })
                          .then((l) => {
                              o(l);
                          })
                          .catch(() => {
                              o(po);
                          });
                  })
                : a(Error("No reCAPTCHA enterprise script loaded."));
        }
        return this.auth.settings.appVerificationDisabledForTesting
            ? new uh().execute("siteKey", { action: "verify" })
            : new Promise((r, o) => {
                  i(this.auth)
                      .then(async (a) => {
                          if (!t && ks(window.grecaptcha) && le.scriptInjectionDeferred) (await le.scriptInjectionDeferred.promise, s(a, r, o));
                          else {
                              if (typeof window > "u") {
                                  o(new Error("RecaptchaVerifier is only supported in browser"));
                                  return;
                              }
                              let c = ch();
                              (c.length !== 0 && (c += a + `&onload=${xs}`),
                                  (le.scriptInjectionDeferred = new Tn()),
                                  (window[xs] = () => {
                                      le.scriptInjectionDeferred?.resolve();
                                  }),
                                  fo(c)
                                      .then(() => le.scriptInjectionDeferred?.promise)
                                      .then(() => {
                                          s(a, r, o);
                                      })
                                      .catch((l) => {
                                          o(l);
                                      }));
                          }
                      })
                      .catch((a) => {
                          o(a);
                      });
              });
    }
}
le.scriptInjectionDeferred = null;
async function Fs(n, e, t, i = !1, s = !1) {
    const r = new le(n);
    let o;
    if (s) o = po;
    else
        try {
            o = await r.verify(t);
        } catch {
            o = await r.verify(t, !0);
        }
    const a = { ...e };
    if (t === "mfaSmsEnrollment" || t === "mfaSmsSignIn") {
        if ("phoneEnrollmentInfo" in a) {
            const c = a.phoneEnrollmentInfo.phoneNumber,
                l = a.phoneEnrollmentInfo.recaptchaToken;
            Object.assign(a, { phoneEnrollmentInfo: { phoneNumber: c, recaptchaToken: l, captchaResponse: o, clientType: "CLIENT_TYPE_WEB", recaptchaVersion: "RECAPTCHA_ENTERPRISE" } });
        } else if ("phoneSignInInfo" in a) {
            const c = a.phoneSignInInfo.recaptchaToken;
            Object.assign(a, { phoneSignInInfo: { recaptchaToken: c, captchaResponse: o, clientType: "CLIENT_TYPE_WEB", recaptchaVersion: "RECAPTCHA_ENTERPRISE" } });
        }
        return a;
    }
    return (i ? Object.assign(a, { captchaResp: o }) : Object.assign(a, { captchaResponse: o }), Object.assign(a, { clientType: "CLIENT_TYPE_WEB" }), Object.assign(a, { recaptchaVersion: "RECAPTCHA_ENTERPRISE" }), a);
}
async function Us(n, e, t, i, s) {
    if (n._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")) {
        const r = await Fs(n, e, t, t === "getOobCode");
        return i(n, r);
    } else
        return i(n, e).catch(async (r) => {
            if (r.code === "auth/missing-recaptcha-token") {
                console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
                const o = await Fs(n, e, t, t === "getOobCode");
                return i(n, o);
            } else return Promise.reject(r);
        });
}
function ph(n, e) {
    const t = Ri(n, "auth");
    if (t.isInitialized()) {
        const s = t.getImmediate(),
            r = t.getOptions();
        if (Ne(r, e ?? {})) return s;
        J(s, "already-initialized");
    }
    return t.initialize({ options: e });
}
function _h(n, e) {
    const t = e?.persistence || [],
        i = (Array.isArray(t) ? t : [t]).map(te);
    (e?.errorMap && n._updateErrorMap(e.errorMap), n._initializeWithPersistence(i, e?.popupRedirectResolver));
}
function gh(n, e, t) {
    const i = nt(n);
    g(/^https?:\/\//.test(e), i, "invalid-emulator-scheme");
    const s = !1,
        r = _o(e),
        { host: o, port: a } = mh(e),
        c = a === null ? "" : `:${a}`,
        l = { url: `${r}//${o}${c}/` },
        h = Object.freeze({ host: o, port: a, protocol: r.replace(":", ""), options: Object.freeze({ disableWarnings: s }) });
    if (!i._canInitEmulator) {
        (g(i.config.emulator && i.emulatorConfig, i, "emulator-config-failed"), g(Ne(l, i.config.emulator) && Ne(h, i.emulatorConfig), i, "emulator-config-failed"));
        return;
    }
    ((i.config.emulator = l), (i.emulatorConfig = h), (i.settings.appVerificationDisabledForTesting = !0), Dt(o) ? Hr(`${r}//${o}${c}`) : yh());
}
function _o(n) {
    const e = n.indexOf(":");
    return e < 0 ? "" : n.substr(0, e + 1);
}
function mh(n) {
    const e = _o(n),
        t = /(\/\/)?([^?#/]+)/.exec(n.substr(e.length));
    if (!t) return { host: "", port: null };
    const i = t[2].split("@").pop() || "",
        s = /^(\[[^\]]+\])(:|$)/.exec(i);
    if (s) {
        const r = s[1];
        return { host: r, port: Ws(i.substr(r.length + 1)) };
    } else {
        const [r, o] = i.split(":");
        return { host: r, port: Ws(o) };
    }
}
function Ws(n) {
    if (!n) return null;
    const e = Number(n);
    return isNaN(e) ? null : e;
}
function yh() {
    function n() {
        const e = document.createElement("p"),
            t = e.style;
        ((e.innerText = "Running in emulator mode. Do not use with production credentials."),
            (t.position = "fixed"),
            (t.width = "100%"),
            (t.backgroundColor = "#ffffff"),
            (t.border = ".1em solid #000000"),
            (t.color = "#b50000"),
            (t.bottom = "0px"),
            (t.left = "0px"),
            (t.margin = "0px"),
            (t.zIndex = "10000"),
            (t.textAlign = "center"),
            e.classList.add("firebase-emulator-warning"),
            document.body.appendChild(e));
    }
    (typeof console < "u" && typeof console.info == "function" && console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),
        typeof window < "u" && typeof document < "u" && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", n) : n()));
}
class Di {
    constructor(e, t) {
        ((this.providerId = e), (this.signInMethod = t));
    }
    toJSON() {
        return ee("not implemented");
    }
    _getIdTokenResponse(e) {
        return ee("not implemented");
    }
    _linkToIdToken(e, t) {
        return ee("not implemented");
    }
    _getReauthenticationResolver(e) {
        return ee("not implemented");
    }
}
async function Eh(n, e) {
    return Ce(n, "POST", "/v1/accounts:signUp", e);
}
async function vh(n, e) {
    return bn(n, "POST", "/v1/accounts:signInWithPassword", Ue(n, e));
}
async function Ih(n, e) {
    return bn(n, "POST", "/v1/accounts:signInWithEmailLink", Ue(n, e));
}
async function wh(n, e) {
    return bn(n, "POST", "/v1/accounts:signInWithEmailLink", Ue(n, e));
}
class Ct extends Di {
    constructor(e, t, i, s = null) {
        (super("password", i), (this._email = e), (this._password = t), (this._tenantId = s));
    }
    static _fromEmailAndPassword(e, t) {
        return new Ct(e, t, "password");
    }
    static _fromEmailAndCode(e, t, i = null) {
        return new Ct(e, t, "emailLink", i);
    }
    toJSON() {
        return { email: this._email, password: this._password, signInMethod: this.signInMethod, tenantId: this._tenantId };
    }
    static fromJSON(e) {
        const t = typeof e == "string" ? JSON.parse(e) : e;
        if (t?.email && t?.password) {
            if (t.signInMethod === "password") return this._fromEmailAndPassword(t.email, t.password);
            if (t.signInMethod === "emailLink") return this._fromEmailAndCode(t.email, t.password, t.tenantId);
        }
        return null;
    }
    async _getIdTokenResponse(e) {
        switch (this.signInMethod) {
            case "password":
                const t = { returnSecureToken: !0, email: this._email, password: this._password, clientType: "CLIENT_TYPE_WEB" };
                return Us(e, t, "signInWithPassword", vh);
            case "emailLink":
                return Ih(e, { email: this._email, oobCode: this._password });
            default:
                J(e, "internal-error");
        }
    }
    async _linkToIdToken(e, t) {
        switch (this.signInMethod) {
            case "password":
                const i = { idToken: t, returnSecureToken: !0, email: this._email, password: this._password, clientType: "CLIENT_TYPE_WEB" };
                return Us(e, i, "signUpPassword", Eh);
            case "emailLink":
                return wh(e, { idToken: t, email: this._email, oobCode: this._password });
            default:
                J(e, "internal-error");
        }
    }
    _getReauthenticationResolver(e) {
        return this._getIdTokenResponse(e);
    }
}
async function Ge(n, e) {
    return bn(n, "POST", "/v1/accounts:signInWithIdp", Ue(n, e));
}
const Ch = "http://localhost";
class Le extends Di {
    constructor() {
        (super(...arguments), (this.pendingToken = null));
    }
    static _fromParams(e) {
        const t = new Le(e.providerId, e.signInMethod);
        return (
            e.idToken || e.accessToken
                ? (e.idToken && (t.idToken = e.idToken), e.accessToken && (t.accessToken = e.accessToken), e.nonce && !e.pendingToken && (t.nonce = e.nonce), e.pendingToken && (t.pendingToken = e.pendingToken))
                : e.oauthToken && e.oauthTokenSecret
                  ? ((t.accessToken = e.oauthToken), (t.secret = e.oauthTokenSecret))
                  : J("argument-error"),
            t
        );
    }
    toJSON() {
        return { idToken: this.idToken, accessToken: this.accessToken, secret: this.secret, nonce: this.nonce, pendingToken: this.pendingToken, providerId: this.providerId, signInMethod: this.signInMethod };
    }
    static fromJSON(e) {
        const t = typeof e == "string" ? JSON.parse(e) : e,
            { providerId: i, signInMethod: s, ...r } = t;
        if (!i || !s) return null;
        const o = new Le(i, s);
        return ((o.idToken = r.idToken || void 0), (o.accessToken = r.accessToken || void 0), (o.secret = r.secret), (o.nonce = r.nonce), (o.pendingToken = r.pendingToken || null), o);
    }
    _getIdTokenResponse(e) {
        const t = this.buildRequest();
        return Ge(e, t);
    }
    _linkToIdToken(e, t) {
        const i = this.buildRequest();
        return ((i.idToken = t), Ge(e, i));
    }
    _getReauthenticationResolver(e) {
        const t = this.buildRequest();
        return ((t.autoCreate = !1), Ge(e, t));
    }
    buildRequest() {
        const e = { requestUri: Ch, returnSecureToken: !0 };
        if (this.pendingToken) e.pendingToken = this.pendingToken;
        else {
            const t = {};
            (this.idToken && (t.id_token = this.idToken), this.accessToken && (t.access_token = this.accessToken), this.secret && (t.oauth_token_secret = this.secret), (t.providerId = this.providerId), this.nonce && !this.pendingToken && (t.nonce = this.nonce), (e.postBody = et(t)));
        }
        return e;
    }
}
function Th(n) {
    switch (n) {
        case "recoverEmail":
            return "RECOVER_EMAIL";
        case "resetPassword":
            return "PASSWORD_RESET";
        case "signIn":
            return "EMAIL_SIGNIN";
        case "verifyEmail":
            return "VERIFY_EMAIL";
        case "verifyAndChangeEmail":
            return "VERIFY_AND_CHANGE_EMAIL";
        case "revertSecondFactorAddition":
            return "REVERT_SECOND_FACTOR_ADDITION";
        default:
            return null;
    }
}
function Sh(n) {
    const e = ut(dt(n)).link,
        t = e ? ut(dt(e)).deep_link_id : null,
        i = ut(dt(n)).deep_link_id;
    return (i ? ut(dt(i)).link : null) || i || t || e || n;
}
class Li {
    constructor(e) {
        const t = ut(dt(e)),
            i = t.apiKey ?? null,
            s = t.oobCode ?? null,
            r = Th(t.mode ?? null);
        (g(i && s && r, "argument-error"), (this.apiKey = i), (this.operation = r), (this.code = s), (this.continueUrl = t.continueUrl ?? null), (this.languageCode = t.lang ?? null), (this.tenantId = t.tenantId ?? null));
    }
    static parseLink(e) {
        const t = Sh(e);
        try {
            return new Li(t);
        } catch {
            return null;
        }
    }
}
class it {
    constructor() {
        this.providerId = it.PROVIDER_ID;
    }
    static credential(e, t) {
        return Ct._fromEmailAndPassword(e, t);
    }
    static credentialWithLink(e, t) {
        const i = Li.parseLink(t);
        return (g(i, "argument-error"), Ct._fromEmailAndCode(e, i.code, i.tenantId));
    }
}
it.PROVIDER_ID = "password";
it.EMAIL_PASSWORD_SIGN_IN_METHOD = "password";
it.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";
class go {
    constructor(e) {
        ((this.providerId = e), (this.defaultLanguageCode = null), (this.customParameters = {}));
    }
    setDefaultLanguage(e) {
        this.defaultLanguageCode = e;
    }
    setCustomParameters(e) {
        return ((this.customParameters = e), this);
    }
    getCustomParameters() {
        return this.customParameters;
    }
}
class Mt extends go {
    constructor() {
        (super(...arguments), (this.scopes = []));
    }
    addScope(e) {
        return (this.scopes.includes(e) || this.scopes.push(e), this);
    }
    getScopes() {
        return [...this.scopes];
    }
}
class he extends Mt {
    constructor() {
        super("facebook.com");
    }
    static credential(e) {
        return Le._fromParams({ providerId: he.PROVIDER_ID, signInMethod: he.FACEBOOK_SIGN_IN_METHOD, accessToken: e });
    }
    static credentialFromResult(e) {
        return he.credentialFromTaggedObject(e);
    }
    static credentialFromError(e) {
        return he.credentialFromTaggedObject(e.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: e }) {
        if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
        try {
            return he.credential(e.oauthAccessToken);
        } catch {
            return null;
        }
    }
}
he.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
he.PROVIDER_ID = "facebook.com";
class ue extends Mt {
    constructor() {
        (super("google.com"), this.addScope("profile"));
    }
    static credential(e, t) {
        return Le._fromParams({ providerId: ue.PROVIDER_ID, signInMethod: ue.GOOGLE_SIGN_IN_METHOD, idToken: e, accessToken: t });
    }
    static credentialFromResult(e) {
        return ue.credentialFromTaggedObject(e);
    }
    static credentialFromError(e) {
        return ue.credentialFromTaggedObject(e.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: e }) {
        if (!e) return null;
        const { oauthIdToken: t, oauthAccessToken: i } = e;
        if (!t && !i) return null;
        try {
            return ue.credential(t, i);
        } catch {
            return null;
        }
    }
}
ue.GOOGLE_SIGN_IN_METHOD = "google.com";
ue.PROVIDER_ID = "google.com";
class de extends Mt {
    constructor() {
        super("github.com");
    }
    static credential(e) {
        return Le._fromParams({ providerId: de.PROVIDER_ID, signInMethod: de.GITHUB_SIGN_IN_METHOD, accessToken: e });
    }
    static credentialFromResult(e) {
        return de.credentialFromTaggedObject(e);
    }
    static credentialFromError(e) {
        return de.credentialFromTaggedObject(e.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: e }) {
        if (!e || !("oauthAccessToken" in e) || !e.oauthAccessToken) return null;
        try {
            return de.credential(e.oauthAccessToken);
        } catch {
            return null;
        }
    }
}
de.GITHUB_SIGN_IN_METHOD = "github.com";
de.PROVIDER_ID = "github.com";
class fe extends Mt {
    constructor() {
        super("twitter.com");
    }
    static credential(e, t) {
        return Le._fromParams({ providerId: fe.PROVIDER_ID, signInMethod: fe.TWITTER_SIGN_IN_METHOD, oauthToken: e, oauthTokenSecret: t });
    }
    static credentialFromResult(e) {
        return fe.credentialFromTaggedObject(e);
    }
    static credentialFromError(e) {
        return fe.credentialFromTaggedObject(e.customData || {});
    }
    static credentialFromTaggedObject({ _tokenResponse: e }) {
        if (!e) return null;
        const { oauthAccessToken: t, oauthTokenSecret: i } = e;
        if (!t || !i) return null;
        try {
            return fe.credential(t, i);
        } catch {
            return null;
        }
    }
}
fe.TWITTER_SIGN_IN_METHOD = "twitter.com";
fe.PROVIDER_ID = "twitter.com";
class Ye {
    constructor(e) {
        ((this.user = e.user), (this.providerId = e.providerId), (this._tokenResponse = e._tokenResponse), (this.operationType = e.operationType));
    }
    static async _fromIdTokenResponse(e, t, i, s = !1) {
        const r = await V._fromIdTokenResponse(e, i, s),
            o = Bs(i);
        return new Ye({ user: r, providerId: o, _tokenResponse: i, operationType: t });
    }
    static async _forOperation(e, t, i) {
        await e._updateTokensIfNecessary(i, !0);
        const s = Bs(i);
        return new Ye({ user: e, providerId: s, _tokenResponse: i, operationType: t });
    }
}
function Bs(n) {
    return n.providerId ? n.providerId : "phoneNumber" in n ? "phone" : null;
}
class ln extends re {
    constructor(e, t, i, s) {
        (super(t.code, t.message), (this.operationType = i), (this.user = s), Object.setPrototypeOf(this, ln.prototype), (this.customData = { appName: e.name, tenantId: e.tenantId ?? void 0, _serverResponse: t.customData._serverResponse, operationType: i }));
    }
    static _fromErrorAndOperation(e, t, i, s) {
        return new ln(e, t, i, s);
    }
}
function mo(n, e, t, i) {
    return (e === "reauthenticate" ? t._getReauthenticationResolver(n) : t._getIdTokenResponse(n)).catch((r) => {
        throw r.code === "auth/multi-factor-auth-required" ? ln._fromErrorAndOperation(n, r, e, i) : r;
    });
}
async function bh(n, e, t = !1) {
    const i = await wt(n, e._linkToIdToken(n.auth, await n.getIdToken()), t);
    return Ye._forOperation(n, "link", i);
}
async function Rh(n, e, t = !1) {
    const { auth: i } = n;
    if ($(i.app)) return Promise.reject(ge(i));
    const s = "reauthenticate";
    try {
        const r = await wt(n, mo(i, s, e, n), t);
        g(r.idToken, i, "internal-error");
        const o = ki(r.idToken);
        g(o, i, "internal-error");
        const { sub: a } = o;
        return (g(n.uid === a, i, "user-mismatch"), Ye._forOperation(n, s, r));
    } catch (r) {
        throw (r?.code === "auth/user-not-found" && J(i, "user-mismatch"), r);
    }
}
async function yo(n, e, t = !1) {
    if ($(n.app)) return Promise.reject(ge(n));
    const i = "signIn",
        s = await mo(n, i, e),
        r = await Ye._fromIdTokenResponse(n, i, s);
    return (t || (await n._updateCurrentUser(r.user)), r);
}
async function Ph(n, e) {
    return yo(nt(n), e);
}
async function Ah(n) {
    const e = nt(n);
    e._getPasswordPolicyInternal() && (await e._updatePasswordPolicy());
}
function l_(n, e, t) {
    return $(n.app)
        ? Promise.reject(ge(n))
        : Ph(H(n), it.credential(e, t)).catch(async (i) => {
              throw (i.code === "auth/password-does-not-meet-requirements" && Ah(n), i);
          });
}
function kh(n, e, t, i) {
    return H(n).onIdTokenChanged(e, t, i);
}
function Nh(n, e, t) {
    return H(n).beforeAuthStateChanged(e, t);
}
const hn = "__sak";
class Eo {
    constructor(e, t) {
        ((this.storageRetriever = e), (this.type = t));
    }
    _isAvailable() {
        try {
            return this.storage ? (this.storage.setItem(hn, "1"), this.storage.removeItem(hn), Promise.resolve(!0)) : Promise.resolve(!1);
        } catch {
            return Promise.resolve(!1);
        }
    }
    _set(e, t) {
        return (this.storage.setItem(e, JSON.stringify(t)), Promise.resolve());
    }
    _get(e) {
        const t = this.storage.getItem(e);
        return Promise.resolve(t ? JSON.parse(t) : null);
    }
    _remove(e) {
        return (this.storage.removeItem(e), Promise.resolve());
    }
    get storage() {
        return this.storageRetriever();
    }
}
const Oh = 1e3,
    Dh = 10;
class vo extends Eo {
    constructor() {
        (super(() => window.localStorage, "LOCAL"), (this.boundEventHandler = (e, t) => this.onStorageEvent(e, t)), (this.listeners = {}), (this.localCache = {}), (this.pollTimer = null), (this.fallbackToPolling = ho()), (this._shouldAllowMigration = !0));
    }
    forAllChangedKeys(e) {
        for (const t of Object.keys(this.listeners)) {
            const i = this.storage.getItem(t),
                s = this.localCache[t];
            i !== s && e(t, s, i);
        }
    }
    onStorageEvent(e, t = !1) {
        if (!e.key) {
            this.forAllChangedKeys((o, a, c) => {
                this.notifyListeners(o, c);
            });
            return;
        }
        const i = e.key;
        t ? this.detachListener() : this.stopPolling();
        const s = () => {
                const o = this.storage.getItem(i);
                (!t && this.localCache[i] === o) || this.notifyListeners(i, o);
            },
            r = this.storage.getItem(i);
        th() && r !== e.newValue && e.newValue !== e.oldValue ? setTimeout(s, Dh) : s();
    }
    notifyListeners(e, t) {
        this.localCache[e] = t;
        const i = this.listeners[e];
        if (i) for (const s of Array.from(i)) s(t && JSON.parse(t));
    }
    startPolling() {
        (this.stopPolling(),
            (this.pollTimer = setInterval(() => {
                this.forAllChangedKeys((e, t, i) => {
                    this.onStorageEvent(new StorageEvent("storage", { key: e, oldValue: t, newValue: i }), !0);
                });
            }, Oh)));
    }
    stopPolling() {
        this.pollTimer && (clearInterval(this.pollTimer), (this.pollTimer = null));
    }
    attachListener() {
        window.addEventListener("storage", this.boundEventHandler);
    }
    detachListener() {
        window.removeEventListener("storage", this.boundEventHandler);
    }
    _addListener(e, t) {
        (Object.keys(this.listeners).length === 0 && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[e] || ((this.listeners[e] = new Set()), (this.localCache[e] = this.storage.getItem(e))), this.listeners[e].add(t));
    }
    _removeListener(e, t) {
        (this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.detachListener(), this.stopPolling()));
    }
    async _set(e, t) {
        (await super._set(e, t), (this.localCache[e] = JSON.stringify(t)));
    }
    async _get(e) {
        const t = await super._get(e);
        return ((this.localCache[e] = JSON.stringify(t)), t);
    }
    async _remove(e) {
        (await super._remove(e), delete this.localCache[e]);
    }
}
vo.type = "LOCAL";
const Lh = vo;
class Io extends Eo {
    constructor() {
        super(() => window.sessionStorage, "SESSION");
    }
    _addListener(e, t) {}
    _removeListener(e, t) {}
}
Io.type = "SESSION";
const wo = Io;
function Mh(n) {
    return Promise.all(
        n.map(async (e) => {
            try {
                return { fulfilled: !0, value: await e };
            } catch (t) {
                return { fulfilled: !1, reason: t };
            }
        }),
    );
}
class Pn {
    constructor(e) {
        ((this.eventTarget = e), (this.handlersMap = {}), (this.boundEventHandler = this.handleEvent.bind(this)));
    }
    static _getInstance(e) {
        const t = this.receivers.find((s) => s.isListeningto(e));
        if (t) return t;
        const i = new Pn(e);
        return (this.receivers.push(i), i);
    }
    isListeningto(e) {
        return this.eventTarget === e;
    }
    async handleEvent(e) {
        const t = e,
            { eventId: i, eventType: s, data: r } = t.data,
            o = this.handlersMap[s];
        if (!o?.size) return;
        t.ports[0].postMessage({ status: "ack", eventId: i, eventType: s });
        const a = Array.from(o).map(async (l) => l(t.origin, r)),
            c = await Mh(a);
        t.ports[0].postMessage({ status: "done", eventId: i, eventType: s, response: c });
    }
    _subscribe(e, t) {
        (Object.keys(this.handlersMap).length === 0 && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[e] || (this.handlersMap[e] = new Set()), this.handlersMap[e].add(t));
    }
    _unsubscribe(e, t) {
        (this.handlersMap[e] && t && this.handlersMap[e].delete(t), (!t || this.handlersMap[e].size === 0) && delete this.handlersMap[e], Object.keys(this.handlersMap).length === 0 && this.eventTarget.removeEventListener("message", this.boundEventHandler));
    }
}
Pn.receivers = [];
function Mi(n = "", e = 10) {
    let t = "";
    for (let i = 0; i < e; i++) t += Math.floor(Math.random() * 10);
    return n + t;
}
class xh {
    constructor(e) {
        ((this.target = e), (this.handlers = new Set()));
    }
    removeMessageHandler(e) {
        (e.messageChannel && (e.messageChannel.port1.removeEventListener("message", e.onMessage), e.messageChannel.port1.close()), this.handlers.delete(e));
    }
    async _send(e, t, i = 50) {
        const s = typeof MessageChannel < "u" ? new MessageChannel() : null;
        if (!s) throw new Error("connection_unavailable");
        let r, o;
        return new Promise((a, c) => {
            const l = Mi("", 20);
            s.port1.start();
            const h = setTimeout(() => {
                c(new Error("unsupported_event"));
            }, i);
            ((o = {
                messageChannel: s,
                onMessage(u) {
                    const d = u;
                    if (d.data.eventId === l)
                        switch (d.data.status) {
                            case "ack":
                                (clearTimeout(h),
                                    (r = setTimeout(() => {
                                        c(new Error("timeout"));
                                    }, 3e3)));
                                break;
                            case "done":
                                (clearTimeout(r), a(d.data.response));
                                break;
                            default:
                                (clearTimeout(h), clearTimeout(r), c(new Error("invalid_response")));
                                break;
                        }
                },
            }),
                this.handlers.add(o),
                s.port1.addEventListener("message", o.onMessage),
                this.target.postMessage({ eventType: e, eventId: l, data: t }, [s.port2]));
        }).finally(() => {
            o && this.removeMessageHandler(o);
        });
    }
}
function Y() {
    return window;
}
function Fh(n) {
    Y().location.href = n;
}
function Co() {
    return typeof Y().WorkerGlobalScope < "u" && typeof Y().importScripts == "function";
}
async function Uh() {
    if (!navigator?.serviceWorker) return null;
    try {
        return (await navigator.serviceWorker.ready).active;
    } catch {
        return null;
    }
}
function Wh() {
    return navigator?.serviceWorker?.controller || null;
}
function Bh() {
    return Co() ? self : null;
}
const To = "firebaseLocalStorageDb",
    Hh = 1,
    Qe = "firebaseLocalStorage",
    un = "fbase_key",
    Hs = "firebase:auth:idb",
    Vh = 800,
    $h = 3,
    Vs = 800,
    xt = 2500,
    qe = "DB_TIMEOUT";
class Ft {
    constructor(e) {
        this.request = e;
    }
    toPromise(e = xt) {
        return new Promise((t, i) => {
            let s = !1;
            const r = setTimeout(() => {
                if (!s) {
                    s = !0;
                    try {
                        this.request.transaction?.abort();
                    } catch {}
                    i(new Error(qe));
                }
            }, e);
            (this.request.addEventListener("success", () => {
                s || ((s = !0), clearTimeout(r), t(this.request.result));
            }),
                this.request.addEventListener("error", () => {
                    s || ((s = !0), clearTimeout(r), i(this.request.error));
                }));
        });
    }
}
function An(n, e) {
    return n.transaction([Qe], e ? "readwrite" : "readonly").objectStore(Qe);
}
function Gh() {
    const n = indexedDB.deleteDatabase(To);
    return new Ft(n).toPromise();
}
function So() {
    const n = indexedDB.open(To, Hh);
    return new Promise((e, t) => {
        let i = !1;
        const s = setTimeout(() => {
            i || ((i = !0), t(new Error(qe)));
        }, xt);
        (n.addEventListener("error", () => {
            i || ((i = !0), clearTimeout(s), t(n.error));
        }),
            n.addEventListener("upgradeneeded", () => {
                const r = n.result;
                try {
                    r.createObjectStore(Qe, { keyPath: un });
                } catch (o) {
                    i || ((i = !0), clearTimeout(s), t(o));
                }
            }),
            n.addEventListener("success", async () => {
                const r = n.result;
                if (i) {
                    r.close();
                    return;
                }
                if ((clearTimeout(s), r.objectStoreNames.contains(Qe))) ((i = !0), e(r));
                else {
                    r.close();
                    try {
                        await Gh();
                        const o = await So();
                        ((i = !0), e(o));
                    } catch (o) {
                        i || ((i = !0), t(o));
                    }
                }
            }));
    });
}
async function qh(n, e, t, i = xt) {
    const s = An(n, !0).put({ [un]: e, value: t });
    return new Ft(s).toPromise(i);
}
async function jh(n, e) {
    const t = An(n, !1).get(e),
        i = await new Ft(t).toPromise();
    return i === void 0 ? null : i.value;
}
function zh(n, e, t = xt) {
    const i = An(n, !0).delete(e);
    return new Ft(i).toPromise(t);
}
function Kh(n) {
    return n.error ? n.error : typeof DOMException == "function" ? new DOMException("Transaction aborted", "AbortError") : new Error("Transaction aborted");
}
function $s(n, e) {
    if (n === void 0) return !0;
    try {
        return JSON.stringify(n.value) !== JSON.stringify(e);
    } catch {
        return !0;
    }
}
function jn(n, e, t, i = xt) {
    const s = n.transaction([Qe], "readwrite"),
        r = s.objectStore(Qe);
    return new Promise((o, a) => {
        let c = !1,
            l = !1,
            h = { changed: !0, skipped: !1, existingValue: null };
        const u = setTimeout(() => {
                if (!c) {
                    c = !0;
                    try {
                        s.abort();
                    } catch {}
                    a(new Error(qe));
                }
            }, i),
            d = (p) => {
                c || ((c = !0), clearTimeout(u), o(p));
            },
            _ = (p) => {
                c || ((c = !0), clearTimeout(u), a(p));
            };
        try {
            (s.addEventListener("complete", () => {
                l && d(h);
            }),
                s.addEventListener("error", () => _(s.error ?? new Error("IndexedDB transaction error"))),
                s.addEventListener("abort", () => _(Kh(s))));
            const p = r.get(e);
            (p.addEventListener("error", () => _(p.error)),
                p.addEventListener("success", () => {
                    if (!c)
                        try {
                            const y = p.result,
                                S = y?.value ?? null,
                                { request: N, changed: ae } = t(r, y);
                            if (!N) {
                                ((h = { changed: !1, skipped: !0, existingValue: S }), (l = !0));
                                return;
                            }
                            ((h = { changed: ae, skipped: !1, existingValue: S }),
                                N.addEventListener("error", () => _(N.error)),
                                N.addEventListener("success", () => {
                                    l = !0;
                                }));
                        } catch (y) {
                            try {
                                s.abort();
                            } catch {}
                            _(y);
                        }
                }));
        } catch (p) {
            _(p);
        }
    });
}
class bo {
    resumeSync() {
        ((this.isClosing = !1), Object.keys(this.listeners).length > 0 && (this.startSync(), this.schedulePoll()));
    }
    registerLifecycleListeners() {
        (typeof window < "u" && typeof window.addEventListener == "function" && (window.addEventListener("pagehide", this.onPageHide), window.addEventListener("pageshow", this.onPageShow), window.addEventListener("focus", this.onFocus)),
            typeof document < "u" && typeof document.addEventListener == "function" && document.addEventListener("visibilitychange", this.onVisibilityChange));
    }
    unregisterLifecycleListeners() {
        (typeof window < "u" && typeof window.removeEventListener == "function" && (window.removeEventListener("pagehide", this.onPageHide), window.removeEventListener("pageshow", this.onPageShow), window.removeEventListener("focus", this.onFocus)),
            typeof document < "u" && typeof document.removeEventListener == "function" && document.removeEventListener("visibilitychange", this.onVisibilityChange));
    }
    constructor() {
        ((this.type = "LOCAL"),
            (this.dbPromise = null),
            (this._shouldAllowMigration = !0),
            (this.listeners = {}),
            (this.localCache = {}),
            (this.pollTimer = null),
            (this.broadcastChannel = null),
            (this.activePollPromise = null),
            (this.pollQueued = !1),
            (this.pollPendingAfterWrite = !1),
            (this.pollGeneration = 0),
            (this.isClosing = !1),
            (this.pendingWrites = 0),
            (this.receiver = null),
            (this.sender = null),
            (this.serviceWorkerReceiverAvailable = !1),
            (this.activeServiceWorker = null),
            (this.onPageHide = () => {
                ((this.isClosing = !0), this.stopSync(), this.dbPromise && (this.dbPromise.then((e) => e.close()).catch(() => {}), (this.dbPromise = null)));
            }),
            (this.onPageShow = () => {
                this.isClosing && this.resumeSync();
            }),
            (this.onVisibilityChange = () => {
                typeof document < "u" && document.visibilityState === "visible" && Object.keys(this.listeners).length > 0 && (this.isClosing ? this.resumeSync() : this.broadcastChannel && this.schedulePoll());
            }),
            (this.onFocus = () => {
                !this.isClosing && this.broadcastChannel && !this.activePollPromise && Object.keys(this.listeners).length > 0 && this.schedulePoll();
            }),
            (this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(
                () => {},
                () => {},
            )));
    }
    async _openDb() {
        if (this.dbPromise) return this.dbPromise;
        const e = So();
        return (
            (this.dbPromise = e),
            e.catch(() => {
                this.dbPromise === e && (this.dbPromise = null);
            }),
            e
        );
    }
    async _withRetries(e, t = () => !0) {
        let i = 0;
        for (;;) {
            if (!t()) return;
            let s,
                r = null;
            try {
                const o = this._openDb();
                return ((r = this.dbPromise), (s = await o), t() ? await e(s) : void 0);
            } catch (o) {
                if (s) (s.close(), r && this.dbPromise === r && (this.dbPromise = null));
                else if (this.dbPromise && this.dbPromise === r) {
                    const c = this.dbPromise;
                    this.dbPromise = null;
                    try {
                        (await c).close();
                    } catch {}
                }
                if ((o instanceof Error && o.message === qe) || !t() || i++ > $h) throw o;
            }
        }
    }
    async initializeServiceWorkerMessaging() {
        return Co() ? this.initializeReceiver() : this.initializeSender();
    }
    async initializeReceiver() {
        ((this.receiver = Pn._getInstance(Bh())), this.receiver._subscribe("keyChanged", async (e, t) => ({ keyProcessed: (await this._poll()).includes(t.key) })), this.receiver._subscribe("ping", async (e, t) => ["keyChanged"]));
    }
    async initializeSender() {
        if (((this.activeServiceWorker = await Uh()), !this.activeServiceWorker)) return;
        this.sender = new xh(this.activeServiceWorker);
        const e = await this.sender._send("ping", {}, 800);
        e && e[0]?.fulfilled && e[0]?.value.includes("keyChanged") && (this.serviceWorkerReceiverAvailable = !0);
    }
    async notifyServiceWorker(e) {
        if (!(!this.sender || !this.activeServiceWorker || Wh() !== this.activeServiceWorker))
            try {
                await this.sender._send("keyChanged", { key: e }, this.serviceWorkerReceiverAvailable ? 800 : 50);
            } catch {}
    }
    async _probeAvailability() {
        try {
            return typeof indexedDB > "u" || !indexedDB
                ? { available: !1, timedOut: !1 }
                : (await this._withRetries(async (e) => {
                      (await qh(e, hn, "1", Vs), await zh(e, hn, Vs));
                  }),
                  { available: !0, timedOut: !1 });
        } catch (e) {
            return { available: !1, timedOut: e instanceof Error && e.message === qe };
        }
    }
    async _isAvailable() {
        const { available: e } = await this._probeAvailability();
        return e;
    }
    async _withPendingWrite(e) {
        this.pendingWrites++;
        try {
            return await e();
        } finally {
            (this.pendingWrites--, this.pendingWrites === 0 && this.pollPendingAfterWrite && ((this.pollPendingAfterWrite = !1), !this.isClosing && Object.keys(this.listeners).length > 0 && this.schedulePoll()));
        }
    }
    async _set(e, t) {
        return (
            (
                await this._withPendingWrite(async () => {
                    const s = await this._withRetries((r) => jn(r, e, (o, a) => ({ changed: $s(a, t), request: o.put({ [un]: e, value: t }) })));
                    return ((this.localCache[e] = t), s);
                })
            ).changed && this.notifyBroadcastChannel(e),
            this.notifyServiceWorker(e)
        );
    }
    async _setIf(e, t, i) {
        const s = await this._withPendingWrite(async () => {
            const r = await this._withRetries((o) =>
                jn(o, e, (a, c) => {
                    const l = c?.value ?? null;
                    return i(l) ? { changed: $s(c, t), request: a.put({ [un]: e, value: t }) } : { request: null, changed: !1 };
                }),
            );
            return ((this.localCache[e] = r.skipped ? r.existingValue : t), r);
        });
        return s.skipped ? { persisted: !1, existingValue: s.existingValue } : (s.changed && this.notifyBroadcastChannel(e), await this.notifyServiceWorker(e), { persisted: !0 });
    }
    async _get(e) {
        try {
            const t = await this._withRetries((i) => jh(i, e));
            return ((this.localCache[e] = t), t);
        } catch (t) {
            if (t instanceof Error && t.message === qe && Object.prototype.hasOwnProperty.call(this.localCache, e)) return this.localCache[e];
            throw t;
        }
    }
    async _remove(e) {
        return (
            (
                await this._withPendingWrite(async () => {
                    const i = await this._withRetries((s) => jn(s, e, (r, o) => ({ changed: o !== void 0, request: r.delete(e) })));
                    return (delete this.localCache[e], i);
                })
            ).changed && this.notifyBroadcastChannel(e),
            this.notifyServiceWorker(e)
        );
    }
    async _poll() {
        if (this.isClosing) return [];
        if (this.pendingWrites !== 0) return ((this.pollPendingAfterWrite = !0), []);
        const e = this.pollGeneration;
        try {
            const t = await this._withRetries(
                (r) => {
                    const o = An(r, !1).getAll();
                    return new Ft(o).toPromise();
                },
                () => !this.isClosing && e === this.pollGeneration,
            );
            if (this.isClosing || e !== this.pollGeneration) return [];
            if (!t) return [];
            if (this.pendingWrites !== 0) return ((this.pollPendingAfterWrite = !0), []);
            const i = [],
                s = new Set();
            if (t.length !== 0) for (const { fbase_key: r, value: o } of t) (s.add(r), JSON.stringify(this.localCache[r]) !== JSON.stringify(o) && (this.notifyListeners(r, o), i.push(r)));
            for (const r of Object.keys(this.localCache)) this.localCache[r] && !s.has(r) && (this.notifyListeners(r, null), i.push(r));
            return i;
        } catch (t) {
            return (!this.isClosing && e === this.pollGeneration && ft(`Firebase Auth cross-tab polling failed with error: ${t}`), []);
        }
    }
    notifyListeners(e, t) {
        this.localCache[e] = t;
        const i = this.listeners[e];
        if (i) for (const s of Array.from(i)) s(t);
    }
    schedulePoll() {
        if (!(this.isClosing || Object.keys(this.listeners).length === 0)) {
            if (this.activePollPromise) {
                this.pollQueued = !0;
                return;
            }
            this.activePollPromise = this._poll()
                .then(() => {})
                .finally(() => {
                    ((this.activePollPromise = null), this.pollQueued && !this.isClosing && Object.keys(this.listeners).length > 0 && ((this.pollQueued = !1), this.schedulePoll()));
                });
        }
    }
    startBroadcastChannel() {
        if (typeof BroadcastChannel != "function") return !1;
        try {
            const e = new BroadcastChannel(Hs);
            return (
                (e.onmessage = (t) => {
                    const i = t.data?.key;
                    (typeof i == "string" && !Object.prototype.hasOwnProperty.call(this.listeners, i)) || this.schedulePoll();
                }),
                (this.broadcastChannel = e),
                !0
            );
        } catch {
            return !1;
        }
    }
    stopBroadcastChannel() {
        this.broadcastChannel && ((this.broadcastChannel.onmessage = null), this.broadcastChannel.close(), (this.broadcastChannel = null));
    }
    notifyBroadcastChannel(e) {
        if (typeof BroadcastChannel == "function")
            try {
                if (this.broadcastChannel) this.broadcastChannel.postMessage({ key: e });
                else {
                    const t = new BroadcastChannel(Hs);
                    try {
                        t.postMessage({ key: e });
                    } finally {
                        t.close();
                    }
                }
            } catch {}
    }
    startSync() {
        (this.stopSync(), !this.startBroadcastChannel() && this.startPolling());
    }
    stopSync() {
        (this.pollGeneration++, this.stopBroadcastChannel(), this.stopPolling(), (this.pollQueued = !1), (this.pollPendingAfterWrite = !1));
    }
    startPolling() {
        (this.stopPolling(),
            (this.pollTimer = setInterval(() => {
                this.activePollPromise || this.schedulePoll();
            }, Vh)));
    }
    stopPolling() {
        this.pollTimer && (clearInterval(this.pollTimer), (this.pollTimer = null));
    }
    _addListener(e, t) {
        (Object.keys(this.listeners).length === 0 && ((this.isClosing = !1), this.startSync(), this.registerLifecycleListeners()), this.listeners[e] || ((this.listeners[e] = new Set()), e in this.localCache || this._get(e).catch(() => {})), this.listeners[e].add(t));
    }
    _removeListener(e, t) {
        (this.listeners[e] && (this.listeners[e].delete(t), this.listeners[e].size === 0 && delete this.listeners[e]), Object.keys(this.listeners).length === 0 && (this.stopSync(), this.unregisterLifecycleListeners()));
    }
}
bo.type = "LOCAL";
const Yh = bo;
new Lt(3e4, 6e4);
function Qh(n, e) {
    return e ? te(e) : (g(n._popupRedirectResolver, n, "argument-error"), n._popupRedirectResolver);
}
class xi extends Di {
    constructor(e) {
        (super("custom", "custom"), (this.params = e));
    }
    _getIdTokenResponse(e) {
        return Ge(e, this._buildIdpRequest());
    }
    _linkToIdToken(e, t) {
        return Ge(e, this._buildIdpRequest(t));
    }
    _getReauthenticationResolver(e) {
        return Ge(e, this._buildIdpRequest());
    }
    _buildIdpRequest(e) {
        const t = { requestUri: this.params.requestUri, sessionId: this.params.sessionId, postBody: this.params.postBody, tenantId: this.params.tenantId, pendingToken: this.params.pendingToken, returnSecureToken: !0, returnIdpCredential: !0 };
        return (e && (t.idToken = e), t);
    }
}
function Jh(n) {
    return yo(n.auth, new xi(n), n.bypassAuthState);
}
function Xh(n) {
    const { auth: e, user: t } = n;
    return (g(t, e, "internal-error"), Rh(t, new xi(n), n.bypassAuthState));
}
async function Zh(n) {
    const { auth: e, user: t } = n;
    return (g(t, e, "internal-error"), bh(t, new xi(n), n.bypassAuthState));
}
class Ro {
    constructor(e, t, i, s, r = !1) {
        ((this.auth = e), (this.resolver = i), (this.user = s), (this.bypassAuthState = r), (this.pendingPromise = null), (this.eventManager = null), (this.isProcessingEvent = !1), (this.filter = Array.isArray(t) ? t : [t]));
    }
    execute() {
        return new Promise(async (e, t) => {
            this.pendingPromise = { resolve: e, reject: t };
            try {
                if (((this.eventManager = await this.resolver._initialize(this.auth)), !this.pendingPromise || (await this.onExecution(), !this.pendingPromise))) return;
                this.eventManager.registerConsumer(this);
            } catch (i) {
                this.reject(i);
            }
        });
    }
    async onAuthEvent(e) {
        if (!this.pendingPromise || this.isProcessingEvent) return;
        ((this.isProcessingEvent = !0), this.unregisterConsumer());
        const { urlResponse: t, sessionId: i, postBody: s, tenantId: r, error: o, type: a } = e;
        if (o) {
            this.reject(o);
            return;
        }
        const c = { auth: this.auth, requestUri: t, sessionId: i, tenantId: r || void 0, postBody: s || void 0, user: this.user, bypassAuthState: this.bypassAuthState };
        let l;
        try {
            l = await this.getIdpTask(a)(c);
        } catch (h) {
            this.reject(h);
            return;
        }
        this.resolve(l);
    }
    onError(e) {
        this.isProcessingEvent || this.reject(e);
    }
    getIdpTask(e) {
        switch (e) {
            case "signInViaPopup":
            case "signInViaRedirect":
                return Jh;
            case "linkViaPopup":
            case "linkViaRedirect":
                return Zh;
            case "reauthViaPopup":
            case "reauthViaRedirect":
                return Xh;
            default:
                J(this.auth, "internal-error");
        }
    }
    resolve(e) {
        if (!this.pendingPromise) return;
        const { resolve: t } = this.pendingPromise;
        ((this.pendingPromise = null), t(e), this.unregisterAndCleanUp());
    }
    reject(e) {
        if (!this.pendingPromise) return;
        const { reject: t } = this.pendingPromise;
        ((this.pendingPromise = null), t(e), this.unregisterAndCleanUp());
    }
    unregisterConsumer() {
        this.eventManager && (this.eventManager.unregisterConsumer(this), (this.eventManager = null));
    }
    unregisterAndCleanUp() {
        (this.unregisterConsumer(), (this.pendingPromise = null), this.cleanUp());
    }
}
const eu = new Lt(2e3, 1e4);
class Re extends Ro {
    constructor(e, t, i, s, r) {
        (super(e, t, s, r), (this.provider = i), (this.authWindow = null), (this.pollId = null), (this.pollStopped = !1), Re.currentPopupAction && Re.currentPopupAction.cancel(), (Re.currentPopupAction = this));
    }
    async executeNotNull() {
        const e = await this.execute();
        return (g(e, this.auth, "internal-error"), e);
    }
    async onExecution() {
        De(this.filter.length === 1, "Popup operations only handle one event");
        const e = Mi();
        if (((this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], e)), this.pollStopped)) {
            (this.authWindow.close(), (this.authWindow = null));
            return;
        }
        ((this.authWindow.associatedEvent = e),
            this.resolver._originValidation(this.auth).catch((t) => {
                this.reject(t);
            }),
            this.resolver._isIframeWebStorageSupported(this.auth, (t) => {
                t || this.reject(z(this.auth, "web-storage-unsupported"));
            }),
            this.pollUserCancellation());
    }
    onAuthEvent(e) {
        return (this.stopPolling(), super.onAuthEvent(e));
    }
    get eventId() {
        return this.authWindow?.associatedEvent || null;
    }
    cancel() {
        this.reject(z(this.auth, "cancelled-popup-request"));
    }
    cleanUp() {
        (this.authWindow && this.authWindow.close(), this.stopPolling(), (this.authWindow = null), Re.currentPopupAction === this && (Re.currentPopupAction = null));
    }
    stopPolling() {
        ((this.pollStopped = !0), this.pollId !== null && (window.clearTimeout(this.pollId), (this.pollId = null)));
    }
    pollUserCancellation() {
        const e = () => {
            if (!this.pollStopped) {
                if (this.authWindow?.window?.closed) {
                    this.pollId = window.setTimeout(() => {
                        ((this.pollId = null), !this.pollStopped && this.reject(z(this.auth, "popup-closed-by-user")));
                    }, 2e3);
                    return;
                }
                this.pollId = window.setTimeout(e, eu.get());
            }
        };
        e();
    }
}
Re.currentPopupAction = null;
const tu = "pendingRedirect",
    Jt = new Map();
class nu extends Ro {
    constructor(e, t, i = !1) {
        (super(e, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], t, void 0, i), (this.eventId = null));
    }
    async execute() {
        let e = Jt.get(this.auth._key());
        if (!e) {
            try {
                const i = (await iu(this.resolver, this.auth)) ? await super.execute() : null;
                e = () => Promise.resolve(i);
            } catch (t) {
                e = () => Promise.reject(t);
            }
            Jt.set(this.auth._key(), e);
        }
        return (this.bypassAuthState || Jt.set(this.auth._key(), () => Promise.resolve(null)), e());
    }
    async onAuthEvent(e) {
        if (e.type === "signInViaRedirect") return super.onAuthEvent(e);
        if (e.type === "unknown") {
            this.resolve(null);
            return;
        }
        if (e.eventId) {
            const t = await this.auth._redirectUserForId(e.eventId);
            if (t) return ((this.user = t), super.onAuthEvent(e));
            this.resolve(null);
        }
    }
    async onExecution() {}
    cleanUp() {}
}
async function iu(n, e) {
    const t = ou(e),
        i = ru(n);
    if (!(await i._isAvailable())) return !1;
    const s = (await i._get(t)) === "true";
    return (await i._remove(t), s);
}
function su(n, e) {
    Jt.set(n._key(), e);
}
function ru(n) {
    return te(n._redirectPersistence);
}
function ou(n) {
    return Qt(tu, n.config.apiKey, n.name);
}
async function au(n, e, t = !1) {
    if ($(n.app)) return Promise.reject(ge(n));
    const i = nt(n),
        s = Qh(i, e),
        o = await new nu(i, s, t).execute();
    return (o && !t && (delete o.user._redirectEventId, await i._persistUserIfCurrent(o.user), await i._setRedirectUser(null, e)), o);
}
const cu = 600 * 1e3;
class lu {
    constructor(e) {
        ((this.auth = e), (this.cachedEventUids = new Set()), (this.consumers = new Set()), (this.queuedRedirectEvent = null), (this.hasHandledPotentialRedirect = !1), (this.lastProcessedEventTime = Date.now()));
    }
    registerConsumer(e) {
        (this.consumers.add(e), this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, e) && (this.sendToConsumer(this.queuedRedirectEvent, e), this.saveEventToCache(this.queuedRedirectEvent), (this.queuedRedirectEvent = null)));
    }
    unregisterConsumer(e) {
        this.consumers.delete(e);
    }
    onEvent(e) {
        if (this.hasEventBeenHandled(e)) return !1;
        let t = !1;
        return (
            this.consumers.forEach((i) => {
                this.isEventForConsumer(e, i) && ((t = !0), this.sendToConsumer(e, i), this.saveEventToCache(e));
            }),
            this.hasHandledPotentialRedirect || !hu(e) || ((this.hasHandledPotentialRedirect = !0), t || ((this.queuedRedirectEvent = e), (t = !0))),
            t
        );
    }
    sendToConsumer(e, t) {
        if (e.error && !Po(e)) {
            const i = e.error.code?.split("auth/")[1] || "internal-error";
            t.onError(z(this.auth, i));
        } else t.onAuthEvent(e);
    }
    isEventForConsumer(e, t) {
        const i = t.eventId === null || (!!e.eventId && e.eventId === t.eventId);
        return t.filter.includes(e.type) && i;
    }
    hasEventBeenHandled(e) {
        return (Date.now() - this.lastProcessedEventTime >= cu && this.cachedEventUids.clear(), this.cachedEventUids.has(Gs(e)));
    }
    saveEventToCache(e) {
        (this.cachedEventUids.add(Gs(e)), (this.lastProcessedEventTime = Date.now()));
    }
}
function Gs(n) {
    return [n.type, n.eventId, n.sessionId, n.tenantId].filter((e) => e).join("-");
}
function Po({ type: n, error: e }) {
    return n === "unknown" && e?.code === "auth/no-auth-event";
}
function hu(n) {
    switch (n.type) {
        case "signInViaRedirect":
        case "linkViaRedirect":
        case "reauthViaRedirect":
            return !0;
        case "unknown":
            return Po(n);
        default:
            return !1;
    }
}
async function uu(n, e = {}) {
    return Ce(n, "GET", "/v1/projects", e);
}
const du = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
    fu = /^https?/;
async function pu(n) {
    if (n.config.emulator) return;
    const { authorizedDomains: e } = await uu(n);
    for (const t of e)
        try {
            if (_u(t)) return;
        } catch {}
    J(n, "unauthorized-domain");
}
function _u(n) {
    const e = ci(),
        { protocol: t, hostname: i } = new URL(e);
    if (n.startsWith("chrome-extension://")) {
        const o = new URL(n);
        return o.hostname === "" && i === "" ? t === "chrome-extension:" && n.replace("chrome-extension://", "") === e.replace("chrome-extension://", "") : t === "chrome-extension:" && o.hostname === i;
    }
    if (!fu.test(t)) return !1;
    if (du.test(n)) return i === n;
    const s = n.replace(/\./g, "\\.");
    return new RegExp("^(.+\\." + s + "|" + s + ")$", "i").test(i);
}
const gu = new Lt(3e4, 6e4);
function qs() {
    const n = Y().___jsl;
    if (n?.H) {
        for (const e of Object.keys(n.H)) if (((n.H[e].r = n.H[e].r || []), (n.H[e].L = n.H[e].L || []), (n.H[e].r = [...n.H[e].L]), n.CP)) for (let t = 0; t < n.CP.length; t++) n.CP[t] = null;
    }
}
function mu(n) {
    return new Promise((e, t) => {
        function i() {
            (qs(),
                gapi.load("gapi.iframes", {
                    callback: () => {
                        e(gapi.iframes.getContext());
                    },
                    ontimeout: () => {
                        (qs(), t(z(n, "network-request-failed")));
                    },
                    timeout: gu.get(),
                }));
        }
        if (Y().gapi?.iframes?.Iframe) e(gapi.iframes.getContext());
        else if (Y().gapi?.load) i();
        else {
            const s = hh("iframefcb");
            return (
                (Y()[s] = () => {
                    gapi.load ? i() : t(z(n, "network-request-failed"));
                }),
                fo(`${lh()}?onload=${s}`).catch((r) => t(r))
            );
        }
    }).catch((e) => {
        throw ((Xt = null), e);
    });
}
let Xt = null;
function yu(n) {
    return ((Xt = Xt || mu(n)), Xt);
}
const Eu = new Lt(5e3, 15e3),
    vu = "__/auth/iframe",
    Iu = "emulator/auth/iframe",
    wu = { style: { position: "absolute", top: "-100px", width: "1px", height: "1px" }, "aria-hidden": "true", tabindex: "-1" },
    Cu = new Map([
        ["identitytoolkit.googleapis.com", "p"],
        ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
        ["test-identitytoolkit.sandbox.googleapis.com", "t"],
    ]);
function Tu(n) {
    const e = n.config;
    g(e.authDomain, n, "auth-domain-config-required");
    const t = e.emulator ? Ai(e, Iu) : `https://${n.config.authDomain}/${vu}`,
        i = { apiKey: e.apiKey, appName: n.name, v: tt },
        s = Cu.get(n.config.apiHost);
    s && (i.eid = s);
    const r = n._getFrameworks();
    return (r.length && (i.fw = r.join(",")), `${t}?${et(i).slice(1)}`);
}
async function Su(n) {
    const e = await yu(n),
        t = Y().gapi;
    return (
        g(t, n, "internal-error"),
        e.open(
            { where: document.body, url: Tu(n), messageHandlersFilter: t.iframes.CROSS_ORIGIN_IFRAMES_FILTER, attributes: wu, dontclear: !0 },
            (i) =>
                new Promise(async (s, r) => {
                    await i.restyle({ setHideOnLeave: !1 });
                    const o = z(n, "network-request-failed"),
                        a = Y().setTimeout(() => {
                            r(o);
                        }, Eu.get());
                    function c() {
                        (Y().clearTimeout(a), s(i));
                    }
                    i.ping(c).then(c, () => {
                        r(o);
                    });
                }),
        )
    );
}
const bu = { location: "yes", resizable: "yes", statusbar: "yes", toolbar: "no" },
    Ru = 500,
    Pu = 600,
    Au = "_blank",
    ku = "http://localhost";
class js {
    constructor(e) {
        ((this.window = e), (this.associatedEvent = null));
    }
    close() {
        if (this.window)
            try {
                this.window.close();
            } catch {}
    }
}
function Nu(n, e, t, i = Ru, s = Pu) {
    const r = Math.max((window.screen.availHeight - s) / 2, 0).toString(),
        o = Math.max((window.screen.availWidth - i) / 2, 0).toString();
    let a = "";
    const c = { ...bu, width: i.toString(), height: s.toString(), top: r, left: o },
        l = F().toLowerCase();
    (t && (a = ro(l) ? Au : t), io(l) && ((e = e || ku), (c.scrollbars = "yes")));
    const h = Object.entries(c).reduce((d, [_, p]) => `${d}${_}=${p},`, "");
    if (eh(l) && a !== "_self") return (Ou(e || "", a), new js(null));
    const u = window.open(e || "", a, h);
    g(u, n, "popup-blocked");
    try {
        u.focus();
    } catch {}
    return new js(u);
}
function Ou(n, e) {
    const t = document.createElement("a");
    ((t.href = n), (t.target = e));
    const i = document.createEvent("MouseEvent");
    (i.initMouseEvent("click", !0, !0, window, 1, 0, 0, 0, 0, !1, !1, !1, !1, 1, null), t.dispatchEvent(i));
}
const Du = "__/auth/handler",
    Lu = "emulator/auth/handler",
    Mu = encodeURIComponent("fac");
async function zs(n, e, t, i, s, r) {
    (g(n.config.authDomain, n, "auth-domain-config-required"), g(n.config.apiKey, n, "invalid-api-key"));
    const o = { apiKey: n.config.apiKey, appName: n.name, authType: t, redirectUrl: i, v: tt, eventId: s };
    if (e instanceof go) {
        (e.setDefaultLanguage(n.languageCode), (o.providerId = e.providerId || ""), ti(e.getCustomParameters()) || (o.customParameters = JSON.stringify(e.getCustomParameters())));
        for (const [h, u] of Object.entries({})) o[h] = u;
    }
    if (e instanceof Mt) {
        const h = e.getScopes().filter((u) => u !== "");
        h.length > 0 && (o.scopes = h.join(","));
    }
    n.tenantId && (o.tid = n.tenantId);
    const a = o;
    for (const h of Object.keys(a)) a[h] === void 0 && delete a[h];
    const c = await n._getAppCheckToken(),
        l = c ? `#${Mu}=${encodeURIComponent(c)}` : "";
    return `${xu(n)}?${et(a).slice(1)}${l}`;
}
function xu({ config: n }) {
    return n.emulator ? Ai(n, Lu) : `https://${n.authDomain}/${Du}`;
}
const zn = "webStorageSupport";
class Fu {
    constructor() {
        ((this.eventManagers = {}), (this.iframes = {}), (this.originValidationPromises = {}), (this._redirectPersistence = wo), (this._completeRedirectFn = au), (this._overrideRedirectResult = su));
    }
    async _openPopup(e, t, i, s) {
        De(this.eventManagers[e._key()]?.manager, "_initialize() not called before _openPopup()");
        const r = await zs(e, t, i, ci(), s);
        return Nu(e, r, Mi());
    }
    async _openRedirect(e, t, i, s) {
        await this._originValidation(e);
        const r = await zs(e, t, i, ci(), s);
        return (Fh(r), new Promise(() => {}));
    }
    _initialize(e) {
        const t = e._key();
        if (this.eventManagers[t]) {
            const { manager: s, promise: r } = this.eventManagers[t];
            return s ? Promise.resolve(s) : (De(r, "If manager is not set, promise should be"), r);
        }
        const i = this.initAndGetManager(e);
        return (
            (this.eventManagers[t] = { promise: i }),
            i.catch(() => {
                delete this.eventManagers[t];
            }),
            i
        );
    }
    async initAndGetManager(e) {
        const t = await Su(e),
            i = new lu(e);
        return (t.register("authEvent", (s) => (g(s?.authEvent, e, "invalid-auth-event"), { status: i.onEvent(s.authEvent) ? "ACK" : "ERROR" }), gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER), (this.eventManagers[e._key()] = { manager: i }), (this.iframes[e._key()] = t), i);
    }
    _isIframeWebStorageSupported(e, t) {
        this.iframes[e._key()].send(
            zn,
            { type: zn },
            (s) => {
                const r = s?.[0]?.[zn];
                (r !== void 0 && t(!!r), J(e, "internal-error"));
            },
            gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
        );
    }
    _originValidation(e) {
        const t = e._key();
        return (this.originValidationPromises[t] || (this.originValidationPromises[t] = pu(e)), this.originValidationPromises[t]);
    }
    get _shouldInitProactively() {
        return ho() || so() || Oi();
    }
}
const Uu = Fu;
var Ks = "@firebase/auth",
    Ys = "1.13.13";
class Wu {
    constructor(e) {
        ((this.auth = e), (this.internalListeners = new Map()));
    }
    getUid() {
        return (this.assertAuthConfigured(), this.auth.currentUser?.uid || null);
    }
    async getToken(e) {
        return (this.assertAuthConfigured(), await this.auth._initializationPromise, this.auth.currentUser ? { accessToken: await this.auth.currentUser.getIdToken(e) } : null);
    }
    addAuthTokenListener(e) {
        if ((this.assertAuthConfigured(), this.internalListeners.has(e))) return;
        const t = this.auth.onIdTokenChanged((i) => {
            e(i?.stsTokenManager.accessToken || null);
        });
        (this.internalListeners.set(e, t), this.updateProactiveRefresh());
    }
    removeAuthTokenListener(e) {
        this.assertAuthConfigured();
        const t = this.internalListeners.get(e);
        t && (this.internalListeners.delete(e), t(), this.updateProactiveRefresh());
    }
    assertAuthConfigured() {
        g(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth");
    }
    updateProactiveRefresh() {
        this.internalListeners.size > 0 ? this.auth._startProactiveRefresh() : this.auth._stopProactiveRefresh();
    }
}
function Bu(n) {
    switch (n) {
        case "Node":
            return "node";
        case "ReactNative":
            return "rn";
        case "Worker":
            return "webworker";
        case "Cordova":
            return "cordova";
        case "WebExtension":
            return "web-extension";
        default:
            return;
    }
}
function Hu(n) {
    (Ke(
        new Oe(
            "auth",
            (e, { options: t }) => {
                const i = e.getProvider("app").getImmediate(),
                    s = e.getProvider("heartbeat"),
                    r = e.getProvider("app-check-internal"),
                    { apiKey: o, authDomain: a } = i.options;
                g(o && !o.includes(":"), "invalid-api-key", { appName: i.name });
                const c = { apiKey: o, authDomain: a, clientPlatform: n, apiHost: "identitytoolkit.googleapis.com", tokenApiHost: "securetoken.googleapis.com", apiScheme: "https", sdkClientVersion: uo(n) },
                    l = new oh(i, s, r, c);
                return (_h(l, t), l);
            },
            "PUBLIC",
        )
            .setInstantiationMode("EXPLICIT")
            .setInstanceCreatedCallback((e, t, i) => {
                e.getProvider("auth-internal").initialize();
            }),
    ),
        Ke(
            new Oe(
                "auth-internal",
                (e) => {
                    const t = nt(e.getProvider("auth").getImmediate());
                    return ((i) => new Wu(i))(t);
                },
                "PRIVATE",
            ).setInstantiationMode("EXPLICIT"),
        ),
        _e(Ks, Ys, Bu(n)),
        _e(Ks, Ys, "esm2020"));
}
function Vu() {
    return document.getElementsByTagName("head")?.[0] ?? document;
}
function $u(n) {
    return new Promise((e, t) => {
        const i = document.createElement("script");
        try {
            Ol(i, n);
        } catch (s) {
            t(s);
            return;
        }
        ((i.onload = e),
            (i.onerror = (s) => {
                const r = z("internal-error");
                ((r.customData = s), t(r));
            }),
            (i.type = "text/javascript"),
            (i.charset = "UTF-8"),
            Vu().appendChild(i));
    });
}
const Gu = 300,
    qu = Ur("authIdTokenMaxAge") || Gu;
let Qs = null;
const ju = (n) => async (e) => {
    const t = e && (await e.getIdTokenResult()),
        i = t && (new Date().getTime() - Date.parse(t.issuedAtTime)) / 1e3;
    if (i && i > qu) return;
    const s = t?.token;
    Qs !== s && ((Qs = s), await fetch(n, { method: s ? "POST" : "DELETE", headers: s ? { Authorization: `Bearer ${s}` } : {} }));
};
function h_(n = Gr()) {
    const e = Ri(n, "auth");
    if (e.isInitialized()) return e.getImmediate();
    const t = ph(n, { popupRedirectResolver: Uu, persistence: [Yh, Lh, wo] }),
        i = Ur("authTokenSyncURL");
    if (i && typeof isSecureContext == "boolean" && isSecureContext) {
        const r = new URL(i, location.origin);
        if (location.origin === r.origin) {
            const o = ju(r.toString());
            (Nh(t, o, () => o(t.currentUser)), kh(t, (a) => o(a)));
        }
    }
    const s = xr("auth");
    return (s && gh(t, `http://${s}`), t);
}
ah({ loadJS: $u, gapiScript: "https://apis.google.com/js/api.js", recaptchaV2Script: "https://www.google.com/recaptcha/api.js", recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render=" });
Hu("Browser");
var Js = {};
const Xs = "@firebase/database",
    Zs = "1.1.8";
let Ao = "";
function zu(n) {
    Ao = n;
}
class Ku {
    constructor(e) {
        ((this.domStorage_ = e), (this.prefix_ = "firebase:"));
    }
    set(e, t) {
        t == null ? this.domStorage_.removeItem(this.prefixedName_(e)) : this.domStorage_.setItem(this.prefixedName_(e), A(t));
    }
    get(e) {
        const t = this.domStorage_.getItem(this.prefixedName_(e));
        return t == null ? null : vt(t);
    }
    remove(e) {
        this.domStorage_.removeItem(this.prefixedName_(e));
    }
    prefixedName_(e) {
        return this.prefix_ + e;
    }
    toString() {
        return this.domStorage_.toString();
    }
}
class Yu {
    constructor() {
        ((this.cache_ = {}), (this.isInMemoryStorage = !0));
    }
    set(e, t) {
        t == null ? delete this.cache_[e] : (this.cache_[e] = t);
    }
    get(e) {
        return X(this.cache_, e) ? this.cache_[e] : null;
    }
    remove(e) {
        delete this.cache_[e];
    }
}
const ko = function (n) {
        try {
            if (typeof window < "u" && typeof window[n] < "u") {
                const e = window[n];
                return (e.setItem("firebase:sentinel", "cache"), e.removeItem("firebase:sentinel"), new Ku(e));
            }
        } catch {}
        return new Yu();
    },
    Pe = ko("localStorage"),
    Qu = ko("sessionStorage");
const je = new Si("@firebase/database"),
    Ju = (function () {
        let n = 1;
        return function () {
            return n++;
        };
    })(),
    No = function (n) {
        const e = Ec(n),
            t = new _c();
        t.update(e);
        const i = t.digest();
        return Ii.encodeByteArray(i);
    },
    Ut = function (...n) {
        let e = "";
        for (let t = 0; t < n.length; t++) {
            const i = n[t];
            (Array.isArray(i) || (i && typeof i == "object" && typeof i.length == "number") ? (e += Ut.apply(null, i)) : typeof i == "object" ? (e += A(i)) : (e += i), (e += " "));
        }
        return e;
    };
let _t = null,
    er = !0;
const Xu = function (n, e) {
        (f(!0, "Can't turn on custom loggers persistently."), (je.logLevel = C.VERBOSE), (_t = je.log.bind(je)));
    },
    M = function (...n) {
        if ((er === !0 && ((er = !1), _t === null && Qu.get("logging_enabled") === !0 && Xu()), _t)) {
            const e = Ut.apply(null, n);
            _t(e);
        }
    },
    Wt = function (n) {
        return function (...e) {
            M(n, ...e);
        };
    },
    hi = function (...n) {
        const e = "FIREBASE INTERNAL ERROR: " + Ut(...n);
        je.error(e);
    },
    se = function (...n) {
        const e = `FIREBASE FATAL ERROR: ${Ut(...n)}`;
        throw (je.error(e), new Error(e));
    },
    B = function (...n) {
        const e = "FIREBASE WARNING: " + Ut(...n);
        je.warn(e);
    },
    Zu = function () {
        typeof window < "u" && window.location && window.location.protocol && window.location.protocol.indexOf("https:") !== -1 && B("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().");
    },
    Fi = function (n) {
        return typeof n == "number" && (n !== n || n === Number.POSITIVE_INFINITY || n === Number.NEGATIVE_INFINITY);
    },
    ed = function (n) {
        if (document.readyState === "complete") n();
        else {
            let e = !1;
            const t = function () {
                if (!document.body) {
                    setTimeout(t, Math.floor(10));
                    return;
                }
                e || ((e = !0), n());
            };
            document.addEventListener
                ? (document.addEventListener("DOMContentLoaded", t, !1), window.addEventListener("load", t, !1))
                : document.attachEvent &&
                  (document.attachEvent("onreadystatechange", () => {
                      document.readyState === "complete" && t();
                  }),
                  window.attachEvent("onload", t));
        }
    },
    Me = "[MIN_NAME]",
    Ee = "[MAX_NAME]",
    st = function (n, e) {
        if (n === e) return 0;
        if (n === Me || e === Ee) return -1;
        if (e === Me || n === Ee) return 1;
        {
            const t = tr(n),
                i = tr(e);
            return t !== null ? (i !== null ? (t - i === 0 ? n.length - e.length : t - i) : -1) : i !== null ? 1 : n < e ? -1 : 1;
        }
    },
    td = function (n, e) {
        return n === e ? 0 : n < e ? -1 : 1;
    },
    at = function (n, e) {
        if (e && n in e) return e[n];
        throw new Error("Missing required key (" + n + ") in object: " + A(e));
    },
    Ui = function (n) {
        if (typeof n != "object" || n === null) return A(n);
        const e = [];
        for (const i in n) e.push(i);
        e.sort();
        let t = "{";
        for (let i = 0; i < e.length; i++) (i !== 0 && (t += ","), (t += A(e[i])), (t += ":"), (t += Ui(n[e[i]])));
        return ((t += "}"), t);
    },
    Oo = function (n, e) {
        const t = n.length;
        if (t <= e) return [n];
        const i = [];
        for (let s = 0; s < t; s += e) s + e > t ? i.push(n.substring(s, t)) : i.push(n.substring(s, s + e));
        return i;
    };
function W(n, e) {
    for (const t in n) n.hasOwnProperty(t) && e(t, n[t]);
}
const Do = function (n) {
        f(!Fi(n), "Invalid JSON number");
        const e = 11,
            t = 52,
            i = (1 << (e - 1)) - 1;
        let s, r, o, a, c;
        n === 0
            ? ((r = 0), (o = 0), (s = 1 / n === -1 / 0 ? 1 : 0))
            : ((s = n < 0), (n = Math.abs(n)), n >= Math.pow(2, 1 - i) ? ((a = Math.min(Math.floor(Math.log(n) / Math.LN2), i)), (r = a + i), (o = Math.round(n * Math.pow(2, t - a) - Math.pow(2, t)))) : ((r = 0), (o = Math.round(n / Math.pow(2, 1 - i - t)))));
        const l = [];
        for (c = t; c; c -= 1) (l.push(o % 2 ? 1 : 0), (o = Math.floor(o / 2)));
        for (c = e; c; c -= 1) (l.push(r % 2 ? 1 : 0), (r = Math.floor(r / 2)));
        (l.push(s ? 1 : 0), l.reverse());
        const h = l.join("");
        let u = "";
        for (c = 0; c < 64; c += 8) {
            let d = parseInt(h.substr(c, 8), 2).toString(16);
            (d.length === 1 && (d = "0" + d), (u = u + d));
        }
        return u.toLowerCase();
    },
    nd = function () {
        return !!(typeof window == "object" && window.chrome && window.chrome.extension && !/^chrome/.test(window.location.href));
    },
    id = function () {
        return typeof Windows == "object" && typeof Windows.UI == "object";
    },
    sd = new RegExp("^-?(0*)\\d{1,10}$"),
    rd = -2147483648,
    od = 2147483647,
    tr = function (n) {
        if (sd.test(n)) {
            const e = Number(n);
            if (e >= rd && e <= od) return e;
        }
        return null;
    },
    Bt = function (n) {
        try {
            n();
        } catch (e) {
            setTimeout(() => {
                const t = e.stack || "";
                throw (B("Exception was thrown by user callback.", t), e);
            }, Math.floor(0));
        }
    },
    ad = function () {
        return ((typeof window == "object" && window.navigator && window.navigator.userAgent) || "").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i) >= 0;
    },
    gt = function (n, e) {
        const t = setTimeout(n, e);
        return (typeof t == "number" && typeof Deno < "u" && Deno.unrefTimer ? Deno.unrefTimer(t) : typeof t == "object" && t.unref && t.unref(), t);
    };
class cd {
    constructor(e, t) {
        ((this.appCheckProvider = t), (this.appName = e.name), $(e) && e.settings.appCheckToken && (this.serverAppAppCheckToken = e.settings.appCheckToken), (this.appCheck = t?.getImmediate({ optional: !0 })), this.appCheck || t?.get().then((i) => (this.appCheck = i)));
    }
    getToken(e) {
        if (this.serverAppAppCheckToken) {
            if (e) throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");
            return Promise.resolve({ token: this.serverAppAppCheckToken });
        }
        return this.appCheck
            ? this.appCheck.getToken(e)
            : new Promise((t, i) => {
                  setTimeout(() => {
                      this.appCheck ? this.getToken(e).then(t, i) : t(null);
                  }, 0);
              });
    }
    addTokenChangeListener(e) {
        this.appCheckProvider?.get().then((t) => t.addTokenListener(e));
    }
    notifyForInvalidToken() {
        B(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`);
    }
}
class ld {
    constructor(e, t, i) {
        ((this.appName_ = e), (this.firebaseOptions_ = t), (this.authProvider_ = i), (this.auth_ = null), (this.auth_ = i.getImmediate({ optional: !0 })), this.auth_ || i.onInit((s) => (this.auth_ = s)));
    }
    getToken(e) {
        return this.auth_
            ? this.auth_.getToken(e).catch((t) => (t && t.code === "auth/token-not-initialized" ? (M("Got auth/token-not-initialized error.  Treating as null token."), null) : Promise.reject(t)))
            : new Promise((t, i) => {
                  setTimeout(() => {
                      this.auth_ ? this.getToken(e).then(t, i) : t(null);
                  }, 0);
              });
    }
    addTokenChangeListener(e) {
        this.auth_ ? this.auth_.addAuthTokenListener(e) : this.authProvider_.get().then((t) => t.addAuthTokenListener(e));
    }
    removeTokenChangeListener(e) {
        this.authProvider_.get().then((t) => t.removeAuthTokenListener(e));
    }
    notifyForInvalidToken() {
        let e = 'Provided authentication credentials for the app named "' + this.appName_ + '" are invalid. This usually indicates your app was not initialized correctly. ';
        ("credential" in this.firebaseOptions_
            ? (e += 'Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.')
            : "serviceAccount" in this.firebaseOptions_
              ? (e += 'Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.')
              : (e += 'Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.'),
            B(e));
    }
}
class Zt {
    constructor(e) {
        this.accessToken = e;
    }
    getToken(e) {
        return Promise.resolve({ accessToken: this.accessToken });
    }
    addTokenChangeListener(e) {
        e(this.accessToken);
    }
    removeTokenChangeListener(e) {}
    notifyForInvalidToken() {}
}
Zt.OWNER = "owner";
const Wi = "5",
    Lo = "v",
    Mo = "s",
    xo = "r",
    Fo = "f",
    Uo = /(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,
    Wo = "ls",
    Bo = "p",
    ui = "ac",
    Ho = "websocket",
    Vo = "long_polling";
class $o {
    constructor(e, t, i, s, r = !1, o = "", a = !1, c = !1, l = null) {
        ((this.secure = t),
            (this.namespace = i),
            (this.webSocketOnly = s),
            (this.nodeAdmin = r),
            (this.persistenceKey = o),
            (this.includeNamespaceInQueryParams = a),
            (this.isUsingEmulator = c),
            (this.emulatorOptions = l),
            (this._host = e.toLowerCase()),
            (this._domain = this._host.substr(this._host.indexOf(".") + 1)),
            (this.internalHost = Pe.get("host:" + e) || this._host));
    }
    isCacheableHost() {
        return this.internalHost.substr(0, 2) === "s-";
    }
    isCustomHost() {
        return this._domain !== "firebaseio.com" && this._domain !== "firebaseio-demo.com";
    }
    get host() {
        return this._host;
    }
    set host(e) {
        e !== this.internalHost && ((this.internalHost = e), this.isCacheableHost() && Pe.set("host:" + this._host, this.internalHost));
    }
    toString() {
        let e = this.toURLString();
        return (this.persistenceKey && (e += "<" + this.persistenceKey + ">"), e);
    }
    toURLString() {
        const e = this.secure ? "https://" : "http://",
            t = this.includeNamespaceInQueryParams ? `?ns=${this.namespace}` : "";
        return `${e}${this.host}/${t}`;
    }
}
function hd(n) {
    return n.host !== n.internalHost || n.isCustomHost() || n.includeNamespaceInQueryParams;
}
function Go(n, e, t) {
    (f(typeof e == "string", "typeof type must == string"), f(typeof t == "object", "typeof params must == object"));
    let i;
    if (e === Ho) i = (n.secure ? "wss://" : "ws://") + n.internalHost + "/.ws?";
    else if (e === Vo) i = (n.secure ? "https://" : "http://") + n.internalHost + "/.lp?";
    else throw new Error("Unknown connection type: " + e);
    hd(n) && (t.ns = n.namespace);
    const s = [];
    return (
        W(t, (r, o) => {
            s.push(r + "=" + o);
        }),
        i + s.join("&")
    );
}
class ud {
    constructor() {
        this.counters_ = {};
    }
    incrementCounter(e, t = 1) {
        (X(this.counters_, e) || (this.counters_[e] = 0), (this.counters_[e] += t));
    }
    get() {
        return za(this.counters_);
    }
}
const Kn = {},
    Yn = {};
function Bi(n) {
    const e = n.toString();
    return (Kn[e] || (Kn[e] = new ud()), Kn[e]);
}
function dd(n, e) {
    const t = n.toString();
    return (Yn[t] || (Yn[t] = e()), Yn[t]);
}
class fd {
    constructor(e) {
        ((this.onMessage_ = e), (this.pendingResponses = []), (this.currentResponseNum = 0), (this.closeAfterResponse = -1), (this.onClose = null));
    }
    closeAfter(e, t) {
        ((this.closeAfterResponse = e), (this.onClose = t), this.closeAfterResponse < this.currentResponseNum && (this.onClose(), (this.onClose = null)));
    }
    handleResponse(e, t) {
        for (this.pendingResponses[e] = t; this.pendingResponses[this.currentResponseNum]; ) {
            const i = this.pendingResponses[this.currentResponseNum];
            delete this.pendingResponses[this.currentResponseNum];
            for (let s = 0; s < i.length; ++s)
                i[s] &&
                    Bt(() => {
                        this.onMessage_(i[s]);
                    });
            if (this.currentResponseNum === this.closeAfterResponse) {
                this.onClose && (this.onClose(), (this.onClose = null));
                break;
            }
            this.currentResponseNum++;
        }
    }
}
const nr = "start",
    pd = "close",
    _d = "pLPCommand",
    gd = "pRTLPCB",
    qo = "id",
    jo = "pw",
    zo = "ser",
    md = "cb",
    yd = "seg",
    Ed = "ts",
    vd = "d",
    Id = "dframe",
    Ko = 1870,
    Yo = 30,
    wd = Ko - Yo,
    Cd = 25e3,
    Td = 3e4;
class He {
    constructor(e, t, i, s, r, o, a) {
        ((this.connId = e),
            (this.repoInfo = t),
            (this.applicationId = i),
            (this.appCheckToken = s),
            (this.authToken = r),
            (this.transportSessionId = o),
            (this.lastSessionId = a),
            (this.bytesSent = 0),
            (this.bytesReceived = 0),
            (this.everConnected_ = !1),
            (this.log_ = Wt(e)),
            (this.stats_ = Bi(t)),
            (this.urlFn = (c) => (this.appCheckToken && (c[ui] = this.appCheckToken), Go(t, Vo, c))));
    }
    open(e, t) {
        ((this.curSegmentNum = 0),
            (this.onDisconnect_ = t),
            (this.myPacketOrderer = new fd(e)),
            (this.isClosed_ = !1),
            (this.connectTimeoutTimer_ = setTimeout(() => {
                (this.log_("Timed out trying to connect."), this.onClosed_(), (this.connectTimeoutTimer_ = null));
            }, Math.floor(Td))),
            ed(() => {
                if (this.isClosed_) return;
                this.scriptTagHolder = new Hi(
                    (...r) => {
                        const [o, a, c, l, h] = r;
                        if ((this.incrementIncomingBytes_(r), !!this.scriptTagHolder))
                            if ((this.connectTimeoutTimer_ && (clearTimeout(this.connectTimeoutTimer_), (this.connectTimeoutTimer_ = null)), (this.everConnected_ = !0), o === nr)) ((this.id = a), (this.password = c));
                            else if (o === pd)
                                a
                                    ? ((this.scriptTagHolder.sendNewPolls = !1),
                                      this.myPacketOrderer.closeAfter(a, () => {
                                          this.onClosed_();
                                      }))
                                    : this.onClosed_();
                            else throw new Error("Unrecognized command received: " + o);
                    },
                    (...r) => {
                        const [o, a] = r;
                        (this.incrementIncomingBytes_(r), this.myPacketOrderer.handleResponse(o, a));
                    },
                    () => {
                        this.onClosed_();
                    },
                    this.urlFn,
                );
                const i = {};
                ((i[nr] = "t"),
                    (i[zo] = Math.floor(Math.random() * 1e8)),
                    this.scriptTagHolder.uniqueCallbackIdentifier && (i[md] = this.scriptTagHolder.uniqueCallbackIdentifier),
                    (i[Lo] = Wi),
                    this.transportSessionId && (i[Mo] = this.transportSessionId),
                    this.lastSessionId && (i[Wo] = this.lastSessionId),
                    this.applicationId && (i[Bo] = this.applicationId),
                    this.appCheckToken && (i[ui] = this.appCheckToken),
                    typeof location < "u" && location.hostname && Uo.test(location.hostname) && (i[xo] = Fo));
                const s = this.urlFn(i);
                (this.log_("Connecting via long-poll to " + s), this.scriptTagHolder.addTag(s, () => {}));
            }));
    }
    start() {
        (this.scriptTagHolder.startLongPoll(this.id, this.password), this.addDisconnectPingFrame(this.id, this.password));
    }
    static forceAllow() {
        He.forceAllow_ = !0;
    }
    static forceDisallow() {
        He.forceDisallow_ = !0;
    }
    static isAvailable() {
        return He.forceAllow_ ? !0 : !He.forceDisallow_ && typeof document < "u" && document.createElement != null && !nd() && !id();
    }
    markConnectionHealthy() {}
    shutdown_() {
        ((this.isClosed_ = !0),
            this.scriptTagHolder && (this.scriptTagHolder.close(), (this.scriptTagHolder = null)),
            this.myDisconnFrame && (document.body.removeChild(this.myDisconnFrame), (this.myDisconnFrame = null)),
            this.connectTimeoutTimer_ && (clearTimeout(this.connectTimeoutTimer_), (this.connectTimeoutTimer_ = null)));
    }
    onClosed_() {
        this.isClosed_ || (this.log_("Longpoll is closing itself"), this.shutdown_(), this.onDisconnect_ && (this.onDisconnect_(this.everConnected_), (this.onDisconnect_ = null)));
    }
    close() {
        this.isClosed_ || (this.log_("Longpoll is being closed."), this.shutdown_());
    }
    send(e) {
        const t = A(e);
        ((this.bytesSent += t.length), this.stats_.incrementCounter("bytes_sent", t.length));
        const i = Lr(t),
            s = Oo(i, wd);
        for (let r = 0; r < s.length; r++) (this.scriptTagHolder.enqueueSegment(this.curSegmentNum, s.length, s[r]), this.curSegmentNum++);
    }
    addDisconnectPingFrame(e, t) {
        this.myDisconnFrame = document.createElement("iframe");
        const i = {};
        ((i[Id] = "t"), (i[qo] = e), (i[jo] = t), (this.myDisconnFrame.src = this.urlFn(i)), (this.myDisconnFrame.style.display = "none"), document.body.appendChild(this.myDisconnFrame));
    }
    incrementIncomingBytes_(e) {
        const t = A(e).length;
        ((this.bytesReceived += t), this.stats_.incrementCounter("bytes_received", t));
    }
}
class Hi {
    constructor(e, t, i, s) {
        ((this.onDisconnect = i), (this.urlFn = s), (this.outstandingRequests = new Set()), (this.pendingSegs = []), (this.currentSerial = Math.floor(Math.random() * 1e8)), (this.sendNewPolls = !0));
        {
            ((this.uniqueCallbackIdentifier = Ju()), (window[_d + this.uniqueCallbackIdentifier] = e), (window[gd + this.uniqueCallbackIdentifier] = t), (this.myIFrame = Hi.createIFrame_()));
            let r = "";
            this.myIFrame.src && this.myIFrame.src.substr(0, 11) === "javascript:" && (r = '<script>document.domain="' + document.domain + '";<\/script>');
            const o = "<html><body>" + r + "</body></html>";
            try {
                (this.myIFrame.doc.open(), this.myIFrame.doc.write(o), this.myIFrame.doc.close());
            } catch (a) {
                (M("frame writing exception"), a.stack && M(a.stack), M(a));
            }
        }
    }
    static createIFrame_() {
        const e = document.createElement("iframe");
        if (((e.style.display = "none"), document.body)) {
            document.body.appendChild(e);
            try {
                e.contentWindow.document || M("No IE domain setting required");
            } catch {
                const i = document.domain;
                e.src = "javascript:void((function(){document.open();document.domain='" + i + "';document.close();})())";
            }
        } else throw "Document body has not initialized. Wait to initialize Firebase until after the document is ready.";
        return (e.contentDocument ? (e.doc = e.contentDocument) : e.contentWindow ? (e.doc = e.contentWindow.document) : e.document && (e.doc = e.document), e);
    }
    close() {
        ((this.alive = !1),
            this.myIFrame &&
                ((this.myIFrame.doc.body.textContent = ""),
                setTimeout(() => {
                    this.myIFrame !== null && (document.body.removeChild(this.myIFrame), (this.myIFrame = null));
                }, Math.floor(0))));
        const e = this.onDisconnect;
        e && ((this.onDisconnect = null), e());
    }
    startLongPoll(e, t) {
        for (this.myID = e, this.myPW = t, this.alive = !0; this.newRequest_(); );
    }
    newRequest_() {
        if (this.alive && this.sendNewPolls && this.outstandingRequests.size < (this.pendingSegs.length > 0 ? 2 : 1)) {
            this.currentSerial++;
            const e = {};
            ((e[qo] = this.myID), (e[jo] = this.myPW), (e[zo] = this.currentSerial));
            let t = this.urlFn(e),
                i = "",
                s = 0;
            for (; this.pendingSegs.length > 0 && this.pendingSegs[0].d.length + Yo + i.length <= Ko; ) {
                const o = this.pendingSegs.shift();
                ((i = i + "&" + yd + s + "=" + o.seg + "&" + Ed + s + "=" + o.ts + "&" + vd + s + "=" + o.d), s++);
            }
            return ((t = t + i), this.addLongPollTag_(t, this.currentSerial), !0);
        } else return !1;
    }
    enqueueSegment(e, t, i) {
        (this.pendingSegs.push({ seg: e, ts: t, d: i }), this.alive && this.newRequest_());
    }
    addLongPollTag_(e, t) {
        this.outstandingRequests.add(t);
        const i = () => {
                (this.outstandingRequests.delete(t), this.newRequest_());
            },
            s = setTimeout(i, Math.floor(Cd)),
            r = () => {
                (clearTimeout(s), i());
            };
        this.addTag(e, r);
    }
    addTag(e, t) {
        setTimeout(() => {
            try {
                if (!this.sendNewPolls) return;
                const i = this.myIFrame.doc.createElement("script");
                ((i.type = "text/javascript"),
                    (i.async = !0),
                    (i.src = e),
                    (i.onload = i.onreadystatechange =
                        function () {
                            const s = i.readyState;
                            (!s || s === "loaded" || s === "complete") && ((i.onload = i.onreadystatechange = null), i.parentNode && i.parentNode.removeChild(i), t());
                        }),
                    (i.onerror = () => {
                        (M("Long-poll script failed to load: " + e), (this.sendNewPolls = !1), this.close());
                    }),
                    this.myIFrame.doc.body.appendChild(i));
            } catch {}
        }, Math.floor(1));
    }
}
const Sd = 16384,
    bd = 45e3;
let dn = null;
typeof MozWebSocket < "u" ? (dn = MozWebSocket) : typeof WebSocket < "u" && (dn = WebSocket);
class G {
    constructor(e, t, i, s, r, o, a) {
        ((this.connId = e),
            (this.applicationId = i),
            (this.appCheckToken = s),
            (this.authToken = r),
            (this.keepaliveTimer = null),
            (this.frames = null),
            (this.totalFrames = 0),
            (this.bytesSent = 0),
            (this.bytesReceived = 0),
            (this.log_ = Wt(this.connId)),
            (this.stats_ = Bi(t)),
            (this.connURL = G.connectionURL_(t, o, a, s, i)),
            (this.nodeAdmin = t.nodeAdmin));
    }
    static connectionURL_(e, t, i, s, r) {
        const o = {};
        return ((o[Lo] = Wi), typeof location < "u" && location.hostname && Uo.test(location.hostname) && (o[xo] = Fo), t && (o[Mo] = t), i && (o[Wo] = i), s && (o[ui] = s), r && (o[Bo] = r), Go(e, Ho, o));
    }
    open(e, t) {
        ((this.onDisconnect = t), (this.onMessage = e), this.log_("Websocket connecting to " + this.connURL), (this.everConnected_ = !1), Pe.set("previous_websocket_failure", !0));
        try {
            let i;
            (cc(), (this.mySock = new dn(this.connURL, [], i)));
        } catch (i) {
            this.log_("Error instantiating WebSocket.");
            const s = i.message || i.data;
            (s && this.log_(s), this.onClosed_());
            return;
        }
        ((this.mySock.onopen = () => {
            (this.log_("Websocket connected."), (this.everConnected_ = !0));
        }),
            (this.mySock.onclose = () => {
                (this.log_("Websocket connection was disconnected."), (this.mySock = null), this.onClosed_());
            }),
            (this.mySock.onmessage = (i) => {
                this.handleIncomingFrame(i);
            }),
            (this.mySock.onerror = (i) => {
                this.log_("WebSocket error.  Closing connection.");
                const s = i.message || i.data;
                (s && this.log_(s), this.onClosed_());
            }));
    }
    start() {}
    static forceDisallow() {
        G.forceDisallow_ = !0;
    }
    static isAvailable() {
        let e = !1;
        if (typeof navigator < "u" && navigator.userAgent) {
            const t = /Android ([0-9]{0,}\.[0-9]{0,})/,
                i = navigator.userAgent.match(t);
            i && i.length > 1 && parseFloat(i[1]) < 4.4 && (e = !0);
        }
        return !e && dn !== null && !G.forceDisallow_;
    }
    static previouslyFailed() {
        return Pe.isInMemoryStorage || Pe.get("previous_websocket_failure") === !0;
    }
    markConnectionHealthy() {
        Pe.remove("previous_websocket_failure");
    }
    appendFrame_(e) {
        if ((this.frames.push(e), this.frames.length === this.totalFrames)) {
            const t = this.frames.join("");
            this.frames = null;
            const i = vt(t);
            this.onMessage(i);
        }
    }
    handleNewFrameCount_(e) {
        ((this.totalFrames = e), (this.frames = []));
    }
    extractFrameCount_(e) {
        if ((f(this.frames === null, "We already have a frame buffer"), e.length <= 6)) {
            const t = Number(e);
            if (!isNaN(t)) return (this.handleNewFrameCount_(t), null);
        }
        return (this.handleNewFrameCount_(1), e);
    }
    handleIncomingFrame(e) {
        if (this.mySock === null) return;
        const t = e.data;
        if (((this.bytesReceived += t.length), this.stats_.incrementCounter("bytes_received", t.length), this.resetKeepAlive(), this.frames !== null)) this.appendFrame_(t);
        else {
            const i = this.extractFrameCount_(t);
            i !== null && this.appendFrame_(i);
        }
    }
    send(e) {
        this.resetKeepAlive();
        const t = A(e);
        ((this.bytesSent += t.length), this.stats_.incrementCounter("bytes_sent", t.length));
        const i = Oo(t, Sd);
        i.length > 1 && this.sendString_(String(i.length));
        for (let s = 0; s < i.length; s++) this.sendString_(i[s]);
    }
    shutdown_() {
        ((this.isClosed_ = !0), this.keepaliveTimer && (clearInterval(this.keepaliveTimer), (this.keepaliveTimer = null)), this.mySock && (this.mySock.close(), (this.mySock = null)));
    }
    onClosed_() {
        this.isClosed_ || (this.log_("WebSocket is closing itself"), this.shutdown_(), this.onDisconnect && (this.onDisconnect(this.everConnected_), (this.onDisconnect = null)));
    }
    close() {
        this.isClosed_ || (this.log_("WebSocket is being closed"), this.shutdown_());
    }
    resetKeepAlive() {
        (clearInterval(this.keepaliveTimer),
            (this.keepaliveTimer = setInterval(() => {
                (this.mySock && this.sendString_("0"), this.resetKeepAlive());
            }, Math.floor(bd))));
    }
    sendString_(e) {
        try {
            this.mySock.send(e);
        } catch (t) {
            (this.log_("Exception thrown from WebSocket.send():", t.message || t.data, "Closing connection."), setTimeout(this.onClosed_.bind(this), 0));
        }
    }
}
G.responsesRequiredToBeHealthy = 2;
G.healthyTimeout = 3e4;
class Tt {
    static get ALL_TRANSPORTS() {
        return [He, G];
    }
    static get IS_TRANSPORT_INITIALIZED() {
        return this.globalTransportInitialized_;
    }
    constructor(e) {
        this.initTransports_(e);
    }
    initTransports_(e) {
        const t = G && G.isAvailable();
        let i = t && !G.previouslyFailed();
        if ((e.webSocketOnly && (t || B("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."), (i = !0)), i)) this.transports_ = [G];
        else {
            const s = (this.transports_ = []);
            for (const r of Tt.ALL_TRANSPORTS) r && r.isAvailable() && s.push(r);
            Tt.globalTransportInitialized_ = !0;
        }
    }
    initialTransport() {
        if (this.transports_.length > 0) return this.transports_[0];
        throw new Error("No transports available");
    }
    upgradeTransport() {
        return this.transports_.length > 1 ? this.transports_[1] : null;
    }
}
Tt.globalTransportInitialized_ = !1;
const Rd = 6e4,
    Pd = 5e3,
    Ad = 10 * 1024,
    kd = 100 * 1024,
    Qn = "t",
    ir = "d",
    Nd = "s",
    sr = "r",
    Od = "e",
    rr = "o",
    or = "a",
    ar = "n",
    cr = "p",
    Dd = "h";
class Ld {
    constructor(e, t, i, s, r, o, a, c, l, h) {
        ((this.id = e),
            (this.repoInfo_ = t),
            (this.applicationId_ = i),
            (this.appCheckToken_ = s),
            (this.authToken_ = r),
            (this.onMessage_ = o),
            (this.onReady_ = a),
            (this.onDisconnect_ = c),
            (this.onKill_ = l),
            (this.lastSessionId = h),
            (this.connectionCount = 0),
            (this.pendingDataMessages = []),
            (this.state_ = 0),
            (this.log_ = Wt("c:" + this.id + ":")),
            (this.transportManager_ = new Tt(t)),
            this.log_("Connection created"),
            this.start_());
    }
    start_() {
        const e = this.transportManager_.initialTransport();
        ((this.conn_ = new e(this.nextTransportId_(), this.repoInfo_, this.applicationId_, this.appCheckToken_, this.authToken_, null, this.lastSessionId)), (this.primaryResponsesRequired_ = e.responsesRequiredToBeHealthy || 0));
        const t = this.connReceiver_(this.conn_),
            i = this.disconnReceiver_(this.conn_);
        ((this.tx_ = this.conn_),
            (this.rx_ = this.conn_),
            (this.secondaryConn_ = null),
            (this.isHealthy_ = !1),
            setTimeout(() => {
                this.conn_ && this.conn_.open(t, i);
            }, Math.floor(0)));
        const s = e.healthyTimeout || 0;
        s > 0 &&
            (this.healthyTimeout_ = gt(() => {
                ((this.healthyTimeout_ = null),
                    this.isHealthy_ ||
                        (this.conn_ && this.conn_.bytesReceived > kd
                            ? (this.log_("Connection exceeded healthy timeout but has received " + this.conn_.bytesReceived + " bytes.  Marking connection healthy."), (this.isHealthy_ = !0), this.conn_.markConnectionHealthy())
                            : this.conn_ && this.conn_.bytesSent > Ad
                              ? this.log_("Connection exceeded healthy timeout but has sent " + this.conn_.bytesSent + " bytes.  Leaving connection alive.")
                              : (this.log_("Closing unhealthy connection after timeout."), this.close())));
            }, Math.floor(s)));
    }
    nextTransportId_() {
        return "c:" + this.id + ":" + this.connectionCount++;
    }
    disconnReceiver_(e) {
        return (t) => {
            e === this.conn_ ? this.onConnectionLost_(t) : e === this.secondaryConn_ ? (this.log_("Secondary connection lost."), this.onSecondaryConnectionLost_()) : this.log_("closing an old connection");
        };
    }
    connReceiver_(e) {
        return (t) => {
            this.state_ !== 2 && (e === this.rx_ ? this.onPrimaryMessageReceived_(t) : e === this.secondaryConn_ ? this.onSecondaryMessageReceived_(t) : this.log_("message on old connection"));
        };
    }
    sendRequest(e) {
        const t = { t: "d", d: e };
        this.sendData_(t);
    }
    tryCleanupConnection() {
        this.tx_ === this.secondaryConn_ && this.rx_ === this.secondaryConn_ && (this.log_("cleaning up and promoting a connection: " + this.secondaryConn_.connId), (this.conn_ = this.secondaryConn_), (this.secondaryConn_ = null));
    }
    onSecondaryControl_(e) {
        if (Qn in e) {
            const t = e[Qn];
            t === or
                ? this.upgradeIfSecondaryHealthy_()
                : t === sr
                  ? (this.log_("Got a reset on secondary, closing it"), this.secondaryConn_.close(), (this.tx_ === this.secondaryConn_ || this.rx_ === this.secondaryConn_) && this.close())
                  : t === rr && (this.log_("got pong on secondary."), this.secondaryResponsesRequired_--, this.upgradeIfSecondaryHealthy_());
        }
    }
    onSecondaryMessageReceived_(e) {
        const t = at("t", e),
            i = at("d", e);
        if (t === "c") this.onSecondaryControl_(i);
        else if (t === "d") this.pendingDataMessages.push(i);
        else throw new Error("Unknown protocol layer: " + t);
    }
    upgradeIfSecondaryHealthy_() {
        this.secondaryResponsesRequired_ <= 0 ? (this.log_("Secondary connection is healthy."), (this.isHealthy_ = !0), this.secondaryConn_.markConnectionHealthy(), this.proceedWithUpgrade_()) : (this.log_("sending ping on secondary."), this.secondaryConn_.send({ t: "c", d: { t: cr, d: {} } }));
    }
    proceedWithUpgrade_() {
        (this.secondaryConn_.start(),
            this.log_("sending client ack on secondary"),
            this.secondaryConn_.send({ t: "c", d: { t: or, d: {} } }),
            this.log_("Ending transmission on primary"),
            this.conn_.send({ t: "c", d: { t: ar, d: {} } }),
            (this.tx_ = this.secondaryConn_),
            this.tryCleanupConnection());
    }
    onPrimaryMessageReceived_(e) {
        const t = at("t", e),
            i = at("d", e);
        t === "c" ? this.onControl_(i) : t === "d" && this.onDataMessage_(i);
    }
    onDataMessage_(e) {
        (this.onPrimaryResponse_(), this.onMessage_(e));
    }
    onPrimaryResponse_() {
        this.isHealthy_ || (this.primaryResponsesRequired_--, this.primaryResponsesRequired_ <= 0 && (this.log_("Primary connection is healthy."), (this.isHealthy_ = !0), this.conn_.markConnectionHealthy()));
    }
    onControl_(e) {
        const t = at(Qn, e);
        if (ir in e) {
            const i = e[ir];
            if (t === Dd) {
                const s = { ...i };
                (this.repoInfo_.isUsingEmulator && (s.h = this.repoInfo_.host), this.onHandshake_(s));
            } else if (t === ar) {
                (this.log_("recvd end transmission on primary"), (this.rx_ = this.secondaryConn_));
                for (let s = 0; s < this.pendingDataMessages.length; ++s) this.onDataMessage_(this.pendingDataMessages[s]);
                ((this.pendingDataMessages = []), this.tryCleanupConnection());
            } else t === Nd ? this.onConnectionShutdown_(i) : t === sr ? this.onReset_(i) : t === Od ? hi("Server Error: " + i) : t === rr ? (this.log_("got pong on primary."), this.onPrimaryResponse_(), this.sendPingOnPrimaryIfNecessary_()) : hi("Unknown control packet command: " + t);
        }
    }
    onHandshake_(e) {
        const t = e.ts,
            i = e.v,
            s = e.h;
        ((this.sessionId = e.s), (this.repoInfo_.host = s), this.state_ === 0 && (this.conn_.start(), this.onConnectionEstablished_(this.conn_, t), Wi !== i && B("Protocol version mismatch detected"), this.tryStartUpgrade_()));
    }
    tryStartUpgrade_() {
        const e = this.transportManager_.upgradeTransport();
        e && this.startUpgrade_(e);
    }
    startUpgrade_(e) {
        ((this.secondaryConn_ = new e(this.nextTransportId_(), this.repoInfo_, this.applicationId_, this.appCheckToken_, this.authToken_, this.sessionId)), (this.secondaryResponsesRequired_ = e.responsesRequiredToBeHealthy || 0));
        const t = this.connReceiver_(this.secondaryConn_),
            i = this.disconnReceiver_(this.secondaryConn_);
        (this.secondaryConn_.open(t, i),
            gt(() => {
                this.secondaryConn_ && (this.log_("Timed out trying to upgrade."), this.secondaryConn_.close());
            }, Math.floor(Rd)));
    }
    onReset_(e) {
        (this.log_("Reset packet received.  New host: " + e), (this.repoInfo_.host = e), this.state_ === 1 ? this.close() : (this.closeConnections_(), this.start_()));
    }
    onConnectionEstablished_(e, t) {
        (this.log_("Realtime connection established."),
            (this.conn_ = e),
            (this.state_ = 1),
            this.onReady_ && (this.onReady_(t, this.sessionId), (this.onReady_ = null)),
            this.primaryResponsesRequired_ === 0
                ? (this.log_("Primary connection is healthy."), (this.isHealthy_ = !0))
                : gt(() => {
                      this.sendPingOnPrimaryIfNecessary_();
                  }, Math.floor(Pd)));
    }
    sendPingOnPrimaryIfNecessary_() {
        !this.isHealthy_ && this.state_ === 1 && (this.log_("sending ping on primary."), this.sendData_({ t: "c", d: { t: cr, d: {} } }));
    }
    onSecondaryConnectionLost_() {
        const e = this.secondaryConn_;
        ((this.secondaryConn_ = null), (this.tx_ === e || this.rx_ === e) && this.close());
    }
    onConnectionLost_(e) {
        ((this.conn_ = null),
            !e && this.state_ === 0 ? (this.log_("Realtime connection failed."), this.repoInfo_.isCacheableHost() && (Pe.remove("host:" + this.repoInfo_.host), (this.repoInfo_.internalHost = this.repoInfo_.host))) : this.state_ === 1 && this.log_("Realtime connection lost."),
            this.close());
    }
    onConnectionShutdown_(e) {
        (this.log_("Connection shutdown command received. Shutting down..."), this.onKill_ && (this.onKill_(e), (this.onKill_ = null)), (this.onDisconnect_ = null), this.close());
    }
    sendData_(e) {
        if (this.state_ !== 1) throw "Connection is not connected";
        this.tx_.send(e);
    }
    close() {
        this.state_ !== 2 && (this.log_("Closing realtime connection."), (this.state_ = 2), this.closeConnections_(), this.onDisconnect_ && (this.onDisconnect_(), (this.onDisconnect_ = null)));
    }
    closeConnections_() {
        (this.log_("Shutting down all connections"), this.conn_ && (this.conn_.close(), (this.conn_ = null)), this.secondaryConn_ && (this.secondaryConn_.close(), (this.secondaryConn_ = null)), this.healthyTimeout_ && (clearTimeout(this.healthyTimeout_), (this.healthyTimeout_ = null)));
    }
}
class Qo {
    put(e, t, i, s) {}
    merge(e, t, i, s) {}
    refreshAuthToken(e) {}
    refreshAppCheckToken(e) {}
    onDisconnectPut(e, t, i) {}
    onDisconnectMerge(e, t, i) {}
    onDisconnectCancel(e, t) {}
    reportStats(e) {}
}
class Jo {
    constructor(e) {
        ((this.allowedEvents_ = e), (this.listeners_ = {}), f(Array.isArray(e) && e.length > 0, "Requires a non-empty array"));
    }
    trigger(e, ...t) {
        if (Array.isArray(this.listeners_[e])) {
            const i = [...this.listeners_[e]];
            for (let s = 0; s < i.length; s++) i[s].callback.apply(i[s].context, t);
        }
    }
    on(e, t, i) {
        (this.validateEventType_(e), (this.listeners_[e] = this.listeners_[e] || []), this.listeners_[e].push({ callback: t, context: i }));
        const s = this.getInitialEvent(e);
        s && t.apply(i, s);
    }
    off(e, t, i) {
        this.validateEventType_(e);
        const s = this.listeners_[e] || [];
        for (let r = 0; r < s.length; r++)
            if (s[r].callback === t && (!i || i === s[r].context)) {
                s.splice(r, 1);
                return;
            }
    }
    validateEventType_(e) {
        f(
            this.allowedEvents_.find((t) => t === e),
            "Unknown event: " + e,
        );
    }
}
class fn extends Jo {
    static getInstance() {
        return new fn();
    }
    constructor() {
        (super(["online"]),
            (this.online_ = !0),
            typeof window < "u" &&
                typeof window.addEventListener < "u" &&
                !Ci() &&
                (window.addEventListener(
                    "online",
                    () => {
                        this.online_ || ((this.online_ = !0), this.trigger("online", !0));
                    },
                    !1,
                ),
                window.addEventListener(
                    "offline",
                    () => {
                        this.online_ && ((this.online_ = !1), this.trigger("online", !1));
                    },
                    !1,
                )));
    }
    getInitialEvent(e) {
        return (f(e === "online", "Unknown event type: " + e), [this.online_]);
    }
    currentlyOnline() {
        return this.online_;
    }
}
const lr = 32,
    hr = 768;
class T {
    constructor(e, t) {
        if (t === void 0) {
            this.pieces_ = e.split("/");
            let i = 0;
            for (let s = 0; s < this.pieces_.length; s++) this.pieces_[s].length > 0 && ((this.pieces_[i] = this.pieces_[s]), i++);
            ((this.pieces_.length = i), (this.pieceNum_ = 0));
        } else ((this.pieces_ = e), (this.pieceNum_ = t));
    }
    toString() {
        let e = "";
        for (let t = this.pieceNum_; t < this.pieces_.length; t++) this.pieces_[t] !== "" && (e += "/" + this.pieces_[t]);
        return e || "/";
    }
}
function w() {
    return new T("");
}
function I(n) {
    return n.pieceNum_ >= n.pieces_.length ? null : n.pieces_[n.pieceNum_];
}
function ve(n) {
    return n.pieces_.length - n.pieceNum_;
}
function b(n) {
    let e = n.pieceNum_;
    return (e < n.pieces_.length && e++, new T(n.pieces_, e));
}
function Xo(n) {
    return n.pieceNum_ < n.pieces_.length ? n.pieces_[n.pieces_.length - 1] : null;
}
function Md(n) {
    let e = "";
    for (let t = n.pieceNum_; t < n.pieces_.length; t++) n.pieces_[t] !== "" && (e += "/" + encodeURIComponent(String(n.pieces_[t])));
    return e || "/";
}
function Zo(n, e = 0) {
    return n.pieces_.slice(n.pieceNum_ + e);
}
function ea(n) {
    if (n.pieceNum_ >= n.pieces_.length) return null;
    const e = [];
    for (let t = n.pieceNum_; t < n.pieces_.length - 1; t++) e.push(n.pieces_[t]);
    return new T(e, 0);
}
function k(n, e) {
    const t = [];
    for (let i = n.pieceNum_; i < n.pieces_.length; i++) t.push(n.pieces_[i]);
    if (e instanceof T) for (let i = e.pieceNum_; i < e.pieces_.length; i++) t.push(e.pieces_[i]);
    else {
        const i = e.split("/");
        for (let s = 0; s < i.length; s++) i[s].length > 0 && t.push(i[s]);
    }
    return new T(t, 0);
}
function E(n) {
    return n.pieceNum_ >= n.pieces_.length;
}
function x(n, e) {
    const t = I(n),
        i = I(e);
    if (t === null) return e;
    if (t === i) return x(b(n), b(e));
    throw new Error("INTERNAL ERROR: innerPath (" + e + ") is not within outerPath (" + n + ")");
}
function ta(n, e) {
    if (ve(n) !== ve(e)) return !1;
    for (let t = n.pieceNum_, i = e.pieceNum_; t <= n.pieces_.length; t++, i++) if (n.pieces_[t] !== e.pieces_[i]) return !1;
    return !0;
}
function q(n, e) {
    let t = n.pieceNum_,
        i = e.pieceNum_;
    if (ve(n) > ve(e)) return !1;
    for (; t < n.pieces_.length; ) {
        if (n.pieces_[t] !== e.pieces_[i]) return !1;
        (++t, ++i);
    }
    return !0;
}
class xd {
    constructor(e, t) {
        ((this.errorPrefix_ = t), (this.parts_ = Zo(e, 0)), (this.byteLength_ = Math.max(1, this.parts_.length)));
        for (let i = 0; i < this.parts_.length; i++) this.byteLength_ += Sn(this.parts_[i]);
        na(this);
    }
}
function Fd(n, e) {
    (n.parts_.length > 0 && (n.byteLength_ += 1), n.parts_.push(e), (n.byteLength_ += Sn(e)), na(n));
}
function Ud(n) {
    const e = n.parts_.pop();
    ((n.byteLength_ -= Sn(e)), n.parts_.length > 0 && (n.byteLength_ -= 1));
}
function na(n) {
    if (n.byteLength_ > hr) throw new Error(n.errorPrefix_ + "has a key path longer than " + hr + " bytes (" + n.byteLength_ + ").");
    if (n.parts_.length > lr) throw new Error(n.errorPrefix_ + "path specified exceeds the maximum depth that can be written (" + lr + ") or object contains a cycle " + be(n));
}
function be(n) {
    return n.parts_.length === 0 ? "" : "in property '" + n.parts_.join(".") + "'";
}
class Vi extends Jo {
    static getInstance() {
        return new Vi();
    }
    constructor() {
        super(["visible"]);
        let e, t;
        (typeof document < "u" &&
            typeof document.addEventListener < "u" &&
            (typeof document.hidden < "u"
                ? ((t = "visibilitychange"), (e = "hidden"))
                : typeof document.mozHidden < "u"
                  ? ((t = "mozvisibilitychange"), (e = "mozHidden"))
                  : typeof document.msHidden < "u"
                    ? ((t = "msvisibilitychange"), (e = "msHidden"))
                    : typeof document.webkitHidden < "u" && ((t = "webkitvisibilitychange"), (e = "webkitHidden"))),
            (this.visible_ = !0),
            t &&
                document.addEventListener(
                    t,
                    () => {
                        const i = !document[e];
                        i !== this.visible_ && ((this.visible_ = i), this.trigger("visible", i));
                    },
                    !1,
                ));
    }
    getInitialEvent(e) {
        return (f(e === "visible", "Unknown event type: " + e), [this.visible_]);
    }
}
const ct = 1e3,
    Wd = 300 * 1e3,
    ur = 30 * 1e3,
    Bd = 1.3,
    Hd = 3e4,
    Vd = "server_kill",
    dr = 3;
class ie extends Qo {
    constructor(e, t, i, s, r, o, a, c) {
        if (
            (super(),
            (this.repoInfo_ = e),
            (this.applicationId_ = t),
            (this.onDataUpdate_ = i),
            (this.onConnectStatus_ = s),
            (this.onServerInfoUpdate_ = r),
            (this.authTokenProvider_ = o),
            (this.appCheckTokenProvider_ = a),
            (this.authOverride_ = c),
            (this.id = ie.nextPersistentConnectionId_++),
            (this.log_ = Wt("p:" + this.id + ":")),
            (this.interruptReasons_ = {}),
            (this.listens = new Map()),
            (this.outstandingPuts_ = []),
            (this.outstandingGets_ = []),
            (this.outstandingPutCount_ = 0),
            (this.outstandingGetCount_ = 0),
            (this.onDisconnectRequestQueue_ = []),
            (this.connected_ = !1),
            (this.reconnectDelay_ = ct),
            (this.maxReconnectDelay_ = Wd),
            (this.securityDebugCallback_ = null),
            (this.lastSessionId = null),
            (this.establishConnectionTimer_ = null),
            (this.visible_ = !1),
            (this.requestCBHash_ = {}),
            (this.requestNumber_ = 0),
            (this.realtime_ = null),
            (this.authToken_ = null),
            (this.appCheckToken_ = null),
            (this.forceTokenRefresh_ = !1),
            (this.invalidAuthTokenCount_ = 0),
            (this.invalidAppCheckTokenCount_ = 0),
            (this.firstConnection_ = !0),
            (this.lastConnectionAttemptTime_ = null),
            (this.lastConnectionEstablishedTime_ = null),
            c)
        )
            throw new Error("Auth override specified in options, but not supported on non Node.js platforms");
        (Vi.getInstance().on("visible", this.onVisible_, this), e.host.indexOf("fblocal") === -1 && fn.getInstance().on("online", this.onOnline_, this));
    }
    sendRequest(e, t, i) {
        const s = ++this.requestNumber_,
            r = { r: s, a: e, b: t };
        (this.log_(A(r)), f(this.connected_, "sendRequest call when we're not connected not allowed."), this.realtime_.sendRequest(r), i && (this.requestCBHash_[s] = i));
    }
    get(e) {
        this.initConnection_();
        const t = new Tn(),
            s = {
                action: "g",
                request: { p: e._path.toString(), q: e._queryObject },
                onComplete: (o) => {
                    const a = o.d;
                    o.s === "ok" ? t.resolve(a) : t.reject(a);
                },
            };
        (this.outstandingGets_.push(s), this.outstandingGetCount_++);
        const r = this.outstandingGets_.length - 1;
        return (this.connected_ && this.sendGet_(r), t.promise);
    }
    listen(e, t, i, s) {
        this.initConnection_();
        const r = e._queryIdentifier,
            o = e._path.toString();
        (this.log_("Listen called for " + o + " " + r),
            this.listens.has(o) || this.listens.set(o, new Map()),
            f(e._queryParams.isDefault() || !e._queryParams.loadsAllData(), "listen() called for non-default but complete query"),
            f(!this.listens.get(o).has(r), "listen() called twice for same path/queryId."));
        const a = { onComplete: s, hashFn: t, query: e, tag: i };
        (this.listens.get(o).set(r, a), this.connected_ && this.sendListen_(a));
    }
    sendGet_(e) {
        const t = this.outstandingGets_[e];
        this.sendRequest("g", t.request, (i) => {
            (delete this.outstandingGets_[e], this.outstandingGetCount_--, this.outstandingGetCount_ === 0 && (this.outstandingGets_ = []), t.onComplete && t.onComplete(i));
        });
    }
    sendListen_(e) {
        const t = e.query,
            i = t._path.toString(),
            s = t._queryIdentifier;
        this.log_("Listen on " + i + " for " + s);
        const r = { p: i },
            o = "q";
        (e.tag && ((r.q = t._queryObject), (r.t = e.tag)),
            (r.h = e.hashFn()),
            this.sendRequest(o, r, (a) => {
                const c = a.d,
                    l = a.s;
                (ie.warnOnListenWarnings_(c, t), (this.listens.get(i) && this.listens.get(i).get(s)) === e && (this.log_("listen response", a), l !== "ok" && this.removeListen_(i, s), e.onComplete && e.onComplete(l, c)));
            }));
    }
    static warnOnListenWarnings_(e, t) {
        if (e && typeof e == "object" && X(e, "w")) {
            const i = ze(e, "w");
            if (Array.isArray(i) && ~i.indexOf("no_index")) {
                const s = '".indexOn": "' + t._queryParams.getIndex().toString() + '"',
                    r = t._path.toString();
                B(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${r} to your security rules for better performance.`);
            }
        }
    }
    refreshAuthToken(e) {
        ((this.authToken_ = e), this.log_("Auth token refreshed"), this.authToken_ ? this.tryAuth() : this.connected_ && this.sendRequest("unauth", {}, () => {}), this.reduceReconnectDelayIfAdminCredential_(e));
    }
    reduceReconnectDelayIfAdminCredential_(e) {
        ((e && e.length === 40) || pc(e)) && (this.log_("Admin auth credential detected.  Reducing max reconnect time."), (this.maxReconnectDelay_ = ur));
    }
    refreshAppCheckToken(e) {
        ((this.appCheckToken_ = e), this.log_("App check token refreshed"), this.appCheckToken_ ? this.tryAppCheck() : this.connected_ && this.sendRequest("unappeck", {}, () => {}));
    }
    tryAuth() {
        if (this.connected_ && this.authToken_) {
            const e = this.authToken_,
                t = fc(e) ? "auth" : "gauth",
                i = { cred: e };
            (this.authOverride_ === null ? (i.noauth = !0) : typeof this.authOverride_ == "object" && (i.authvar = this.authOverride_),
                this.sendRequest(t, i, (s) => {
                    const r = s.s,
                        o = s.d || "error";
                    this.authToken_ === e && (r === "ok" ? (this.invalidAuthTokenCount_ = 0) : this.onAuthRevoked_(r, o));
                }));
        }
    }
    tryAppCheck() {
        this.connected_ &&
            this.appCheckToken_ &&
            this.sendRequest("appcheck", { token: this.appCheckToken_ }, (e) => {
                const t = e.s,
                    i = e.d || "error";
                t === "ok" ? (this.invalidAppCheckTokenCount_ = 0) : this.onAppCheckRevoked_(t, i);
            });
    }
    unlisten(e, t) {
        const i = e._path.toString(),
            s = e._queryIdentifier;
        (this.log_("Unlisten called for " + i + " " + s), f(e._queryParams.isDefault() || !e._queryParams.loadsAllData(), "unlisten() called for non-default but complete query"), this.removeListen_(i, s) && this.connected_ && this.sendUnlisten_(i, s, e._queryObject, t));
    }
    sendUnlisten_(e, t, i, s) {
        this.log_("Unlisten on " + e + " for " + t);
        const r = { p: e },
            o = "n";
        (s && ((r.q = i), (r.t = s)), this.sendRequest(o, r));
    }
    onDisconnectPut(e, t, i) {
        (this.initConnection_(), this.connected_ ? this.sendOnDisconnect_("o", e, t, i) : this.onDisconnectRequestQueue_.push({ pathString: e, action: "o", data: t, onComplete: i }));
    }
    onDisconnectMerge(e, t, i) {
        (this.initConnection_(), this.connected_ ? this.sendOnDisconnect_("om", e, t, i) : this.onDisconnectRequestQueue_.push({ pathString: e, action: "om", data: t, onComplete: i }));
    }
    onDisconnectCancel(e, t) {
        (this.initConnection_(), this.connected_ ? this.sendOnDisconnect_("oc", e, null, t) : this.onDisconnectRequestQueue_.push({ pathString: e, action: "oc", data: null, onComplete: t }));
    }
    sendOnDisconnect_(e, t, i, s) {
        const r = { p: t, d: i };
        (this.log_("onDisconnect " + e, r),
            this.sendRequest(e, r, (o) => {
                s &&
                    setTimeout(() => {
                        s(o.s, o.d);
                    }, Math.floor(0));
            }));
    }
    put(e, t, i, s) {
        this.putInternal("p", e, t, i, s);
    }
    merge(e, t, i, s) {
        this.putInternal("m", e, t, i, s);
    }
    putInternal(e, t, i, s, r) {
        this.initConnection_();
        const o = { p: t, d: i };
        (r !== void 0 && (o.h = r), this.outstandingPuts_.push({ action: e, request: o, onComplete: s }), this.outstandingPutCount_++);
        const a = this.outstandingPuts_.length - 1;
        this.connected_ ? this.sendPut_(a) : this.log_("Buffering put: " + t);
    }
    sendPut_(e) {
        const t = this.outstandingPuts_[e].action,
            i = this.outstandingPuts_[e].request,
            s = this.outstandingPuts_[e].onComplete;
        ((this.outstandingPuts_[e].queued = this.connected_),
            this.sendRequest(t, i, (r) => {
                (this.log_(t + " response", r), delete this.outstandingPuts_[e], this.outstandingPutCount_--, this.outstandingPutCount_ === 0 && (this.outstandingPuts_ = []), s && s(r.s, r.d));
            }));
    }
    reportStats(e) {
        if (this.connected_) {
            const t = { c: e };
            (this.log_("reportStats", t),
                this.sendRequest("s", t, (i) => {
                    if (i.s !== "ok") {
                        const r = i.d;
                        this.log_("reportStats", "Error sending stats: " + r);
                    }
                }));
        }
    }
    onDataMessage_(e) {
        if ("r" in e) {
            this.log_("from server: " + A(e));
            const t = e.r,
                i = this.requestCBHash_[t];
            i && (delete this.requestCBHash_[t], i(e.b));
        } else {
            if ("error" in e) throw "A server-side error has occurred: " + e.error;
            "a" in e && this.onDataPush_(e.a, e.b);
        }
    }
    onDataPush_(e, t) {
        (this.log_("handleServerMessage", e, t),
            e === "d"
                ? this.onDataUpdate_(t.p, t.d, !1, t.t)
                : e === "m"
                  ? this.onDataUpdate_(t.p, t.d, !0, t.t)
                  : e === "c"
                    ? this.onListenRevoked_(t.p, t.q)
                    : e === "ac"
                      ? this.onAuthRevoked_(t.s, t.d)
                      : e === "apc"
                        ? this.onAppCheckRevoked_(t.s, t.d)
                        : e === "sd"
                          ? this.onSecurityDebugPacket_(t)
                          : hi(
                                "Unrecognized action received from server: " +
                                    A(e) +
                                    `
Are you using the latest client?`,
                            ));
    }
    onReady_(e, t) {
        (this.log_("connection ready"),
            (this.connected_ = !0),
            (this.lastConnectionEstablishedTime_ = new Date().getTime()),
            this.handleTimestamp_(e),
            (this.lastSessionId = t),
            this.firstConnection_ && this.sendConnectStats_(),
            this.restoreState_(),
            (this.firstConnection_ = !1),
            this.onConnectStatus_(!0));
    }
    scheduleConnect_(e) {
        (f(!this.realtime_, "Scheduling a connect when we're already connected/ing?"),
            this.establishConnectionTimer_ && clearTimeout(this.establishConnectionTimer_),
            (this.establishConnectionTimer_ = setTimeout(() => {
                ((this.establishConnectionTimer_ = null), this.establishConnection_());
            }, Math.floor(e))));
    }
    initConnection_() {
        !this.realtime_ && this.firstConnection_ && this.scheduleConnect_(0);
    }
    onVisible_(e) {
        (e && !this.visible_ && this.reconnectDelay_ === this.maxReconnectDelay_ && (this.log_("Window became visible.  Reducing delay."), (this.reconnectDelay_ = ct), this.realtime_ || this.scheduleConnect_(0)), (this.visible_ = e));
    }
    onOnline_(e) {
        e ? (this.log_("Browser went online."), (this.reconnectDelay_ = ct), this.realtime_ || this.scheduleConnect_(0)) : (this.log_("Browser went offline.  Killing connection."), this.realtime_ && this.realtime_.close());
    }
    onRealtimeDisconnect_() {
        if ((this.log_("data client disconnected"), (this.connected_ = !1), (this.realtime_ = null), this.cancelSentTransactions_(), (this.requestCBHash_ = {}), this.shouldReconnect_())) {
            this.visible_
                ? this.lastConnectionEstablishedTime_ && (new Date().getTime() - this.lastConnectionEstablishedTime_ > Hd && (this.reconnectDelay_ = ct), (this.lastConnectionEstablishedTime_ = null))
                : (this.log_("Window isn't visible.  Delaying reconnect."), (this.reconnectDelay_ = this.maxReconnectDelay_), (this.lastConnectionAttemptTime_ = new Date().getTime()));
            const e = Math.max(0, new Date().getTime() - this.lastConnectionAttemptTime_);
            let t = Math.max(0, this.reconnectDelay_ - e);
            ((t = Math.random() * t), this.log_("Trying to reconnect in " + t + "ms"), this.scheduleConnect_(t), (this.reconnectDelay_ = Math.min(this.maxReconnectDelay_, this.reconnectDelay_ * Bd)));
        }
        this.onConnectStatus_(!1);
    }
    async establishConnection_() {
        if (this.shouldReconnect_()) {
            (this.log_("Making a connection attempt"), (this.lastConnectionAttemptTime_ = new Date().getTime()), (this.lastConnectionEstablishedTime_ = null));
            const e = this.onDataMessage_.bind(this),
                t = this.onReady_.bind(this),
                i = this.onRealtimeDisconnect_.bind(this),
                s = this.id + ":" + ie.nextConnectionId_++,
                r = this.lastSessionId;
            let o = !1,
                a = null;
            const c = function () {
                    a ? a.close() : ((o = !0), i());
                },
                l = function (u) {
                    (f(a, "sendRequest call when we're not connected not allowed."), a.sendRequest(u));
                };
            this.realtime_ = { close: c, sendRequest: l };
            const h = this.forceTokenRefresh_;
            this.forceTokenRefresh_ = !1;
            try {
                const [u, d] = await Promise.all([this.authTokenProvider_.getToken(h), this.appCheckTokenProvider_.getToken(h)]);
                o
                    ? M("getToken() completed but was canceled")
                    : (M("getToken() completed. Creating connection."),
                      (this.authToken_ = u && u.accessToken),
                      (this.appCheckToken_ = d && d.token),
                      (a = new Ld(
                          s,
                          this.repoInfo_,
                          this.applicationId_,
                          this.appCheckToken_,
                          this.authToken_,
                          e,
                          t,
                          i,
                          (_) => {
                              (B(_ + " (" + this.repoInfo_.toString() + ")"), this.interrupt(Vd));
                          },
                          r,
                      )));
            } catch (u) {
                (this.log_("Failed to get token: " + u), o || (this.repoInfo_.nodeAdmin && B(u), c()));
            }
        }
    }
    interrupt(e) {
        (M("Interrupting connection for reason: " + e),
            (this.interruptReasons_[e] = !0),
            this.realtime_ ? this.realtime_.close() : (this.establishConnectionTimer_ && (clearTimeout(this.establishConnectionTimer_), (this.establishConnectionTimer_ = null)), this.connected_ && this.onRealtimeDisconnect_()));
    }
    resume(e) {
        (M("Resuming connection for reason: " + e), delete this.interruptReasons_[e], ti(this.interruptReasons_) && ((this.reconnectDelay_ = ct), this.realtime_ || this.scheduleConnect_(0)));
    }
    handleTimestamp_(e) {
        const t = e - new Date().getTime();
        this.onServerInfoUpdate_({ serverTimeOffset: t });
    }
    cancelSentTransactions_() {
        for (let e = 0; e < this.outstandingPuts_.length; e++) {
            const t = this.outstandingPuts_[e];
            t && "h" in t.request && t.queued && (t.onComplete && t.onComplete("disconnect"), delete this.outstandingPuts_[e], this.outstandingPutCount_--);
        }
        this.outstandingPutCount_ === 0 && (this.outstandingPuts_ = []);
    }
    onListenRevoked_(e, t) {
        let i;
        t ? (i = t.map((r) => Ui(r)).join("$")) : (i = "default");
        const s = this.removeListen_(e, i);
        s && s.onComplete && s.onComplete("permission_denied");
    }
    removeListen_(e, t) {
        const i = new T(e).toString();
        let s;
        if (this.listens.has(i)) {
            const r = this.listens.get(i);
            ((s = r.get(t)), r.delete(t), r.size === 0 && this.listens.delete(i));
        } else s = void 0;
        return s;
    }
    onAuthRevoked_(e, t) {
        (M("Auth token revoked: " + e + "/" + t),
            (this.authToken_ = null),
            (this.forceTokenRefresh_ = !0),
            this.realtime_.close(),
            (e === "invalid_token" || e === "permission_denied") && (this.invalidAuthTokenCount_++, this.invalidAuthTokenCount_ >= dr && ((this.reconnectDelay_ = ur), this.authTokenProvider_.notifyForInvalidToken())));
    }
    onAppCheckRevoked_(e, t) {
        (M("App check token revoked: " + e + "/" + t),
            (this.appCheckToken_ = null),
            (this.forceTokenRefresh_ = !0),
            (e === "invalid_token" || e === "permission_denied") && (this.invalidAppCheckTokenCount_++, this.invalidAppCheckTokenCount_ >= dr && this.appCheckTokenProvider_.notifyForInvalidToken()));
    }
    onSecurityDebugPacket_(e) {
        this.securityDebugCallback_
            ? this.securityDebugCallback_(e)
            : "msg" in e &&
              console.log(
                  "FIREBASE: " +
                      e.msg.replace(
                          `
`,
                          `
FIREBASE: `,
                      ),
              );
    }
    restoreState_() {
        (this.tryAuth(), this.tryAppCheck());
        for (const e of this.listens.values()) for (const t of e.values()) this.sendListen_(t);
        for (let e = 0; e < this.outstandingPuts_.length; e++) this.outstandingPuts_[e] && this.sendPut_(e);
        for (; this.onDisconnectRequestQueue_.length; ) {
            const e = this.onDisconnectRequestQueue_.shift();
            this.sendOnDisconnect_(e.action, e.pathString, e.data, e.onComplete);
        }
        for (let e = 0; e < this.outstandingGets_.length; e++) this.outstandingGets_[e] && this.sendGet_(e);
    }
    sendConnectStats_() {
        const e = {};
        let t = "js";
        ((e["sdk." + t + "." + Ao.replace(/\./g, "-")] = 1), Ci() ? (e["framework.cordova"] = 1) : Wr() && (e["framework.reactnative"] = 1), this.reportStats(e));
    }
    shouldReconnect_() {
        const e = fn.getInstance().currentlyOnline();
        return ti(this.interruptReasons_) && e;
    }
}
ie.nextPersistentConnectionId_ = 0;
ie.nextConnectionId_ = 0;
class v {
    constructor(e, t) {
        ((this.name = e), (this.node = t));
    }
    static Wrap(e, t) {
        return new v(e, t);
    }
}
class kn {
    getCompare() {
        return this.compare.bind(this);
    }
    indexedValueChanged(e, t) {
        const i = new v(Me, e),
            s = new v(Me, t);
        return this.compare(i, s) !== 0;
    }
    minPost() {
        return v.MIN;
    }
}
let zt;
class ia extends kn {
    static get __EMPTY_NODE() {
        return zt;
    }
    static set __EMPTY_NODE(e) {
        zt = e;
    }
    compare(e, t) {
        return st(e.name, t.name);
    }
    isDefinedOn(e) {
        throw Ze("KeyIndex.isDefinedOn not expected to be called.");
    }
    indexedValueChanged(e, t) {
        return !1;
    }
    minPost() {
        return v.MIN;
    }
    maxPost() {
        return new v(Ee, zt);
    }
    makePost(e, t) {
        return (f(typeof e == "string", "KeyIndex indexValue must always be a string."), new v(e, zt));
    }
    toString() {
        return ".key";
    }
}
const ke = new ia();
class Kt {
    constructor(e, t, i, s, r = null) {
        ((this.isReverse_ = s), (this.resultGenerator_ = r), (this.nodeStack_ = []));
        let o = 1;
        for (; !e.isEmpty(); )
            if (((e = e), (o = t ? i(e.key, t) : 1), s && (o *= -1), o < 0)) this.isReverse_ ? (e = e.left) : (e = e.right);
            else if (o === 0) {
                this.nodeStack_.push(e);
                break;
            } else (this.nodeStack_.push(e), this.isReverse_ ? (e = e.right) : (e = e.left));
    }
    getNext() {
        if (this.nodeStack_.length === 0) return null;
        let e = this.nodeStack_.pop(),
            t;
        if ((this.resultGenerator_ ? (t = this.resultGenerator_(e.key, e.value)) : (t = { key: e.key, value: e.value }), this.isReverse_)) for (e = e.left; !e.isEmpty(); ) (this.nodeStack_.push(e), (e = e.right));
        else for (e = e.right; !e.isEmpty(); ) (this.nodeStack_.push(e), (e = e.left));
        return t;
    }
    hasNext() {
        return this.nodeStack_.length > 0;
    }
    peek() {
        if (this.nodeStack_.length === 0) return null;
        const e = this.nodeStack_[this.nodeStack_.length - 1];
        return this.resultGenerator_ ? this.resultGenerator_(e.key, e.value) : { key: e.key, value: e.value };
    }
}
class D {
    constructor(e, t, i, s, r) {
        ((this.key = e), (this.value = t), (this.color = i ?? D.RED), (this.left = s ?? U.EMPTY_NODE), (this.right = r ?? U.EMPTY_NODE));
    }
    copy(e, t, i, s, r) {
        return new D(e ?? this.key, t ?? this.value, i ?? this.color, s ?? this.left, r ?? this.right);
    }
    count() {
        return this.left.count() + 1 + this.right.count();
    }
    isEmpty() {
        return !1;
    }
    inorderTraversal(e) {
        return this.left.inorderTraversal(e) || !!e(this.key, this.value) || this.right.inorderTraversal(e);
    }
    reverseTraversal(e) {
        return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e);
    }
    min_() {
        return this.left.isEmpty() ? this : this.left.min_();
    }
    minKey() {
        return this.min_().key;
    }
    maxKey() {
        return this.right.isEmpty() ? this.key : this.right.maxKey();
    }
    insert(e, t, i) {
        let s = this;
        const r = i(e, s.key);
        return (r < 0 ? (s = s.copy(null, null, null, s.left.insert(e, t, i), null)) : r === 0 ? (s = s.copy(null, t, null, null, null)) : (s = s.copy(null, null, null, null, s.right.insert(e, t, i))), s.fixUp_());
    }
    removeMin_() {
        if (this.left.isEmpty()) return U.EMPTY_NODE;
        let e = this;
        return (!e.left.isRed_() && !e.left.left.isRed_() && (e = e.moveRedLeft_()), (e = e.copy(null, null, null, e.left.removeMin_(), null)), e.fixUp_());
    }
    remove(e, t) {
        let i, s;
        if (((i = this), t(e, i.key) < 0)) (!i.left.isEmpty() && !i.left.isRed_() && !i.left.left.isRed_() && (i = i.moveRedLeft_()), (i = i.copy(null, null, null, i.left.remove(e, t), null)));
        else {
            if ((i.left.isRed_() && (i = i.rotateRight_()), !i.right.isEmpty() && !i.right.isRed_() && !i.right.left.isRed_() && (i = i.moveRedRight_()), t(e, i.key) === 0)) {
                if (i.right.isEmpty()) return U.EMPTY_NODE;
                ((s = i.right.min_()), (i = i.copy(s.key, s.value, null, null, i.right.removeMin_())));
            }
            i = i.copy(null, null, null, null, i.right.remove(e, t));
        }
        return i.fixUp_();
    }
    isRed_() {
        return this.color;
    }
    fixUp_() {
        let e = this;
        return (e.right.isRed_() && !e.left.isRed_() && (e = e.rotateLeft_()), e.left.isRed_() && e.left.left.isRed_() && (e = e.rotateRight_()), e.left.isRed_() && e.right.isRed_() && (e = e.colorFlip_()), e);
    }
    moveRedLeft_() {
        let e = this.colorFlip_();
        return (e.right.left.isRed_() && ((e = e.copy(null, null, null, null, e.right.rotateRight_())), (e = e.rotateLeft_()), (e = e.colorFlip_())), e);
    }
    moveRedRight_() {
        let e = this.colorFlip_();
        return (e.left.left.isRed_() && ((e = e.rotateRight_()), (e = e.colorFlip_())), e);
    }
    rotateLeft_() {
        const e = this.copy(null, null, D.RED, null, this.right.left);
        return this.right.copy(null, null, this.color, e, null);
    }
    rotateRight_() {
        const e = this.copy(null, null, D.RED, this.left.right, null);
        return this.left.copy(null, null, this.color, null, e);
    }
    colorFlip_() {
        const e = this.left.copy(null, null, !this.left.color, null, null),
            t = this.right.copy(null, null, !this.right.color, null, null);
        return this.copy(null, null, !this.color, e, t);
    }
    checkMaxDepth_() {
        const e = this.check_();
        return Math.pow(2, e) <= this.count() + 1;
    }
    check_() {
        if (this.isRed_() && this.left.isRed_()) throw new Error("Red node has red child(" + this.key + "," + this.value + ")");
        if (this.right.isRed_()) throw new Error("Right child of (" + this.key + "," + this.value + ") is red");
        const e = this.left.check_();
        if (e !== this.right.check_()) throw new Error("Black depths differ");
        return e + (this.isRed_() ? 0 : 1);
    }
}
D.RED = !0;
D.BLACK = !1;
class $d {
    copy(e, t, i, s, r) {
        return this;
    }
    insert(e, t, i) {
        return new D(e, t, null);
    }
    remove(e, t) {
        return this;
    }
    count() {
        return 0;
    }
    isEmpty() {
        return !0;
    }
    inorderTraversal(e) {
        return !1;
    }
    reverseTraversal(e) {
        return !1;
    }
    minKey() {
        return null;
    }
    maxKey() {
        return null;
    }
    check_() {
        return 0;
    }
    isRed_() {
        return !1;
    }
}
class U {
    constructor(e, t = U.EMPTY_NODE) {
        ((this.comparator_ = e), (this.root_ = t));
    }
    insert(e, t) {
        return new U(this.comparator_, this.root_.insert(e, t, this.comparator_).copy(null, null, D.BLACK, null, null));
    }
    remove(e) {
        return new U(this.comparator_, this.root_.remove(e, this.comparator_).copy(null, null, D.BLACK, null, null));
    }
    get(e) {
        let t,
            i = this.root_;
        for (; !i.isEmpty(); ) {
            if (((t = this.comparator_(e, i.key)), t === 0)) return i.value;
            t < 0 ? (i = i.left) : t > 0 && (i = i.right);
        }
        return null;
    }
    getPredecessorKey(e) {
        let t,
            i = this.root_,
            s = null;
        for (; !i.isEmpty(); )
            if (((t = this.comparator_(e, i.key)), t === 0)) {
                if (i.left.isEmpty()) return s ? s.key : null;
                for (i = i.left; !i.right.isEmpty(); ) i = i.right;
                return i.key;
            } else t < 0 ? (i = i.left) : t > 0 && ((s = i), (i = i.right));
        throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?");
    }
    isEmpty() {
        return this.root_.isEmpty();
    }
    count() {
        return this.root_.count();
    }
    minKey() {
        return this.root_.minKey();
    }
    maxKey() {
        return this.root_.maxKey();
    }
    inorderTraversal(e) {
        return this.root_.inorderTraversal(e);
    }
    reverseTraversal(e) {
        return this.root_.reverseTraversal(e);
    }
    getIterator(e) {
        return new Kt(this.root_, null, this.comparator_, !1, e);
    }
    getIteratorFrom(e, t) {
        return new Kt(this.root_, e, this.comparator_, !1, t);
    }
    getReverseIteratorFrom(e, t) {
        return new Kt(this.root_, e, this.comparator_, !0, t);
    }
    getReverseIterator(e) {
        return new Kt(this.root_, null, this.comparator_, !0, e);
    }
}
U.EMPTY_NODE = new $d();
function Gd(n, e) {
    return st(n.name, e.name);
}
function $i(n, e) {
    return st(n, e);
}
let di;
function qd(n) {
    di = n;
}
const sa = function (n) {
        return typeof n == "number" ? "number:" + Do(n) : "string:" + n;
    },
    ra = function (n) {
        if (n.isLeafNode()) {
            const e = n.val();
            f(typeof e == "string" || typeof e == "number" || (typeof e == "object" && X(e, ".sv")), "Priority must be a string or number.");
        } else f(n === di || n.isEmpty(), "priority of unexpected type.");
        f(n === di || n.getPriority().isEmpty(), "Priority nodes can't have a priority of their own.");
    };
let fr;
class O {
    static set __childrenNodeConstructor(e) {
        fr = e;
    }
    static get __childrenNodeConstructor() {
        return fr;
    }
    constructor(e, t = O.__childrenNodeConstructor.EMPTY_NODE) {
        ((this.value_ = e), (this.priorityNode_ = t), (this.lazyHash_ = null), f(this.value_ !== void 0 && this.value_ !== null, "LeafNode shouldn't be created with null/undefined value."), ra(this.priorityNode_));
    }
    isLeafNode() {
        return !0;
    }
    getPriority() {
        return this.priorityNode_;
    }
    updatePriority(e) {
        return new O(this.value_, e);
    }
    getImmediateChild(e) {
        return e === ".priority" ? this.priorityNode_ : O.__childrenNodeConstructor.EMPTY_NODE;
    }
    getChild(e) {
        return E(e) ? this : I(e) === ".priority" ? this.priorityNode_ : O.__childrenNodeConstructor.EMPTY_NODE;
    }
    hasChild() {
        return !1;
    }
    getPredecessorChildName(e, t) {
        return null;
    }
    updateImmediateChild(e, t) {
        return e === ".priority" ? this.updatePriority(t) : t.isEmpty() && e !== ".priority" ? this : O.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e, t).updatePriority(this.priorityNode_);
    }
    updateChild(e, t) {
        const i = I(e);
        return i === null ? t : t.isEmpty() && i !== ".priority" ? this : (f(i !== ".priority" || ve(e) === 1, ".priority must be the last token in a path"), this.updateImmediateChild(i, O.__childrenNodeConstructor.EMPTY_NODE.updateChild(b(e), t)));
    }
    isEmpty() {
        return !1;
    }
    numChildren() {
        return 0;
    }
    forEachChild(e, t) {
        return !1;
    }
    val(e) {
        return e && !this.getPriority().isEmpty() ? { ".value": this.getValue(), ".priority": this.getPriority().val() } : this.getValue();
    }
    hash() {
        if (this.lazyHash_ === null) {
            let e = "";
            this.priorityNode_.isEmpty() || (e += "priority:" + sa(this.priorityNode_.val()) + ":");
            const t = typeof this.value_;
            ((e += t + ":"), t === "number" ? (e += Do(this.value_)) : (e += this.value_), (this.lazyHash_ = No(e)));
        }
        return this.lazyHash_;
    }
    getValue() {
        return this.value_;
    }
    compareTo(e) {
        return e === O.__childrenNodeConstructor.EMPTY_NODE ? 1 : e instanceof O.__childrenNodeConstructor ? -1 : (f(e.isLeafNode(), "Unknown node type"), this.compareToLeafNode_(e));
    }
    compareToLeafNode_(e) {
        const t = typeof e.value_,
            i = typeof this.value_,
            s = O.VALUE_TYPE_ORDER.indexOf(t),
            r = O.VALUE_TYPE_ORDER.indexOf(i);
        return (f(s >= 0, "Unknown leaf type: " + t), f(r >= 0, "Unknown leaf type: " + i), s === r ? (i === "object" ? 0 : this.value_ < e.value_ ? -1 : this.value_ === e.value_ ? 0 : 1) : r - s);
    }
    withIndex() {
        return this;
    }
    isIndexed() {
        return !0;
    }
    equals(e) {
        if (e === this) return !0;
        if (e.isLeafNode()) {
            const t = e;
            return this.value_ === t.value_ && this.priorityNode_.equals(t.priorityNode_);
        } else return !1;
    }
}
O.VALUE_TYPE_ORDER = ["object", "boolean", "number", "string"];
let oa, aa;
function jd(n) {
    oa = n;
}
function zd(n) {
    aa = n;
}
class Kd extends kn {
    compare(e, t) {
        const i = e.node.getPriority(),
            s = t.node.getPriority(),
            r = i.compareTo(s);
        return r === 0 ? st(e.name, t.name) : r;
    }
    isDefinedOn(e) {
        return !e.getPriority().isEmpty();
    }
    indexedValueChanged(e, t) {
        return !e.getPriority().equals(t.getPriority());
    }
    minPost() {
        return v.MIN;
    }
    maxPost() {
        return new v(Ee, new O("[PRIORITY-POST]", aa));
    }
    makePost(e, t) {
        const i = oa(e);
        return new v(t, new O("[PRIORITY-POST]", i));
    }
    toString() {
        return ".priority";
    }
}
const P = new Kd();
const Yd = Math.log(2);
class Qd {
    constructor(e) {
        const t = (r) => parseInt(Math.log(r) / Yd, 10),
            i = (r) => parseInt(Array(r + 1).join("1"), 2);
        ((this.count = t(e + 1)), (this.current_ = this.count - 1));
        const s = i(this.count);
        this.bits_ = (e + 1) & s;
    }
    nextBitIsOne() {
        const e = !(this.bits_ & (1 << this.current_));
        return (this.current_--, e);
    }
}
const pn = function (n, e, t, i) {
    n.sort(e);
    const s = function (c, l) {
            const h = l - c;
            let u, d;
            if (h === 0) return null;
            if (h === 1) return ((u = n[c]), (d = t ? t(u) : u), new D(d, u.node, D.BLACK, null, null));
            {
                const _ = parseInt(h / 2, 10) + c,
                    p = s(c, _),
                    y = s(_ + 1, l);
                return ((u = n[_]), (d = t ? t(u) : u), new D(d, u.node, D.BLACK, p, y));
            }
        },
        r = function (c) {
            let l = null,
                h = null,
                u = n.length;
            const d = function (p, y) {
                    const S = u - p,
                        N = u;
                    u -= p;
                    const ae = s(S + 1, N),
                        Un = n[S],
                        $a = t ? t(Un) : Un;
                    _(new D($a, Un.node, y, null, ae));
                },
                _ = function (p) {
                    l ? ((l.left = p), (l = p)) : ((h = p), (l = p));
                };
            for (let p = 0; p < c.count; ++p) {
                const y = c.nextBitIsOne(),
                    S = Math.pow(2, c.count - (p + 1));
                y ? d(S, D.BLACK) : (d(S, D.BLACK), d(S, D.RED));
            }
            return h;
        },
        o = new Qd(n.length),
        a = r(o);
    return new U(i || e, a);
};
let Jn;
const Be = {};
class ne {
    static get Default() {
        return (f(Be && P, "ChildrenNode.ts has not been loaded"), (Jn = Jn || new ne({ ".priority": Be }, { ".priority": P })), Jn);
    }
    constructor(e, t) {
        ((this.indexes_ = e), (this.indexSet_ = t));
    }
    get(e) {
        const t = ze(this.indexes_, e);
        if (!t) throw new Error("No index defined for " + e);
        return t instanceof U ? t : null;
    }
    hasIndex(e) {
        return X(this.indexSet_, e.toString());
    }
    addIndex(e, t) {
        f(e !== ke, "KeyIndex always exists and isn't meant to be added to the IndexMap.");
        const i = [];
        let s = !1;
        const r = t.getIterator(v.Wrap);
        let o = r.getNext();
        for (; o; ) ((s = s || e.isDefinedOn(o.node)), i.push(o), (o = r.getNext()));
        let a;
        s ? (a = pn(i, e.getCompare())) : (a = Be);
        const c = e.toString(),
            l = { ...this.indexSet_ };
        l[c] = e;
        const h = { ...this.indexes_ };
        return ((h[c] = a), new ne(h, l));
    }
    addToIndexes(e, t) {
        const i = nn(this.indexes_, (s, r) => {
            const o = ze(this.indexSet_, r);
            if ((f(o, "Missing index implementation for " + r), s === Be))
                if (o.isDefinedOn(e.node)) {
                    const a = [],
                        c = t.getIterator(v.Wrap);
                    let l = c.getNext();
                    for (; l; ) (l.name !== e.name && a.push(l), (l = c.getNext()));
                    return (a.push(e), pn(a, o.getCompare()));
                } else return Be;
            else {
                const a = t.get(e.name);
                let c = s;
                return (a && (c = c.remove(new v(e.name, a))), c.insert(e, e.node));
            }
        });
        return new ne(i, this.indexSet_);
    }
    removeFromIndexes(e, t) {
        const i = nn(this.indexes_, (s) => {
            if (s === Be) return s;
            {
                const r = t.get(e.name);
                return r ? s.remove(new v(e.name, r)) : s;
            }
        });
        return new ne(i, this.indexSet_);
    }
}
let lt;
class m {
    static get EMPTY_NODE() {
        return lt || (lt = new m(new U($i), null, ne.Default));
    }
    constructor(e, t, i) {
        ((this.children_ = e), (this.priorityNode_ = t), (this.indexMap_ = i), (this.lazyHash_ = null), this.priorityNode_ && ra(this.priorityNode_), this.children_.isEmpty() && f(!this.priorityNode_ || this.priorityNode_.isEmpty(), "An empty node cannot have a priority"));
    }
    isLeafNode() {
        return !1;
    }
    getPriority() {
        return this.priorityNode_ || lt;
    }
    updatePriority(e) {
        return this.children_.isEmpty() ? this : new m(this.children_, e, this.indexMap_);
    }
    getImmediateChild(e) {
        if (e === ".priority") return this.getPriority();
        {
            const t = this.children_.get(e);
            return t === null ? lt : t;
        }
    }
    getChild(e) {
        const t = I(e);
        return t === null ? this : this.getImmediateChild(t).getChild(b(e));
    }
    hasChild(e) {
        return this.children_.get(e) !== null;
    }
    updateImmediateChild(e, t) {
        if ((f(t, "We should always be passing snapshot nodes"), e === ".priority")) return this.updatePriority(t);
        {
            const i = new v(e, t);
            let s, r;
            t.isEmpty() ? ((s = this.children_.remove(e)), (r = this.indexMap_.removeFromIndexes(i, this.children_))) : ((s = this.children_.insert(e, t)), (r = this.indexMap_.addToIndexes(i, this.children_)));
            const o = s.isEmpty() ? lt : this.priorityNode_;
            return new m(s, o, r);
        }
    }
    updateChild(e, t) {
        const i = I(e);
        if (i === null) return t;
        {
            f(I(e) !== ".priority" || ve(e) === 1, ".priority must be the last token in a path");
            const s = this.getImmediateChild(i).updateChild(b(e), t);
            return this.updateImmediateChild(i, s);
        }
    }
    isEmpty() {
        return this.children_.isEmpty();
    }
    numChildren() {
        return this.children_.count();
    }
    val(e) {
        if (this.isEmpty()) return null;
        const t = {};
        let i = 0,
            s = 0,
            r = !0;
        if (
            (this.forEachChild(P, (o, a) => {
                ((t[o] = a.val(e)), i++, r && m.INTEGER_REGEXP_.test(o) ? (s = Math.max(s, Number(o))) : (r = !1));
            }),
            !e && r && s < 2 * i)
        ) {
            const o = [];
            for (const a in t) o[a] = t[a];
            return o;
        } else return (e && !this.getPriority().isEmpty() && (t[".priority"] = this.getPriority().val()), t);
    }
    hash() {
        if (this.lazyHash_ === null) {
            let e = "";
            (this.getPriority().isEmpty() || (e += "priority:" + sa(this.getPriority().val()) + ":"),
                this.forEachChild(P, (t, i) => {
                    const s = i.hash();
                    s !== "" && (e += ":" + t + ":" + s);
                }),
                (this.lazyHash_ = e === "" ? "" : No(e)));
        }
        return this.lazyHash_;
    }
    getPredecessorChildName(e, t, i) {
        const s = this.resolveIndex_(i);
        if (s) {
            const r = s.getPredecessorKey(new v(e, t));
            return r ? r.name : null;
        } else return this.children_.getPredecessorKey(e);
    }
    getFirstChildName(e) {
        const t = this.resolveIndex_(e);
        if (t) {
            const i = t.minKey();
            return i && i.name;
        } else return this.children_.minKey();
    }
    getFirstChild(e) {
        const t = this.getFirstChildName(e);
        return t ? new v(t, this.children_.get(t)) : null;
    }
    getLastChildName(e) {
        const t = this.resolveIndex_(e);
        if (t) {
            const i = t.maxKey();
            return i && i.name;
        } else return this.children_.maxKey();
    }
    getLastChild(e) {
        const t = this.getLastChildName(e);
        return t ? new v(t, this.children_.get(t)) : null;
    }
    forEachChild(e, t) {
        const i = this.resolveIndex_(e);
        return i ? i.inorderTraversal((s) => t(s.name, s.node)) : this.children_.inorderTraversal(t);
    }
    getIterator(e) {
        return this.getIteratorFrom(e.minPost(), e);
    }
    getIteratorFrom(e, t) {
        const i = this.resolveIndex_(t);
        if (i) return i.getIteratorFrom(e, (s) => s);
        {
            const s = this.children_.getIteratorFrom(e.name, v.Wrap);
            let r = s.peek();
            for (; r != null && t.compare(r, e) < 0; ) (s.getNext(), (r = s.peek()));
            return s;
        }
    }
    getReverseIterator(e) {
        return this.getReverseIteratorFrom(e.maxPost(), e);
    }
    getReverseIteratorFrom(e, t) {
        const i = this.resolveIndex_(t);
        if (i) return i.getReverseIteratorFrom(e, (s) => s);
        {
            const s = this.children_.getReverseIteratorFrom(e.name, v.Wrap);
            let r = s.peek();
            for (; r != null && t.compare(r, e) > 0; ) (s.getNext(), (r = s.peek()));
            return s;
        }
    }
    compareTo(e) {
        return this.isEmpty() ? (e.isEmpty() ? 0 : -1) : e.isLeafNode() || e.isEmpty() ? 1 : e === Ht ? -1 : 0;
    }
    withIndex(e) {
        if (e === ke || this.indexMap_.hasIndex(e)) return this;
        {
            const t = this.indexMap_.addIndex(e, this.children_);
            return new m(this.children_, this.priorityNode_, t);
        }
    }
    isIndexed(e) {
        return e === ke || this.indexMap_.hasIndex(e);
    }
    equals(e) {
        if (e === this) return !0;
        if (e.isLeafNode()) return !1;
        {
            const t = e;
            if (this.getPriority().equals(t.getPriority()))
                if (this.children_.count() === t.children_.count()) {
                    const i = this.getIterator(P),
                        s = t.getIterator(P);
                    let r = i.getNext(),
                        o = s.getNext();
                    for (; r && o; ) {
                        if (r.name !== o.name || !r.node.equals(o.node)) return !1;
                        ((r = i.getNext()), (o = s.getNext()));
                    }
                    return r === null && o === null;
                } else return !1;
            else return !1;
        }
    }
    resolveIndex_(e) {
        return e === ke ? null : this.indexMap_.get(e.toString());
    }
}
m.INTEGER_REGEXP_ = /^(0|[1-9]\d*)$/;
class Jd extends m {
    constructor() {
        super(new U($i), m.EMPTY_NODE, ne.Default);
    }
    compareTo(e) {
        return e === this ? 0 : 1;
    }
    equals(e) {
        return e === this;
    }
    getPriority() {
        return this;
    }
    getImmediateChild(e) {
        return m.EMPTY_NODE;
    }
    isEmpty() {
        return !1;
    }
}
const Ht = new Jd();
Object.defineProperties(v, { MIN: { value: new v(Me, m.EMPTY_NODE) }, MAX: { value: new v(Ee, Ht) } });
ia.__EMPTY_NODE = m.EMPTY_NODE;
O.__childrenNodeConstructor = m;
qd(Ht);
zd(Ht);
const Xd = !0;
function L(n, e = null) {
    if (n === null) return m.EMPTY_NODE;
    if (
        (typeof n == "object" && ".priority" in n && (e = n[".priority"]),
        f(e === null || typeof e == "string" || typeof e == "number" || (typeof e == "object" && ".sv" in e), "Invalid priority type found: " + typeof e),
        typeof n == "object" && ".value" in n && n[".value"] !== null && (n = n[".value"]),
        typeof n != "object" || ".sv" in n)
    ) {
        const t = n;
        return new O(t, L(e));
    }
    if (!(n instanceof Array) && Xd) {
        const t = [];
        let i = !1;
        if (
            (W(n, (o, a) => {
                if (o.substring(0, 1) !== ".") {
                    const c = L(a);
                    c.isEmpty() || ((i = i || !c.getPriority().isEmpty()), t.push(new v(o, c)));
                }
            }),
            t.length === 0)
        )
            return m.EMPTY_NODE;
        const r = pn(t, Gd, (o) => o.name, $i);
        if (i) {
            const o = pn(t, P.getCompare());
            return new m(r, L(e), new ne({ ".priority": o }, { ".priority": P }));
        } else return new m(r, L(e), ne.Default);
    } else {
        let t = m.EMPTY_NODE;
        return (
            W(n, (i, s) => {
                if (X(n, i) && i.substring(0, 1) !== ".") {
                    const r = L(s);
                    (r.isLeafNode() || !r.isEmpty()) && (t = t.updateImmediateChild(i, r));
                }
            }),
            t.updatePriority(L(e))
        );
    }
}
jd(L);
class Gi extends kn {
    constructor(e) {
        (super(), (this.indexPath_ = e), f(!E(e) && I(e) !== ".priority", "Can't create PathIndex with empty path or .priority key"));
    }
    extractChild(e) {
        return e.getChild(this.indexPath_);
    }
    isDefinedOn(e) {
        return !e.getChild(this.indexPath_).isEmpty();
    }
    compare(e, t) {
        const i = this.extractChild(e.node),
            s = this.extractChild(t.node),
            r = i.compareTo(s);
        return r === 0 ? st(e.name, t.name) : r;
    }
    makePost(e, t) {
        const i = L(e),
            s = m.EMPTY_NODE.updateChild(this.indexPath_, i);
        return new v(t, s);
    }
    maxPost() {
        const e = m.EMPTY_NODE.updateChild(this.indexPath_, Ht);
        return new v(Ee, e);
    }
    toString() {
        return Zo(this.indexPath_, 0).join("/");
    }
}
class Zd extends kn {
    compare(e, t) {
        const i = e.node.compareTo(t.node);
        return i === 0 ? st(e.name, t.name) : i;
    }
    isDefinedOn(e) {
        return !0;
    }
    indexedValueChanged(e, t) {
        return !e.equals(t);
    }
    minPost() {
        return v.MIN;
    }
    maxPost() {
        return v.MAX;
    }
    makePost(e, t) {
        const i = L(e);
        return new v(t, i);
    }
    toString() {
        return ".value";
    }
}
const ca = new Zd();
function la(n) {
    return { type: "value", snapshotNode: n };
}
function Je(n, e) {
    return { type: "child_added", snapshotNode: e, childName: n };
}
function St(n, e) {
    return { type: "child_removed", snapshotNode: e, childName: n };
}
function bt(n, e, t) {
    return { type: "child_changed", snapshotNode: e, childName: n, oldSnap: t };
}
function ef(n, e) {
    return { type: "child_moved", snapshotNode: e, childName: n };
}
class qi {
    constructor(e) {
        this.index_ = e;
    }
    updateChild(e, t, i, s, r, o) {
        f(e.isIndexed(this.index_), "A node must be indexed if only a child is updated");
        const a = e.getImmediateChild(t);
        return (a.getChild(s).equals(i.getChild(s)) && a.isEmpty() === i.isEmpty()) ||
            (o != null && (i.isEmpty() ? (e.hasChild(t) ? o.trackChildChange(St(t, a)) : f(e.isLeafNode(), "A child remove without an old child only makes sense on a leaf node")) : a.isEmpty() ? o.trackChildChange(Je(t, i)) : o.trackChildChange(bt(t, i, a))), e.isLeafNode() && i.isEmpty())
            ? e
            : e.updateImmediateChild(t, i).withIndex(this.index_);
    }
    updateFullNode(e, t, i) {
        return (
            i != null &&
                (e.isLeafNode() ||
                    e.forEachChild(P, (s, r) => {
                        t.hasChild(s) || i.trackChildChange(St(s, r));
                    }),
                t.isLeafNode() ||
                    t.forEachChild(P, (s, r) => {
                        if (e.hasChild(s)) {
                            const o = e.getImmediateChild(s);
                            o.equals(r) || i.trackChildChange(bt(s, r, o));
                        } else i.trackChildChange(Je(s, r));
                    })),
            t.withIndex(this.index_)
        );
    }
    updatePriority(e, t) {
        return e.isEmpty() ? m.EMPTY_NODE : e.updatePriority(t);
    }
    filtersNodes() {
        return !1;
    }
    getIndexedFilter() {
        return this;
    }
    getIndex() {
        return this.index_;
    }
}
class Rt {
    constructor(e) {
        ((this.indexedFilter_ = new qi(e.getIndex())), (this.index_ = e.getIndex()), (this.startPost_ = Rt.getStartPost_(e)), (this.endPost_ = Rt.getEndPost_(e)), (this.startIsInclusive_ = !e.startAfterSet_), (this.endIsInclusive_ = !e.endBeforeSet_));
    }
    getStartPost() {
        return this.startPost_;
    }
    getEndPost() {
        return this.endPost_;
    }
    matches(e) {
        const t = this.startIsInclusive_ ? this.index_.compare(this.getStartPost(), e) <= 0 : this.index_.compare(this.getStartPost(), e) < 0,
            i = this.endIsInclusive_ ? this.index_.compare(e, this.getEndPost()) <= 0 : this.index_.compare(e, this.getEndPost()) < 0;
        return t && i;
    }
    updateChild(e, t, i, s, r, o) {
        return (this.matches(new v(t, i)) || (i = m.EMPTY_NODE), this.indexedFilter_.updateChild(e, t, i, s, r, o));
    }
    updateFullNode(e, t, i) {
        t.isLeafNode() && (t = m.EMPTY_NODE);
        let s = t.withIndex(this.index_);
        s = s.updatePriority(m.EMPTY_NODE);
        const r = this;
        return (
            t.forEachChild(P, (o, a) => {
                r.matches(new v(o, a)) || (s = s.updateImmediateChild(o, m.EMPTY_NODE));
            }),
            this.indexedFilter_.updateFullNode(e, s, i)
        );
    }
    updatePriority(e, t) {
        return e;
    }
    filtersNodes() {
        return !0;
    }
    getIndexedFilter() {
        return this.indexedFilter_;
    }
    getIndex() {
        return this.index_;
    }
    static getStartPost_(e) {
        if (e.hasStart()) {
            const t = e.getIndexStartName();
            return e.getIndex().makePost(e.getIndexStartValue(), t);
        } else return e.getIndex().minPost();
    }
    static getEndPost_(e) {
        if (e.hasEnd()) {
            const t = e.getIndexEndName();
            return e.getIndex().makePost(e.getIndexEndValue(), t);
        } else return e.getIndex().maxPost();
    }
}
class tf {
    constructor(e) {
        ((this.withinDirectionalStart = (t) => (this.reverse_ ? this.withinEndPost(t) : this.withinStartPost(t))),
            (this.withinDirectionalEnd = (t) => (this.reverse_ ? this.withinStartPost(t) : this.withinEndPost(t))),
            (this.withinStartPost = (t) => {
                const i = this.index_.compare(this.rangedFilter_.getStartPost(), t);
                return this.startIsInclusive_ ? i <= 0 : i < 0;
            }),
            (this.withinEndPost = (t) => {
                const i = this.index_.compare(t, this.rangedFilter_.getEndPost());
                return this.endIsInclusive_ ? i <= 0 : i < 0;
            }),
            (this.rangedFilter_ = new Rt(e)),
            (this.index_ = e.getIndex()),
            (this.limit_ = e.getLimit()),
            (this.reverse_ = !e.isViewFromLeft()),
            (this.startIsInclusive_ = !e.startAfterSet_),
            (this.endIsInclusive_ = !e.endBeforeSet_));
    }
    updateChild(e, t, i, s, r, o) {
        return (this.rangedFilter_.matches(new v(t, i)) || (i = m.EMPTY_NODE), e.getImmediateChild(t).equals(i) ? e : e.numChildren() < this.limit_ ? this.rangedFilter_.getIndexedFilter().updateChild(e, t, i, s, r, o) : this.fullLimitUpdateChild_(e, t, i, r, o));
    }
    updateFullNode(e, t, i) {
        let s;
        if (t.isLeafNode() || t.isEmpty()) s = m.EMPTY_NODE.withIndex(this.index_);
        else if (this.limit_ * 2 < t.numChildren() && t.isIndexed(this.index_)) {
            s = m.EMPTY_NODE.withIndex(this.index_);
            let r;
            this.reverse_ ? (r = t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(), this.index_)) : (r = t.getIteratorFrom(this.rangedFilter_.getStartPost(), this.index_));
            let o = 0;
            for (; r.hasNext() && o < this.limit_; ) {
                const a = r.getNext();
                if (this.withinDirectionalStart(a))
                    if (this.withinDirectionalEnd(a)) ((s = s.updateImmediateChild(a.name, a.node)), o++);
                    else break;
                else continue;
            }
        } else {
            ((s = t.withIndex(this.index_)), (s = s.updatePriority(m.EMPTY_NODE)));
            let r;
            this.reverse_ ? (r = s.getReverseIterator(this.index_)) : (r = s.getIterator(this.index_));
            let o = 0;
            for (; r.hasNext(); ) {
                const a = r.getNext();
                o < this.limit_ && this.withinDirectionalStart(a) && this.withinDirectionalEnd(a) ? o++ : (s = s.updateImmediateChild(a.name, m.EMPTY_NODE));
            }
        }
        return this.rangedFilter_.getIndexedFilter().updateFullNode(e, s, i);
    }
    updatePriority(e, t) {
        return e;
    }
    filtersNodes() {
        return !0;
    }
    getIndexedFilter() {
        return this.rangedFilter_.getIndexedFilter();
    }
    getIndex() {
        return this.index_;
    }
    fullLimitUpdateChild_(e, t, i, s, r) {
        let o;
        if (this.reverse_) {
            const u = this.index_.getCompare();
            o = (d, _) => u(_, d);
        } else o = this.index_.getCompare();
        const a = e;
        f(a.numChildren() === this.limit_, "");
        const c = new v(t, i),
            l = this.reverse_ ? a.getFirstChild(this.index_) : a.getLastChild(this.index_),
            h = this.rangedFilter_.matches(c);
        if (a.hasChild(t)) {
            const u = a.getImmediateChild(t);
            let d = s.getChildAfterChild(this.index_, l, this.reverse_);
            for (; d != null && (d.name === t || a.hasChild(d.name)); ) d = s.getChildAfterChild(this.index_, d, this.reverse_);
            const _ = d == null ? 1 : o(d, c);
            if (h && !i.isEmpty() && _ >= 0) return (r?.trackChildChange(bt(t, i, u)), a.updateImmediateChild(t, i));
            {
                r?.trackChildChange(St(t, u));
                const y = a.updateImmediateChild(t, m.EMPTY_NODE);
                return d != null && this.rangedFilter_.matches(d) ? (r?.trackChildChange(Je(d.name, d.node)), y.updateImmediateChild(d.name, d.node)) : y;
            }
        } else return i.isEmpty() ? e : h && o(l, c) >= 0 ? (r != null && (r.trackChildChange(St(l.name, l.node)), r.trackChildChange(Je(t, i))), a.updateImmediateChild(t, i).updateImmediateChild(l.name, m.EMPTY_NODE)) : e;
    }
}
class ji {
    constructor() {
        ((this.limitSet_ = !1),
            (this.startSet_ = !1),
            (this.startNameSet_ = !1),
            (this.startAfterSet_ = !1),
            (this.endSet_ = !1),
            (this.endNameSet_ = !1),
            (this.endBeforeSet_ = !1),
            (this.limit_ = 0),
            (this.viewFrom_ = ""),
            (this.indexStartValue_ = null),
            (this.indexStartName_ = ""),
            (this.indexEndValue_ = null),
            (this.indexEndName_ = ""),
            (this.index_ = P));
    }
    hasStart() {
        return this.startSet_;
    }
    isViewFromLeft() {
        return this.viewFrom_ === "" ? this.startSet_ : this.viewFrom_ === "l";
    }
    getIndexStartValue() {
        return (f(this.startSet_, "Only valid if start has been set"), this.indexStartValue_);
    }
    getIndexStartName() {
        return (f(this.startSet_, "Only valid if start has been set"), this.startNameSet_ ? this.indexStartName_ : Me);
    }
    hasEnd() {
        return this.endSet_;
    }
    getIndexEndValue() {
        return (f(this.endSet_, "Only valid if end has been set"), this.indexEndValue_);
    }
    getIndexEndName() {
        return (f(this.endSet_, "Only valid if end has been set"), this.endNameSet_ ? this.indexEndName_ : Ee);
    }
    hasLimit() {
        return this.limitSet_;
    }
    hasAnchoredLimit() {
        return this.limitSet_ && this.viewFrom_ !== "";
    }
    getLimit() {
        return (f(this.limitSet_, "Only valid if limit has been set"), this.limit_);
    }
    getIndex() {
        return this.index_;
    }
    loadsAllData() {
        return !(this.startSet_ || this.endSet_ || this.limitSet_);
    }
    isDefault() {
        return this.loadsAllData() && this.index_ === P;
    }
    copy() {
        const e = new ji();
        return (
            (e.limitSet_ = this.limitSet_),
            (e.limit_ = this.limit_),
            (e.startSet_ = this.startSet_),
            (e.startAfterSet_ = this.startAfterSet_),
            (e.indexStartValue_ = this.indexStartValue_),
            (e.startNameSet_ = this.startNameSet_),
            (e.indexStartName_ = this.indexStartName_),
            (e.endSet_ = this.endSet_),
            (e.endBeforeSet_ = this.endBeforeSet_),
            (e.indexEndValue_ = this.indexEndValue_),
            (e.endNameSet_ = this.endNameSet_),
            (e.indexEndName_ = this.indexEndName_),
            (e.index_ = this.index_),
            (e.viewFrom_ = this.viewFrom_),
            e
        );
    }
}
function nf(n) {
    return n.loadsAllData() ? new qi(n.getIndex()) : n.hasLimit() ? new tf(n) : new Rt(n);
}
function sf(n, e, t) {
    const i = n.copy();
    return ((i.startSet_ = !0), e === void 0 && (e = null), (i.indexStartValue_ = e), t != null ? ((i.startNameSet_ = !0), (i.indexStartName_ = t)) : ((i.startNameSet_ = !1), (i.indexStartName_ = "")), i);
}
function rf(n, e, t) {
    const i = n.copy();
    return ((i.endSet_ = !0), e === void 0 && (e = null), (i.indexEndValue_ = e), t !== void 0 ? ((i.endNameSet_ = !0), (i.indexEndName_ = t)) : ((i.endNameSet_ = !1), (i.indexEndName_ = "")), i);
}
function of(n, e) {
    const t = n.copy();
    return ((t.index_ = e), t);
}
function pr(n) {
    const e = {};
    if (n.isDefault()) return e;
    let t;
    if ((n.index_ === P ? (t = "$priority") : n.index_ === ca ? (t = "$value") : n.index_ === ke ? (t = "$key") : (f(n.index_ instanceof Gi, "Unrecognized index type!"), (t = n.index_.toString())), (e.orderBy = A(t)), n.startSet_)) {
        const i = n.startAfterSet_ ? "startAfter" : "startAt";
        ((e[i] = A(n.indexStartValue_)), n.startNameSet_ && (e[i] += "," + A(n.indexStartName_)));
    }
    if (n.endSet_) {
        const i = n.endBeforeSet_ ? "endBefore" : "endAt";
        ((e[i] = A(n.indexEndValue_)), n.endNameSet_ && (e[i] += "," + A(n.indexEndName_)));
    }
    return (n.limitSet_ && (n.isViewFromLeft() ? (e.limitToFirst = n.limit_) : (e.limitToLast = n.limit_)), e);
}
function _r(n) {
    const e = {};
    if ((n.startSet_ && ((e.sp = n.indexStartValue_), n.startNameSet_ && (e.sn = n.indexStartName_), (e.sin = !n.startAfterSet_)), n.endSet_ && ((e.ep = n.indexEndValue_), n.endNameSet_ && (e.en = n.indexEndName_), (e.ein = !n.endBeforeSet_)), n.limitSet_)) {
        e.l = n.limit_;
        let t = n.viewFrom_;
        (t === "" && (n.isViewFromLeft() ? (t = "l") : (t = "r")), (e.vf = t));
    }
    return (n.index_ !== P && (e.i = n.index_.toString()), e);
}
class _n extends Qo {
    reportStats(e) {
        throw new Error("Method not implemented.");
    }
    static getListenId_(e, t) {
        return t !== void 0 ? "tag$" + t : (f(e._queryParams.isDefault(), "should have a tag if it's not a default query."), e._path.toString());
    }
    constructor(e, t, i, s) {
        (super(), (this.repoInfo_ = e), (this.onDataUpdate_ = t), (this.authTokenProvider_ = i), (this.appCheckTokenProvider_ = s), (this.log_ = Wt("p:rest:")), (this.listens_ = {}));
    }
    listen(e, t, i, s) {
        const r = e._path.toString();
        this.log_("Listen called for " + r + " " + e._queryIdentifier);
        const o = _n.getListenId_(e, i),
            a = {};
        this.listens_[o] = a;
        const c = pr(e._queryParams);
        this.restRequest_(r + ".json", c, (l, h) => {
            let u = h;
            if ((l === 404 && ((u = null), (l = null)), l === null && this.onDataUpdate_(r, u, !1, i), ze(this.listens_, o) === a)) {
                let d;
                (l ? (l === 401 ? (d = "permission_denied") : (d = "rest_error:" + l)) : (d = "ok"), s(d, null));
            }
        });
    }
    unlisten(e, t) {
        const i = _n.getListenId_(e, t);
        delete this.listens_[i];
    }
    get(e) {
        const t = pr(e._queryParams),
            i = e._path.toString(),
            s = new Tn();
        return (
            this.restRequest_(i + ".json", t, (r, o) => {
                let a = o;
                (r === 404 && ((a = null), (r = null)), r === null ? (this.onDataUpdate_(i, a, !1, null), s.resolve(a)) : s.reject(new Error(a)));
            }),
            s.promise
        );
    }
    refreshAuthToken(e) {}
    restRequest_(e, t = {}, i) {
        return (
            (t.format = "export"),
            Promise.all([this.authTokenProvider_.getToken(!1), this.appCheckTokenProvider_.getToken(!1)]).then(([s, r]) => {
                (s && s.accessToken && (t.auth = s.accessToken), r && r.token && (t.ac = r.token));
                const o = (this.repoInfo_.secure ? "https://" : "http://") + this.repoInfo_.host + e + "?ns=" + this.repoInfo_.namespace + et(t);
                this.log_("Sending REST request for " + o);
                const a = new XMLHttpRequest();
                ((a.onreadystatechange = () => {
                    if (i && a.readyState === 4) {
                        this.log_("REST Response for " + o + " received. status:", a.status, "response:", a.responseText);
                        let c = null;
                        if (a.status >= 200 && a.status < 300) {
                            try {
                                c = vt(a.responseText);
                            } catch {
                                B("Failed to parse JSON response for " + o + ": " + a.responseText);
                            }
                            i(null, c);
                        } else (a.status !== 401 && a.status !== 404 && B("Got unsuccessful REST response for " + o + " Status: " + a.status), i(a.status));
                        i = null;
                    }
                }),
                    a.open("GET", o, !0),
                    a.send());
            })
        );
    }
}
class af {
    constructor() {
        this.rootNode_ = m.EMPTY_NODE;
    }
    getNode(e) {
        return this.rootNode_.getChild(e);
    }
    updateSnapshot(e, t) {
        this.rootNode_ = this.rootNode_.updateChild(e, t);
    }
}
function gn() {
    return { value: null, children: new Map() };
}
function ha(n, e, t) {
    if (E(e)) ((n.value = t), n.children.clear());
    else if (n.value !== null) n.value = n.value.updateChild(e, t);
    else {
        const i = I(e);
        n.children.has(i) || n.children.set(i, gn());
        const s = n.children.get(i);
        ((e = b(e)), ha(s, e, t));
    }
}
function fi(n, e, t) {
    n.value !== null
        ? t(e, n.value)
        : cf(n, (i, s) => {
              const r = new T(e.toString() + "/" + i);
              fi(s, r, t);
          });
}
function cf(n, e) {
    n.children.forEach((t, i) => {
        e(i, t);
    });
}
class lf {
    constructor(e) {
        ((this.collection_ = e), (this.last_ = null));
    }
    get() {
        const e = this.collection_.get(),
            t = { ...e };
        return (
            this.last_ &&
                W(this.last_, (i, s) => {
                    t[i] = t[i] - s;
                }),
            (this.last_ = e),
            t
        );
    }
}
const gr = 10 * 1e3,
    hf = 30 * 1e3,
    uf = 300 * 1e3;
class df {
    constructor(e, t) {
        ((this.server_ = t), (this.statsToReport_ = {}), (this.statsListener_ = new lf(e)));
        const i = gr + (hf - gr) * Math.random();
        gt(this.reportStats_.bind(this), Math.floor(i));
    }
    reportStats_() {
        const e = this.statsListener_.get(),
            t = {};
        let i = !1;
        (W(e, (s, r) => {
            r > 0 && X(this.statsToReport_, s) && ((t[s] = r), (i = !0));
        }),
            i && this.server_.reportStats(t),
            gt(this.reportStats_.bind(this), Math.floor(Math.random() * 2 * uf)));
    }
}
var j;
(function (n) {
    ((n[(n.OVERWRITE = 0)] = "OVERWRITE"), (n[(n.MERGE = 1)] = "MERGE"), (n[(n.ACK_USER_WRITE = 2)] = "ACK_USER_WRITE"), (n[(n.LISTEN_COMPLETE = 3)] = "LISTEN_COMPLETE"));
})(j || (j = {}));
function ua() {
    return { fromUser: !0, fromServer: !1, queryId: null, tagged: !1 };
}
function zi() {
    return { fromUser: !1, fromServer: !0, queryId: null, tagged: !1 };
}
function Ki(n) {
    return { fromUser: !1, fromServer: !0, queryId: n, tagged: !0 };
}
class mn {
    constructor(e, t, i) {
        ((this.path = e), (this.affectedTree = t), (this.revert = i), (this.type = j.ACK_USER_WRITE), (this.source = ua()));
    }
    operationForChild(e) {
        if (E(this.path)) {
            if (this.affectedTree.value != null) return (f(this.affectedTree.children.isEmpty(), "affectedTree should not have overlapping affected paths."), this);
            {
                const t = this.affectedTree.subtree(new T(e));
                return new mn(w(), t, this.revert);
            }
        } else return (f(I(this.path) === e, "operationForChild called for unrelated child."), new mn(b(this.path), this.affectedTree, this.revert));
    }
}
class Pt {
    constructor(e, t) {
        ((this.source = e), (this.path = t), (this.type = j.LISTEN_COMPLETE));
    }
    operationForChild(e) {
        return E(this.path) ? new Pt(this.source, w()) : new Pt(this.source, b(this.path));
    }
}
class xe {
    constructor(e, t, i) {
        ((this.source = e), (this.path = t), (this.snap = i), (this.type = j.OVERWRITE));
    }
    operationForChild(e) {
        return E(this.path) ? new xe(this.source, w(), this.snap.getImmediateChild(e)) : new xe(this.source, b(this.path), this.snap);
    }
}
class At {
    constructor(e, t, i) {
        ((this.source = e), (this.path = t), (this.children = i), (this.type = j.MERGE));
    }
    operationForChild(e) {
        if (E(this.path)) {
            const t = this.children.subtree(new T(e));
            return t.isEmpty() ? null : t.value ? new xe(this.source, w(), t.value) : new At(this.source, w(), t);
        } else return (f(I(this.path) === e, "Can't get a merge for a child not on the path of the operation"), new At(this.source, b(this.path), this.children));
    }
    toString() {
        return "Operation(" + this.path + ": " + this.source.toString() + " merge: " + this.children.toString() + ")";
    }
}
class Ie {
    constructor(e, t, i) {
        ((this.node_ = e), (this.fullyInitialized_ = t), (this.filtered_ = i));
    }
    isFullyInitialized() {
        return this.fullyInitialized_;
    }
    isFiltered() {
        return this.filtered_;
    }
    isCompleteForPath(e) {
        if (E(e)) return this.isFullyInitialized() && !this.filtered_;
        const t = I(e);
        return this.isCompleteForChild(t);
    }
    isCompleteForChild(e) {
        return (this.isFullyInitialized() && !this.filtered_) || this.node_.hasChild(e);
    }
    getNode() {
        return this.node_;
    }
}
class ff {
    constructor(e) {
        ((this.query_ = e), (this.index_ = this.query_._queryParams.getIndex()));
    }
}
function pf(n, e, t, i) {
    const s = [],
        r = [];
    return (
        e.forEach((o) => {
            o.type === "child_changed" && n.index_.indexedValueChanged(o.oldSnap, o.snapshotNode) && r.push(ef(o.childName, o.snapshotNode));
        }),
        ht(n, s, "child_removed", e, i, t),
        ht(n, s, "child_added", e, i, t),
        ht(n, s, "child_moved", r, i, t),
        ht(n, s, "child_changed", e, i, t),
        ht(n, s, "value", e, i, t),
        s
    );
}
function ht(n, e, t, i, s, r) {
    const o = i.filter((a) => a.type === t);
    (o.sort((a, c) => gf(n, a, c)),
        o.forEach((a) => {
            const c = _f(n, a, r);
            s.forEach((l) => {
                l.respondsTo(a.type) && e.push(l.createEvent(c, n.query_));
            });
        }));
}
function _f(n, e, t) {
    return (e.type === "value" || e.type === "child_removed" || (e.prevName = t.getPredecessorChildName(e.childName, e.snapshotNode, n.index_)), e);
}
function gf(n, e, t) {
    if (e.childName == null || t.childName == null) throw Ze("Should only compare child_ events.");
    const i = new v(e.childName, e.snapshotNode),
        s = new v(t.childName, t.snapshotNode);
    return n.index_.compare(i, s);
}
function Nn(n, e) {
    return { eventCache: n, serverCache: e };
}
function mt(n, e, t, i) {
    return Nn(new Ie(e, t, i), n.serverCache);
}
function da(n, e, t, i) {
    return Nn(n.eventCache, new Ie(e, t, i));
}
function yn(n) {
    return n.eventCache.isFullyInitialized() ? n.eventCache.getNode() : null;
}
function Fe(n) {
    return n.serverCache.isFullyInitialized() ? n.serverCache.getNode() : null;
}
let Xn;
const mf = () => (Xn || (Xn = new U(td)), Xn);
class R {
    static fromObject(e) {
        let t = new R(null);
        return (
            W(e, (i, s) => {
                t = t.set(new T(i), s);
            }),
            t
        );
    }
    constructor(e, t = mf()) {
        ((this.value = e), (this.children = t));
    }
    isEmpty() {
        return this.value === null && this.children.isEmpty();
    }
    findRootMostMatchingPathAndValue(e, t) {
        if (this.value != null && t(this.value)) return { path: w(), value: this.value };
        if (E(e)) return null;
        {
            const i = I(e),
                s = this.children.get(i);
            if (s !== null) {
                const r = s.findRootMostMatchingPathAndValue(b(e), t);
                return r != null ? { path: k(new T(i), r.path), value: r.value } : null;
            } else return null;
        }
    }
    findRootMostValueAndPath(e) {
        return this.findRootMostMatchingPathAndValue(e, () => !0);
    }
    subtree(e) {
        if (E(e)) return this;
        {
            const t = I(e),
                i = this.children.get(t);
            return i !== null ? i.subtree(b(e)) : new R(null);
        }
    }
    set(e, t) {
        if (E(e)) return new R(t, this.children);
        {
            const i = I(e),
                r = (this.children.get(i) || new R(null)).set(b(e), t),
                o = this.children.insert(i, r);
            return new R(this.value, o);
        }
    }
    remove(e) {
        if (E(e)) return this.children.isEmpty() ? new R(null) : new R(null, this.children);
        {
            const t = I(e),
                i = this.children.get(t);
            if (i) {
                const s = i.remove(b(e));
                let r;
                return (s.isEmpty() ? (r = this.children.remove(t)) : (r = this.children.insert(t, s)), this.value === null && r.isEmpty() ? new R(null) : new R(this.value, r));
            } else return this;
        }
    }
    get(e) {
        if (E(e)) return this.value;
        {
            const t = I(e),
                i = this.children.get(t);
            return i ? i.get(b(e)) : null;
        }
    }
    setTree(e, t) {
        if (E(e)) return t;
        {
            const i = I(e),
                r = (this.children.get(i) || new R(null)).setTree(b(e), t);
            let o;
            return (r.isEmpty() ? (o = this.children.remove(i)) : (o = this.children.insert(i, r)), new R(this.value, o));
        }
    }
    fold(e) {
        return this.fold_(w(), e);
    }
    fold_(e, t) {
        const i = {};
        return (
            this.children.inorderTraversal((s, r) => {
                i[s] = r.fold_(k(e, s), t);
            }),
            t(e, this.value, i)
        );
    }
    findOnPath(e, t) {
        return this.findOnPath_(e, w(), t);
    }
    findOnPath_(e, t, i) {
        const s = this.value ? i(t, this.value) : !1;
        if (s) return s;
        if (E(e)) return null;
        {
            const r = I(e),
                o = this.children.get(r);
            return o ? o.findOnPath_(b(e), k(t, r), i) : null;
        }
    }
    foreachOnPath(e, t) {
        return this.foreachOnPath_(e, w(), t);
    }
    foreachOnPath_(e, t, i) {
        if (E(e)) return this;
        {
            this.value && i(t, this.value);
            const s = I(e),
                r = this.children.get(s);
            return r ? r.foreachOnPath_(b(e), k(t, s), i) : new R(null);
        }
    }
    foreach(e) {
        this.foreach_(w(), e);
    }
    foreach_(e, t) {
        (this.children.inorderTraversal((i, s) => {
            s.foreach_(k(e, i), t);
        }),
            this.value && t(e, this.value));
    }
    foreachChild(e) {
        this.children.inorderTraversal((t, i) => {
            i.value && e(t, i.value);
        });
    }
}
class K {
    constructor(e) {
        this.writeTree_ = e;
    }
    static empty() {
        return new K(new R(null));
    }
}
function yt(n, e, t) {
    if (E(e)) return new K(new R(t));
    {
        const i = n.writeTree_.findRootMostValueAndPath(e);
        if (i != null) {
            const s = i.path;
            let r = i.value;
            const o = x(s, e);
            return ((r = r.updateChild(o, t)), new K(n.writeTree_.set(s, r)));
        } else {
            const s = new R(t),
                r = n.writeTree_.setTree(e, s);
            return new K(r);
        }
    }
}
function mr(n, e, t) {
    let i = n;
    return (
        W(t, (s, r) => {
            i = yt(i, k(e, s), r);
        }),
        i
    );
}
function yr(n, e) {
    if (E(e)) return K.empty();
    {
        const t = n.writeTree_.setTree(e, new R(null));
        return new K(t);
    }
}
function pi(n, e) {
    return We(n, e) != null;
}
function We(n, e) {
    const t = n.writeTree_.findRootMostValueAndPath(e);
    return t != null ? n.writeTree_.get(t.path).getChild(x(t.path, e)) : null;
}
function Er(n) {
    const e = [],
        t = n.writeTree_.value;
    return (
        t != null
            ? t.isLeafNode() ||
              t.forEachChild(P, (i, s) => {
                  e.push(new v(i, s));
              })
            : n.writeTree_.children.inorderTraversal((i, s) => {
                  s.value != null && e.push(new v(i, s.value));
              }),
        e
    );
}
function me(n, e) {
    if (E(e)) return n;
    {
        const t = We(n, e);
        return t != null ? new K(new R(t)) : new K(n.writeTree_.subtree(e));
    }
}
function _i(n) {
    return n.writeTree_.isEmpty();
}
function Xe(n, e) {
    return fa(w(), n.writeTree_, e);
}
function fa(n, e, t) {
    if (e.value != null) return t.updateChild(n, e.value);
    {
        let i = null;
        return (
            e.children.inorderTraversal((s, r) => {
                s === ".priority" ? (f(r.value !== null, "Priority writes must always be leaf nodes"), (i = r.value)) : (t = fa(k(n, s), r, t));
            }),
            !t.getChild(n).isEmpty() && i !== null && (t = t.updateChild(k(n, ".priority"), i)),
            t
        );
    }
}
function On(n, e) {
    return ma(e, n);
}
function yf(n, e, t, i, s) {
    (f(i > n.lastWriteId, "Stacking an older write on top of newer ones"), s === void 0 && (s = !0), n.allWrites.push({ path: e, snap: t, writeId: i, visible: s }), s && (n.visibleWrites = yt(n.visibleWrites, e, t)), (n.lastWriteId = i));
}
function Ef(n, e) {
    for (let t = 0; t < n.allWrites.length; t++) {
        const i = n.allWrites[t];
        if (i.writeId === e) return i;
    }
    return null;
}
function vf(n, e) {
    const t = n.allWrites.findIndex((a) => a.writeId === e);
    f(t >= 0, "removeWrite called with nonexistent writeId.");
    const i = n.allWrites[t];
    n.allWrites.splice(t, 1);
    let s = i.visible,
        r = !1,
        o = n.allWrites.length - 1;
    for (; s && o >= 0; ) {
        const a = n.allWrites[o];
        (a.visible && (o >= t && If(a, i.path) ? (s = !1) : q(i.path, a.path) && (r = !0)), o--);
    }
    if (s) {
        if (r) return (wf(n), !0);
        if (i.snap) n.visibleWrites = yr(n.visibleWrites, i.path);
        else {
            const a = i.children;
            W(a, (c) => {
                n.visibleWrites = yr(n.visibleWrites, k(i.path, c));
            });
        }
        return !0;
    } else return !1;
}
function If(n, e) {
    if (n.snap) return q(n.path, e);
    for (const t in n.children) if (n.children.hasOwnProperty(t) && q(k(n.path, t), e)) return !0;
    return !1;
}
function wf(n) {
    ((n.visibleWrites = pa(n.allWrites, Cf, w())), n.allWrites.length > 0 ? (n.lastWriteId = n.allWrites[n.allWrites.length - 1].writeId) : (n.lastWriteId = -1));
}
function Cf(n) {
    return n.visible;
}
function pa(n, e, t) {
    let i = K.empty();
    for (let s = 0; s < n.length; ++s) {
        const r = n[s];
        if (e(r)) {
            const o = r.path;
            let a;
            if (r.snap) q(t, o) ? ((a = x(t, o)), (i = yt(i, a, r.snap))) : q(o, t) && ((a = x(o, t)), (i = yt(i, w(), r.snap.getChild(a))));
            else if (r.children) {
                if (q(t, o)) ((a = x(t, o)), (i = mr(i, a, r.children)));
                else if (q(o, t))
                    if (((a = x(o, t)), E(a))) i = mr(i, w(), r.children);
                    else {
                        const c = ze(r.children, I(a));
                        if (c) {
                            const l = c.getChild(b(a));
                            i = yt(i, w(), l);
                        }
                    }
            } else throw Ze("WriteRecord should have .snap or .children");
        }
    }
    return i;
}
function _a(n, e, t, i, s) {
    if (!i && !s) {
        const r = We(n.visibleWrites, e);
        if (r != null) return r;
        {
            const o = me(n.visibleWrites, e);
            if (_i(o)) return t;
            if (t == null && !pi(o, w())) return null;
            {
                const a = t || m.EMPTY_NODE;
                return Xe(o, a);
            }
        }
    } else {
        const r = me(n.visibleWrites, e);
        if (!s && _i(r)) return t;
        if (!s && t == null && !pi(r, w())) return null;
        {
            const o = function (l) {
                    return (l.visible || s) && (!i || !~i.indexOf(l.writeId)) && (q(l.path, e) || q(e, l.path));
                },
                a = pa(n.allWrites, o, e),
                c = t || m.EMPTY_NODE;
            return Xe(a, c);
        }
    }
}
function Tf(n, e, t) {
    let i = m.EMPTY_NODE;
    const s = We(n.visibleWrites, e);
    if (s)
        return (
            s.isLeafNode() ||
                s.forEachChild(P, (r, o) => {
                    i = i.updateImmediateChild(r, o);
                }),
            i
        );
    if (t) {
        const r = me(n.visibleWrites, e);
        return (
            t.forEachChild(P, (o, a) => {
                const c = Xe(me(r, new T(o)), a);
                i = i.updateImmediateChild(o, c);
            }),
            Er(r).forEach((o) => {
                i = i.updateImmediateChild(o.name, o.node);
            }),
            i
        );
    } else {
        const r = me(n.visibleWrites, e);
        return (
            Er(r).forEach((o) => {
                i = i.updateImmediateChild(o.name, o.node);
            }),
            i
        );
    }
}
function Sf(n, e, t, i, s) {
    f(i || s, "Either existingEventSnap or existingServerSnap must exist");
    const r = k(e, t);
    if (pi(n.visibleWrites, r)) return null;
    {
        const o = me(n.visibleWrites, r);
        return _i(o) ? s.getChild(t) : Xe(o, s.getChild(t));
    }
}
function bf(n, e, t, i) {
    const s = k(e, t),
        r = We(n.visibleWrites, s);
    if (r != null) return r;
    if (i.isCompleteForChild(t)) {
        const o = me(n.visibleWrites, s);
        return Xe(o, i.getNode().getImmediateChild(t));
    } else return null;
}
function Rf(n, e) {
    return We(n.visibleWrites, e);
}
function Pf(n, e, t, i, s, r, o) {
    let a;
    const c = me(n.visibleWrites, e),
        l = We(c, w());
    if (l != null) a = l;
    else if (t != null) a = Xe(c, t);
    else return [];
    if (((a = a.withIndex(o)), !a.isEmpty() && !a.isLeafNode())) {
        const h = [],
            u = o.getCompare(),
            d = r ? a.getReverseIteratorFrom(i, o) : a.getIteratorFrom(i, o);
        let _ = d.getNext();
        for (; _ && h.length < s; ) (u(_, i) !== 0 && h.push(_), (_ = d.getNext()));
        return h;
    } else return [];
}
function Af() {
    return { visibleWrites: K.empty(), allWrites: [], lastWriteId: -1 };
}
function En(n, e, t, i) {
    return _a(n.writeTree, n.treePath, e, t, i);
}
function Yi(n, e) {
    return Tf(n.writeTree, n.treePath, e);
}
function vr(n, e, t, i) {
    return Sf(n.writeTree, n.treePath, e, t, i);
}
function vn(n, e) {
    return Rf(n.writeTree, k(n.treePath, e));
}
function kf(n, e, t, i, s, r) {
    return Pf(n.writeTree, n.treePath, e, t, i, s, r);
}
function Qi(n, e, t) {
    return bf(n.writeTree, n.treePath, e, t);
}
function ga(n, e) {
    return ma(k(n.treePath, e), n.writeTree);
}
function ma(n, e) {
    return { treePath: n, writeTree: e };
}
class Nf {
    constructor() {
        this.changeMap = new Map();
    }
    trackChildChange(e) {
        const t = e.type,
            i = e.childName;
        (f(t === "child_added" || t === "child_changed" || t === "child_removed", "Only child changes supported for tracking"), f(i !== ".priority", "Only non-priority child changes can be tracked."));
        const s = this.changeMap.get(i);
        if (s) {
            const r = s.type;
            if (t === "child_added" && r === "child_removed") this.changeMap.set(i, bt(i, e.snapshotNode, s.snapshotNode));
            else if (t === "child_removed" && r === "child_added") this.changeMap.delete(i);
            else if (t === "child_removed" && r === "child_changed") this.changeMap.set(i, St(i, s.oldSnap));
            else if (t === "child_changed" && r === "child_added") this.changeMap.set(i, Je(i, e.snapshotNode));
            else if (t === "child_changed" && r === "child_changed") this.changeMap.set(i, bt(i, e.snapshotNode, s.oldSnap));
            else throw Ze("Illegal combination of changes: " + e + " occurred after " + s);
        } else this.changeMap.set(i, e);
    }
    getChanges() {
        return Array.from(this.changeMap.values());
    }
}
class Of {
    getCompleteChild(e) {
        return null;
    }
    getChildAfterChild(e, t, i) {
        return null;
    }
}
const ya = new Of();
class Ji {
    constructor(e, t, i = null) {
        ((this.writes_ = e), (this.viewCache_ = t), (this.optCompleteServerCache_ = i));
    }
    getCompleteChild(e) {
        const t = this.viewCache_.eventCache;
        if (t.isCompleteForChild(e)) return t.getNode().getImmediateChild(e);
        {
            const i = this.optCompleteServerCache_ != null ? new Ie(this.optCompleteServerCache_, !0, !1) : this.viewCache_.serverCache;
            return Qi(this.writes_, e, i);
        }
    }
    getChildAfterChild(e, t, i) {
        const s = this.optCompleteServerCache_ != null ? this.optCompleteServerCache_ : Fe(this.viewCache_),
            r = kf(this.writes_, s, t, 1, i, e);
        return r.length === 0 ? null : r[0];
    }
}
function Df(n) {
    return { filter: n };
}
function Lf(n, e) {
    (f(e.eventCache.getNode().isIndexed(n.filter.getIndex()), "Event snap not indexed"), f(e.serverCache.getNode().isIndexed(n.filter.getIndex()), "Server snap not indexed"));
}
function Mf(n, e, t, i, s) {
    const r = new Nf();
    let o, a;
    if (t.type === j.OVERWRITE) {
        const l = t;
        l.source.fromUser ? (o = gi(n, e, l.path, l.snap, i, s, r)) : (f(l.source.fromServer, "Unknown source."), (a = l.source.tagged || (e.serverCache.isFiltered() && !E(l.path))), (o = In(n, e, l.path, l.snap, i, s, a, r)));
    } else if (t.type === j.MERGE) {
        const l = t;
        l.source.fromUser ? (o = Ff(n, e, l.path, l.children, i, s, r)) : (f(l.source.fromServer, "Unknown source."), (a = l.source.tagged || e.serverCache.isFiltered()), (o = mi(n, e, l.path, l.children, i, s, a, r)));
    } else if (t.type === j.ACK_USER_WRITE) {
        const l = t;
        l.revert ? (o = Bf(n, e, l.path, i, s, r)) : (o = Uf(n, e, l.path, l.affectedTree, i, s, r));
    } else if (t.type === j.LISTEN_COMPLETE) o = Wf(n, e, t.path, i, r);
    else throw Ze("Unknown operation type: " + t.type);
    const c = r.getChanges();
    return (xf(e, o, c), { viewCache: o, changes: c });
}
function xf(n, e, t) {
    const i = e.eventCache;
    if (i.isFullyInitialized()) {
        const s = i.getNode().isLeafNode() || i.getNode().isEmpty(),
            r = yn(n);
        (t.length > 0 || !n.eventCache.isFullyInitialized() || (s && !i.getNode().equals(r)) || !i.getNode().getPriority().equals(r.getPriority())) && t.push(la(yn(e)));
    }
}
function Ea(n, e, t, i, s, r) {
    const o = e.eventCache;
    if (vn(i, t) != null) return e;
    {
        let a, c;
        if (E(t))
            if ((f(e.serverCache.isFullyInitialized(), "If change path is empty, we must have complete server data"), e.serverCache.isFiltered())) {
                const l = Fe(e),
                    h = l instanceof m ? l : m.EMPTY_NODE,
                    u = Yi(i, h);
                a = n.filter.updateFullNode(e.eventCache.getNode(), u, r);
            } else {
                const l = En(i, Fe(e));
                a = n.filter.updateFullNode(e.eventCache.getNode(), l, r);
            }
        else {
            const l = I(t);
            if (l === ".priority") {
                f(ve(t) === 1, "Can't have a priority with additional path components");
                const h = o.getNode();
                c = e.serverCache.getNode();
                const u = vr(i, t, h, c);
                u != null ? (a = n.filter.updatePriority(h, u)) : (a = o.getNode());
            } else {
                const h = b(t);
                let u;
                if (o.isCompleteForChild(l)) {
                    c = e.serverCache.getNode();
                    const d = vr(i, t, o.getNode(), c);
                    d != null ? (u = o.getNode().getImmediateChild(l).updateChild(h, d)) : (u = o.getNode().getImmediateChild(l));
                } else u = Qi(i, l, e.serverCache);
                u != null ? (a = n.filter.updateChild(o.getNode(), l, u, h, s, r)) : (a = o.getNode());
            }
        }
        return mt(e, a, o.isFullyInitialized() || E(t), n.filter.filtersNodes());
    }
}
function In(n, e, t, i, s, r, o, a) {
    const c = e.serverCache;
    let l;
    const h = o ? n.filter : n.filter.getIndexedFilter();
    if (E(t)) l = h.updateFullNode(c.getNode(), i, null);
    else if (h.filtersNodes() && !c.isFiltered()) {
        const _ = c.getNode().updateChild(t, i);
        l = h.updateFullNode(c.getNode(), _, null);
    } else {
        const _ = I(t);
        if (!c.isCompleteForPath(t) && ve(t) > 1) return e;
        const p = b(t),
            S = c.getNode().getImmediateChild(_).updateChild(p, i);
        _ === ".priority" ? (l = h.updatePriority(c.getNode(), S)) : (l = h.updateChild(c.getNode(), _, S, p, ya, null));
    }
    const u = da(e, l, c.isFullyInitialized() || E(t), h.filtersNodes()),
        d = new Ji(s, u, r);
    return Ea(n, u, t, s, d, a);
}
function gi(n, e, t, i, s, r, o) {
    const a = e.eventCache;
    let c, l;
    const h = new Ji(s, e, r);
    if (E(t)) ((l = n.filter.updateFullNode(e.eventCache.getNode(), i, o)), (c = mt(e, l, !0, n.filter.filtersNodes())));
    else {
        const u = I(t);
        if (u === ".priority") ((l = n.filter.updatePriority(e.eventCache.getNode(), i)), (c = mt(e, l, a.isFullyInitialized(), a.isFiltered())));
        else {
            const d = b(t),
                _ = a.getNode().getImmediateChild(u);
            let p;
            if (E(d)) p = i;
            else {
                const y = h.getCompleteChild(u);
                y != null ? (Xo(d) === ".priority" && y.getChild(ea(d)).isEmpty() ? (p = y) : (p = y.updateChild(d, i))) : (p = m.EMPTY_NODE);
            }
            if (_.equals(p)) c = e;
            else {
                const y = n.filter.updateChild(a.getNode(), u, p, d, h, o);
                c = mt(e, y, a.isFullyInitialized(), n.filter.filtersNodes());
            }
        }
    }
    return c;
}
function Ir(n, e) {
    return n.eventCache.isCompleteForChild(e);
}
function Ff(n, e, t, i, s, r, o) {
    let a = e;
    return (
        i.foreach((c, l) => {
            const h = k(t, c);
            Ir(e, I(h)) && (a = gi(n, a, h, l, s, r, o));
        }),
        i.foreach((c, l) => {
            const h = k(t, c);
            Ir(e, I(h)) || (a = gi(n, a, h, l, s, r, o));
        }),
        a
    );
}
function wr(n, e, t) {
    return (
        t.foreach((i, s) => {
            e = e.updateChild(i, s);
        }),
        e
    );
}
function mi(n, e, t, i, s, r, o, a) {
    if (e.serverCache.getNode().isEmpty() && !e.serverCache.isFullyInitialized()) return e;
    let c = e,
        l;
    E(t) ? (l = i) : (l = new R(null).setTree(t, i));
    const h = e.serverCache.getNode();
    return (
        l.children.inorderTraversal((u, d) => {
            if (h.hasChild(u)) {
                const _ = e.serverCache.getNode().getImmediateChild(u),
                    p = wr(n, _, d);
                c = In(n, c, new T(u), p, s, r, o, a);
            }
        }),
        l.children.inorderTraversal((u, d) => {
            const _ = !e.serverCache.isCompleteForChild(u) && d.value === null;
            if (!h.hasChild(u) && !_) {
                const p = e.serverCache.getNode().getImmediateChild(u),
                    y = wr(n, p, d);
                c = In(n, c, new T(u), y, s, r, o, a);
            }
        }),
        c
    );
}
function Uf(n, e, t, i, s, r, o) {
    if (vn(s, t) != null) return e;
    const a = e.serverCache.isFiltered(),
        c = e.serverCache;
    if (i.value != null) {
        if ((E(t) && c.isFullyInitialized()) || c.isCompleteForPath(t)) return In(n, e, t, c.getNode().getChild(t), s, r, a, o);
        if (E(t)) {
            let l = new R(null);
            return (
                c.getNode().forEachChild(ke, (h, u) => {
                    l = l.set(new T(h), u);
                }),
                mi(n, e, t, l, s, r, a, o)
            );
        } else return e;
    } else {
        let l = new R(null);
        return (
            i.foreach((h, u) => {
                const d = k(t, h);
                c.isCompleteForPath(d) && (l = l.set(h, c.getNode().getChild(d)));
            }),
            mi(n, e, t, l, s, r, a, o)
        );
    }
}
function Wf(n, e, t, i, s) {
    const r = e.serverCache,
        o = da(e, r.getNode(), r.isFullyInitialized() || E(t), r.isFiltered());
    return Ea(n, o, t, i, ya, s);
}
function Bf(n, e, t, i, s, r) {
    let o;
    if (vn(i, t) != null) return e;
    {
        const a = new Ji(i, e, s),
            c = e.eventCache.getNode();
        let l;
        if (E(t) || I(t) === ".priority") {
            let h;
            if (e.serverCache.isFullyInitialized()) h = En(i, Fe(e));
            else {
                const u = e.serverCache.getNode();
                (f(u instanceof m, "serverChildren would be complete if leaf node"), (h = Yi(i, u)));
            }
            ((h = h), (l = n.filter.updateFullNode(c, h, r)));
        } else {
            const h = I(t);
            let u = Qi(i, h, e.serverCache);
            (u == null && e.serverCache.isCompleteForChild(h) && (u = c.getImmediateChild(h)),
                u != null ? (l = n.filter.updateChild(c, h, u, b(t), a, r)) : e.eventCache.getNode().hasChild(h) ? (l = n.filter.updateChild(c, h, m.EMPTY_NODE, b(t), a, r)) : (l = c),
                l.isEmpty() && e.serverCache.isFullyInitialized() && ((o = En(i, Fe(e))), o.isLeafNode() && (l = n.filter.updateFullNode(l, o, r))));
        }
        return ((o = e.serverCache.isFullyInitialized() || vn(i, w()) != null), mt(e, l, o, n.filter.filtersNodes()));
    }
}
class Hf {
    constructor(e, t) {
        ((this.query_ = e), (this.eventRegistrations_ = []));
        const i = this.query_._queryParams,
            s = new qi(i.getIndex()),
            r = nf(i);
        this.processor_ = Df(r);
        const o = t.serverCache,
            a = t.eventCache,
            c = s.updateFullNode(m.EMPTY_NODE, o.getNode(), null),
            l = r.updateFullNode(m.EMPTY_NODE, a.getNode(), null),
            h = new Ie(c, o.isFullyInitialized(), s.filtersNodes()),
            u = new Ie(l, a.isFullyInitialized(), r.filtersNodes());
        ((this.viewCache_ = Nn(u, h)), (this.eventGenerator_ = new ff(this.query_)));
    }
    get query() {
        return this.query_;
    }
}
function Vf(n) {
    return n.viewCache_.serverCache.getNode();
}
function $f(n) {
    return yn(n.viewCache_);
}
function Gf(n, e) {
    const t = Fe(n.viewCache_);
    return t && (n.query._queryParams.loadsAllData() || (!E(e) && !t.getImmediateChild(I(e)).isEmpty())) ? t.getChild(e) : null;
}
function Cr(n) {
    return n.eventRegistrations_.length === 0;
}
function qf(n, e) {
    n.eventRegistrations_.push(e);
}
function Tr(n, e, t) {
    const i = [];
    if (t) {
        f(e == null, "A cancel should cancel all event registrations.");
        const s = n.query._path;
        n.eventRegistrations_.forEach((r) => {
            const o = r.createCancelEvent(t, s);
            o && i.push(o);
        });
    }
    if (e) {
        let s = [];
        for (let r = 0; r < n.eventRegistrations_.length; ++r) {
            const o = n.eventRegistrations_[r];
            if (!o.matches(e)) s.push(o);
            else if (e.hasAnyCallback()) {
                s = s.concat(n.eventRegistrations_.slice(r + 1));
                break;
            }
        }
        n.eventRegistrations_ = s;
    } else n.eventRegistrations_ = [];
    return i;
}
function Sr(n, e, t, i) {
    e.type === j.MERGE && e.source.queryId !== null && (f(Fe(n.viewCache_), "We should always have a full cache before handling merges"), f(yn(n.viewCache_), "Missing event cache, even though we have a server cache"));
    const s = n.viewCache_,
        r = Mf(n.processor_, s, e, t, i);
    return (Lf(n.processor_, r.viewCache), f(r.viewCache.serverCache.isFullyInitialized() || !s.serverCache.isFullyInitialized(), "Once a server snap is complete, it should never go back"), (n.viewCache_ = r.viewCache), va(n, r.changes, r.viewCache.eventCache.getNode(), null));
}
function jf(n, e) {
    const t = n.viewCache_.eventCache,
        i = [];
    return (
        t.getNode().isLeafNode() ||
            t.getNode().forEachChild(P, (r, o) => {
                i.push(Je(r, o));
            }),
        t.isFullyInitialized() && i.push(la(t.getNode())),
        va(n, i, t.getNode(), e)
    );
}
function va(n, e, t, i) {
    const s = i ? [i] : n.eventRegistrations_;
    return pf(n.eventGenerator_, e, t, s);
}
let wn;
class Ia {
    constructor() {
        this.views = new Map();
    }
}
function zf(n) {
    (f(!wn, "__referenceConstructor has already been defined"), (wn = n));
}
function Kf() {
    return (f(wn, "Reference.ts has not been loaded"), wn);
}
function Yf(n) {
    return n.views.size === 0;
}
function Xi(n, e, t, i) {
    const s = e.source.queryId;
    if (s !== null) {
        const r = n.views.get(s);
        return (f(r != null, "SyncTree gave us an op for an invalid query."), Sr(r, e, t, i));
    } else {
        let r = [];
        for (const o of n.views.values()) r = r.concat(Sr(o, e, t, i));
        return r;
    }
}
function wa(n, e, t, i, s) {
    const r = e._queryIdentifier,
        o = n.views.get(r);
    if (!o) {
        let a = En(t, s ? i : null),
            c = !1;
        a ? (c = !0) : i instanceof m ? ((a = Yi(t, i)), (c = !1)) : ((a = m.EMPTY_NODE), (c = !1));
        const l = Nn(new Ie(a, c, !1), new Ie(i, s, !1));
        return new Hf(e, l);
    }
    return o;
}
function Qf(n, e, t, i, s, r) {
    const o = wa(n, e, i, s, r);
    return (n.views.has(e._queryIdentifier) || n.views.set(e._queryIdentifier, o), qf(o, t), jf(o, t));
}
function Jf(n, e, t, i) {
    const s = e._queryIdentifier,
        r = [];
    let o = [];
    const a = we(n);
    if (s === "default") for (const [c, l] of n.views.entries()) ((o = o.concat(Tr(l, t, i))), Cr(l) && (n.views.delete(c), l.query._queryParams.loadsAllData() || r.push(l.query)));
    else {
        const c = n.views.get(s);
        c && ((o = o.concat(Tr(c, t, i))), Cr(c) && (n.views.delete(s), c.query._queryParams.loadsAllData() || r.push(c.query)));
    }
    return (a && !we(n) && r.push(new (Kf())(e._repo, e._path)), { removed: r, events: o });
}
function Ca(n) {
    const e = [];
    for (const t of n.views.values()) t.query._queryParams.loadsAllData() || e.push(t);
    return e;
}
function ye(n, e) {
    let t = null;
    for (const i of n.views.values()) t = t || Gf(i, e);
    return t;
}
function Ta(n, e) {
    if (e._queryParams.loadsAllData()) return Dn(n);
    {
        const i = e._queryIdentifier;
        return n.views.get(i);
    }
}
function Sa(n, e) {
    return Ta(n, e) != null;
}
function we(n) {
    return Dn(n) != null;
}
function Dn(n) {
    for (const e of n.views.values()) if (e.query._queryParams.loadsAllData()) return e;
    return null;
}
let Cn;
function Xf(n) {
    (f(!Cn, "__referenceConstructor has already been defined"), (Cn = n));
}
function Zf() {
    return (f(Cn, "Reference.ts has not been loaded"), Cn);
}
let ep = 1;
class br {
    constructor(e) {
        ((this.listenProvider_ = e), (this.syncPointTree_ = new R(null)), (this.pendingWriteTree_ = Af()), (this.tagToQueryMap = new Map()), (this.queryToTagMap = new Map()));
    }
}
function tp(n, e, t, i, s) {
    return (yf(n.pendingWriteTree_, e, t, i, s), s ? $t(n, new xe(ua(), e, t)) : []);
}
function Ve(n, e, t = !1) {
    const i = Ef(n.pendingWriteTree_, e);
    if (vf(n.pendingWriteTree_, e)) {
        let r = new R(null);
        return (
            i.snap != null
                ? (r = r.set(w(), !0))
                : W(i.children, (o) => {
                      r = r.set(new T(o), !0);
                  }),
            $t(n, new mn(i.path, r, t))
        );
    } else return [];
}
function Vt(n, e, t) {
    return $t(n, new xe(zi(), e, t));
}
function np(n, e, t) {
    const i = R.fromObject(t);
    return $t(n, new At(zi(), e, i));
}
function ip(n, e) {
    return $t(n, new Pt(zi(), e));
}
function sp(n, e, t) {
    const i = Zi(n, t);
    if (i) {
        const s = es(i),
            r = s.path,
            o = s.queryId,
            a = x(r, e),
            c = new Pt(Ki(o), a);
        return ts(n, r, c);
    } else return [];
}
function ba(n, e, t, i, s = !1) {
    const r = e._path,
        o = n.syncPointTree_.get(r);
    let a = [];
    if (o && (e._queryIdentifier === "default" || Sa(o, e))) {
        const c = Jf(o, e, t, i);
        Yf(o) && (n.syncPointTree_ = n.syncPointTree_.remove(r));
        const l = c.removed;
        if (((a = c.events), !s)) {
            const h = l.findIndex((d) => d._queryParams.loadsAllData()) !== -1,
                u = n.syncPointTree_.findOnPath(r, (d, _) => we(_));
            if (h && !u) {
                const d = n.syncPointTree_.subtree(r);
                if (!d.isEmpty()) {
                    const _ = cp(d);
                    for (let p = 0; p < _.length; ++p) {
                        const y = _[p],
                            S = y.query,
                            N = Na(n, y);
                        n.listenProvider_.startListening(Et(S), kt(n, S), N.hashFn, N.onComplete);
                    }
                }
            }
            !u &&
                l.length > 0 &&
                !i &&
                (h
                    ? n.listenProvider_.stopListening(Et(e), null)
                    : l.forEach((d) => {
                          const _ = n.queryToTagMap.get(Ln(d));
                          n.listenProvider_.stopListening(Et(d), _);
                      }));
        }
        lp(n, l);
    }
    return a;
}
function Ra(n, e, t, i) {
    const s = Zi(n, i);
    if (s != null) {
        const r = es(s),
            o = r.path,
            a = r.queryId,
            c = x(o, e),
            l = new xe(Ki(a), c, t);
        return ts(n, o, l);
    } else return [];
}
function rp(n, e, t, i) {
    const s = Zi(n, i);
    if (s) {
        const r = es(s),
            o = r.path,
            a = r.queryId,
            c = x(o, e),
            l = R.fromObject(t),
            h = new At(Ki(a), c, l);
        return ts(n, o, h);
    } else return [];
}
function op(n, e, t, i = !1) {
    const s = e._path;
    let r = null,
        o = !1;
    n.syncPointTree_.foreachOnPath(s, (d, _) => {
        const p = x(d, s);
        ((r = r || ye(_, p)), (o = o || we(_)));
    });
    let a = n.syncPointTree_.get(s);
    a ? ((o = o || we(a)), (r = r || ye(a, w()))) : ((a = new Ia()), (n.syncPointTree_ = n.syncPointTree_.set(s, a)));
    let c;
    r != null
        ? (c = !0)
        : ((c = !1),
          (r = m.EMPTY_NODE),
          n.syncPointTree_.subtree(s).foreachChild((_, p) => {
              const y = ye(p, w());
              y && (r = r.updateImmediateChild(_, y));
          }));
    const l = Sa(a, e);
    if (!l && !e._queryParams.loadsAllData()) {
        const d = Ln(e);
        f(!n.queryToTagMap.has(d), "View does not exist, but we have a tag");
        const _ = hp();
        (n.queryToTagMap.set(d, _), n.tagToQueryMap.set(_, d));
    }
    const h = On(n.pendingWriteTree_, s);
    let u = Qf(a, e, t, h, r, c);
    if (!l && !o && !i) {
        const d = Ta(a, e);
        u = u.concat(up(n, e, d));
    }
    return u;
}
function Pa(n, e, t) {
    const s = n.pendingWriteTree_,
        r = n.syncPointTree_.findOnPath(e, (o, a) => {
            const c = x(o, e),
                l = ye(a, c);
            if (l) return l;
        });
    return _a(s, e, r, t, !0);
}
function ap(n, e) {
    const t = e._path;
    let i = null;
    n.syncPointTree_.foreachOnPath(t, (l, h) => {
        const u = x(l, t);
        i = i || ye(h, u);
    });
    let s = n.syncPointTree_.get(t);
    s ? (i = i || ye(s, w())) : ((s = new Ia()), (n.syncPointTree_ = n.syncPointTree_.set(t, s)));
    const r = i != null,
        o = r ? new Ie(i, !0, !1) : null,
        a = On(n.pendingWriteTree_, e._path),
        c = wa(s, e, a, r ? o.getNode() : m.EMPTY_NODE, r);
    return $f(c);
}
function $t(n, e) {
    return Aa(e, n.syncPointTree_, null, On(n.pendingWriteTree_, w()));
}
function Aa(n, e, t, i) {
    if (E(n.path)) return ka(n, e, t, i);
    {
        const s = e.get(w());
        t == null && s != null && (t = ye(s, w()));
        let r = [];
        const o = I(n.path),
            a = n.operationForChild(o),
            c = e.children.get(o);
        if (c && a) {
            const l = t ? t.getImmediateChild(o) : null,
                h = ga(i, o);
            r = r.concat(Aa(a, c, l, h));
        }
        return (s && (r = r.concat(Xi(s, n, i, t))), r);
    }
}
function ka(n, e, t, i) {
    const s = e.get(w());
    t == null && s != null && (t = ye(s, w()));
    let r = [];
    return (
        e.children.inorderTraversal((o, a) => {
            const c = t ? t.getImmediateChild(o) : null,
                l = ga(i, o),
                h = n.operationForChild(o);
            h && (r = r.concat(ka(h, a, c, l)));
        }),
        s && (r = r.concat(Xi(s, n, i, t))),
        r
    );
}
function Na(n, e) {
    const t = e.query,
        i = kt(n, t);
    return {
        hashFn: () => (Vf(e) || m.EMPTY_NODE).hash(),
        onComplete: (s) => {
            if (s === "ok") return i ? sp(n, t._path, i) : ip(n, t._path);
            {
                const r = dp(s, t);
                return ba(n, t, null, r);
            }
        },
    };
}
function kt(n, e) {
    const t = Ln(e);
    return n.queryToTagMap.get(t);
}
function Ln(n) {
    return n._path.toString() + "$" + n._queryIdentifier;
}
function Zi(n, e) {
    return n.tagToQueryMap.get(e);
}
function es(n) {
    const e = n.indexOf("$");
    return (f(e !== -1 && e < n.length - 1, "Bad queryKey."), { queryId: n.substr(e + 1), path: new T(n.substr(0, e)) });
}
function ts(n, e, t) {
    const i = n.syncPointTree_.get(e);
    f(i, "Missing sync point for query tag that we're tracking");
    const s = On(n.pendingWriteTree_, e);
    return Xi(i, t, s, null);
}
function cp(n) {
    return n.fold((e, t, i) => {
        if (t && we(t)) return [Dn(t)];
        {
            let s = [];
            return (
                t && (s = Ca(t)),
                W(i, (r, o) => {
                    s = s.concat(o);
                }),
                s
            );
        }
    });
}
function Et(n) {
    return n._queryParams.loadsAllData() && !n._queryParams.isDefault() ? new (Zf())(n._repo, n._path) : n;
}
function lp(n, e) {
    for (let t = 0; t < e.length; ++t) {
        const i = e[t];
        if (!i._queryParams.loadsAllData()) {
            const s = Ln(i),
                r = n.queryToTagMap.get(s);
            (n.queryToTagMap.delete(s), n.tagToQueryMap.delete(r));
        }
    }
}
function hp() {
    return ep++;
}
function up(n, e, t) {
    const i = e._path,
        s = kt(n, e),
        r = Na(n, t),
        o = n.listenProvider_.startListening(Et(e), s, r.hashFn, r.onComplete),
        a = n.syncPointTree_.subtree(i);
    if (s) f(!we(a.value), "If we're adding a query, it shouldn't be shadowed");
    else {
        const c = a.fold((l, h, u) => {
            if (!E(l) && h && we(h)) return [Dn(h).query];
            {
                let d = [];
                return (
                    h && (d = d.concat(Ca(h).map((_) => _.query))),
                    W(u, (_, p) => {
                        d = d.concat(p);
                    }),
                    d
                );
            }
        });
        for (let l = 0; l < c.length; ++l) {
            const h = c[l];
            n.listenProvider_.stopListening(Et(h), kt(n, h));
        }
    }
    return o;
}
function dp(n, e) {
    let t = "Unknown Error";
    n === "too_big" ? (t = "The data requested exceeds the maximum size that can be accessed with a single request.") : n === "permission_denied" ? (t = "Client doesn't have permission to access the desired data.") : n === "unavailable" && (t = "The service is unavailable");
    const i = new Error(n + " at " + e._path.toString() + ": " + t);
    return ((i.code = n.toUpperCase()), i);
}
class ns {
    constructor(e) {
        this.node_ = e;
    }
    getImmediateChild(e) {
        const t = this.node_.getImmediateChild(e);
        return new ns(t);
    }
    node() {
        return this.node_;
    }
}
class is {
    constructor(e, t) {
        ((this.syncTree_ = e), (this.path_ = t));
    }
    getImmediateChild(e) {
        const t = k(this.path_, e);
        return new is(this.syncTree_, t);
    }
    node() {
        return Pa(this.syncTree_, this.path_);
    }
}
const fp = function (n) {
        return ((n = n || {}), (n.timestamp = n.timestamp || new Date().getTime()), n);
    },
    Rr = function (n, e, t) {
        if (!n || typeof n != "object") return n;
        if ((f(".sv" in n, "Unexpected leaf node or priority contents"), typeof n[".sv"] == "string")) return pp(n[".sv"], e, t);
        if (typeof n[".sv"] == "object") return _p(n[".sv"], e);
        f(!1, "Unexpected server value: " + JSON.stringify(n, null, 2));
    },
    pp = function (n, e, t) {
        if (n === "timestamp") return t.timestamp;
        f(!1, "Unexpected server value: " + n);
    },
    _p = function (n, e, t) {
        n.hasOwnProperty("increment") || f(!1, "Unexpected server value: " + JSON.stringify(n, null, 2));
        const i = n.increment;
        typeof i != "number" && f(!1, "Unexpected increment value: " + i);
        const s = e.node();
        if ((f(s !== null && typeof s < "u", "Expected ChildrenNode.EMPTY_NODE for nulls"), !s.isLeafNode())) return i;
        const o = s.getValue();
        return typeof o != "number" ? i : o + i;
    },
    gp = function (n, e, t, i) {
        return ss(e, new is(t, n), i);
    },
    mp = function (n, e, t) {
        return ss(n, new ns(e), t);
    };
function ss(n, e, t) {
    const i = n.getPriority().val(),
        s = Rr(i, e.getImmediateChild(".priority"), t);
    let r;
    if (n.isLeafNode()) {
        const o = n,
            a = Rr(o.getValue(), e, t);
        return a !== o.getValue() || s !== o.getPriority().val() ? new O(a, L(s)) : n;
    } else {
        const o = n;
        return (
            (r = o),
            s !== o.getPriority().val() && (r = r.updatePriority(new O(s))),
            o.forEachChild(P, (a, c) => {
                const l = ss(c, e.getImmediateChild(a), t);
                l !== c && (r = r.updateImmediateChild(a, l));
            }),
            r
        );
    }
}
class rs {
    constructor(e = "", t = null, i = { children: {}, childCount: 0 }) {
        ((this.name = e), (this.parent = t), (this.node = i));
    }
}
function os(n, e) {
    let t = e instanceof T ? e : new T(e),
        i = n,
        s = I(t);
    for (; s !== null; ) {
        const r = ze(i.node.children, s) || { children: {}, childCount: 0 };
        ((i = new rs(s, i, r)), (t = b(t)), (s = I(t)));
    }
    return i;
}
function rt(n) {
    return n.node.value;
}
function Oa(n, e) {
    ((n.node.value = e), yi(n));
}
function Da(n) {
    return n.node.childCount > 0;
}
function yp(n) {
    return rt(n) === void 0 && !Da(n);
}
function Mn(n, e) {
    W(n.node.children, (t, i) => {
        e(new rs(t, n, i));
    });
}
function La(n, e, t, i) {
    (t && e(n),
        Mn(n, (s) => {
            La(s, e, !0);
        }));
}
function Ep(n, e, t) {
    let i = n.parent;
    for (; i !== null; ) {
        if (e(i)) return !0;
        i = i.parent;
    }
    return !1;
}
function Gt(n) {
    return new T(n.parent === null ? n.name : Gt(n.parent) + "/" + n.name);
}
function yi(n) {
    n.parent !== null && vp(n.parent, n.name, n);
}
function vp(n, e, t) {
    const i = yp(t),
        s = X(n.node.children, e);
    i && s ? (delete n.node.children[e], n.node.childCount--, yi(n)) : !i && !s && ((n.node.children[e] = t.node), n.node.childCount++, yi(n));
}
const Ip = /[\[\].#$\/\u0000-\u001F\u007F]/,
    wp = /[\[\].#$\u0000-\u001F\u007F]/,
    Zn = 10 * 1024 * 1024,
    Ma = function (n) {
        return typeof n == "string" && n.length !== 0 && !Ip.test(n);
    },
    xa = function (n) {
        return typeof n == "string" && n.length !== 0 && !wp.test(n);
    },
    Cp = function (n) {
        return (n && (n = n.replace(/^\/*\.info(\/|$)/, "/")), xa(n));
    },
    Pr = function (n) {
        return n === null || typeof n == "string" || (typeof n == "number" && !Fi(n)) || (n && typeof n == "object" && X(n, ".sv"));
    },
    as = function (n, e, t, i) {
        (i && e === void 0) || cs(Ti(n, "value"), e, t);
    },
    cs = function (n, e, t) {
        const i = t instanceof T ? new xd(t, n) : t;
        if (e === void 0) throw new Error(n + "contains undefined " + be(i));
        if (typeof e == "function") throw new Error(n + "contains a function " + be(i) + " with contents = " + e.toString());
        if (Fi(e)) throw new Error(n + "contains " + e.toString() + " " + be(i));
        if (typeof e == "string" && e.length > Zn / 3 && Sn(e) > Zn) throw new Error(n + "contains a string greater than " + Zn + " utf8 bytes " + be(i) + " ('" + e.substring(0, 50) + "...')");
        if (e && typeof e == "object") {
            let s = !1,
                r = !1;
            if (
                (W(e, (o, a) => {
                    if (o === ".value") s = !0;
                    else if (o !== ".priority" && o !== ".sv" && ((r = !0), !Ma(o))) throw new Error(n + " contains an invalid key (" + o + ") " + be(i) + `.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);
                    (Fd(i, o), cs(n, a, i), Ud(i));
                }),
                s && r)
            )
                throw new Error(n + ' contains ".value" child ' + be(i) + " in addition to actual children.");
        }
    },
    ls = function (n, e, t, i) {
        if (!xa(t)) throw new Error(Ti(n, e) + 'was an invalid path = "' + t + `". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`);
    },
    Tp = function (n, e, t, i) {
        (t && (t = t.replace(/^\/*\.info(\/|$)/, "/")), ls(n, e, t));
    },
    Sp = function (n, e) {
        const t = e.path.toString();
        if (typeof e.repoInfo.host != "string" || e.repoInfo.host.length === 0 || (!Ma(e.repoInfo.namespace) && e.repoInfo.host.split(":")[0] !== "localhost") || (t.length !== 0 && !Cp(t)))
            throw new Error(Ti(n, "url") + `must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`);
    };
class bp {
    constructor() {
        ((this.eventLists_ = []), (this.recursionDepth_ = 0));
    }
}
function Rp(n, e) {
    let t = null;
    for (let i = 0; i < e.length; i++) {
        const s = e[i],
            r = s.getPath();
        (t !== null && !ta(r, t.path) && (n.eventLists_.push(t), (t = null)), t === null && (t = { events: [], path: r }), t.events.push(s));
    }
    t && n.eventLists_.push(t);
}
function Te(n, e, t) {
    (Rp(n, t), Pp(n, (i) => q(i, e) || q(e, i)));
}
function Pp(n, e) {
    n.recursionDepth_++;
    let t = !0;
    for (let i = 0; i < n.eventLists_.length; i++) {
        const s = n.eventLists_[i];
        if (s) {
            const r = s.path;
            e(r) ? (Ap(n.eventLists_[i]), (n.eventLists_[i] = null)) : (t = !1);
        }
    }
    (t && (n.eventLists_ = []), n.recursionDepth_--);
}
function Ap(n) {
    for (let e = 0; e < n.events.length; e++) {
        const t = n.events[e];
        if (t !== null) {
            n.events[e] = null;
            const i = t.getEventRunner();
            (_t && M("event: " + t.toString()), Bt(i));
        }
    }
}
const kp = "repo_interrupt",
    Np = 25;
class Op {
    constructor(e, t, i, s) {
        ((this.repoInfo_ = e),
            (this.forceRestClient_ = t),
            (this.authTokenProvider_ = i),
            (this.appCheckProvider_ = s),
            (this.dataUpdateCount = 0),
            (this.statsListener_ = null),
            (this.eventQueue_ = new bp()),
            (this.nextWriteId_ = 1),
            (this.interceptServerDataCallback_ = null),
            (this.onDisconnect_ = gn()),
            (this.transactionQueueTree_ = new rs()),
            (this.persistentConnection_ = null),
            (this.key = this.repoInfo_.toURLString()));
    }
    toString() {
        return (this.repoInfo_.secure ? "https://" : "http://") + this.repoInfo_.host;
    }
}
function Dp(n, e, t) {
    if (((n.stats_ = Bi(n.repoInfo_)), n.forceRestClient_ || ad()))
        ((n.server_ = new _n(
            n.repoInfo_,
            (i, s, r, o) => {
                Ar(n, i, s, r, o);
            },
            n.authTokenProvider_,
            n.appCheckProvider_,
        )),
            setTimeout(() => kr(n, !0), 0));
    else {
        if (typeof t < "u" && t !== null) {
            if (typeof t != "object") throw new Error("Only objects are supported for option databaseAuthVariableOverride");
            try {
                A(t);
            } catch (i) {
                throw new Error("Invalid authOverride provided: " + i);
            }
        }
        ((n.persistentConnection_ = new ie(
            n.repoInfo_,
            e,
            (i, s, r, o) => {
                Ar(n, i, s, r, o);
            },
            (i) => {
                kr(n, i);
            },
            (i) => {
                Mp(n, i);
            },
            n.authTokenProvider_,
            n.appCheckProvider_,
            t,
        )),
            (n.server_ = n.persistentConnection_));
    }
    (n.authTokenProvider_.addTokenChangeListener((i) => {
        n.server_.refreshAuthToken(i);
    }),
        n.appCheckProvider_.addTokenChangeListener((i) => {
            n.server_.refreshAppCheckToken(i.token);
        }),
        (n.statsReporter_ = dd(n.repoInfo_, () => new df(n.stats_, n.server_))),
        (n.infoData_ = new af()),
        (n.infoSyncTree_ = new br({
            startListening: (i, s, r, o) => {
                let a = [];
                const c = n.infoData_.getNode(i._path);
                return (
                    c.isEmpty() ||
                        ((a = Vt(n.infoSyncTree_, i._path, c)),
                        setTimeout(() => {
                            o("ok");
                        }, 0)),
                    a
                );
            },
            stopListening: () => {},
        })),
        hs(n, "connected", !1),
        (n.serverSyncTree_ = new br({
            startListening: (i, s, r, o) => (
                n.server_.listen(i, r, s, (a, c) => {
                    const l = o(a, c);
                    Te(n.eventQueue_, i._path, l);
                }),
                []
            ),
            stopListening: (i, s) => {
                n.server_.unlisten(i, s);
            },
        })));
}
function Lp(n) {
    const t = n.infoData_.getNode(new T(".info/serverTimeOffset")).val() || 0;
    return new Date().getTime() + t;
}
function Fa(n) {
    return fp({ timestamp: Lp(n) });
}
function Ar(n, e, t, i, s) {
    n.dataUpdateCount++;
    const r = new T(e);
    t = n.interceptServerDataCallback_ ? n.interceptServerDataCallback_(e, t) : t;
    let o = [];
    if (s)
        if (i) {
            const c = nn(t, (l) => L(l));
            o = rp(n.serverSyncTree_, r, c, s);
        } else {
            const c = L(t);
            o = Ra(n.serverSyncTree_, r, c, s);
        }
    else if (i) {
        const c = nn(t, (l) => L(l));
        o = np(n.serverSyncTree_, r, c);
    } else {
        const c = L(t);
        o = Vt(n.serverSyncTree_, r, c);
    }
    let a = r;
    (o.length > 0 && (a = fs(n, r)), Te(n.eventQueue_, a, o));
}
function kr(n, e) {
    (hs(n, "connected", e), e === !1 && Up(n));
}
function Mp(n, e) {
    W(e, (t, i) => {
        hs(n, t, i);
    });
}
function hs(n, e, t) {
    const i = new T("/.info/" + e),
        s = L(t);
    n.infoData_.updateSnapshot(i, s);
    const r = Vt(n.infoSyncTree_, i, s);
    Te(n.eventQueue_, i, r);
}
function xp(n) {
    return n.nextWriteId_++;
}
function Fp(n, e, t) {
    const i = ap(n.serverSyncTree_, e);
    return i != null
        ? Promise.resolve(i)
        : n.server_.get(e).then(
              (s) => {
                  const r = L(s).withIndex(e._queryParams.getIndex());
                  op(n.serverSyncTree_, e, t, !0);
                  let o;
                  if (e._queryParams.loadsAllData()) o = Vt(n.serverSyncTree_, e._path, r);
                  else {
                      const a = kt(n.serverSyncTree_, e);
                      o = Ra(n.serverSyncTree_, e._path, r, a);
                  }
                  return (Te(n.eventQueue_, e._path, o), ba(n.serverSyncTree_, e, t, null, !0), r);
              },
              (s) => (us(n, "get for query " + A(e) + " failed: " + s), Promise.reject(new Error(s))),
          );
}
function Up(n) {
    us(n, "onDisconnectEvents");
    const e = Fa(n),
        t = gn();
    fi(n.onDisconnect_, w(), (s, r) => {
        const o = gp(s, r, n.serverSyncTree_, e);
        ha(t, s, o);
    });
    let i = [];
    (fi(t, w(), (s, r) => {
        i = i.concat(Vt(n.serverSyncTree_, s, r));
        const o = Vp(n, s);
        fs(n, o);
    }),
        (n.onDisconnect_ = gn()),
        Te(n.eventQueue_, w(), i));
}
function Wp(n) {
    n.persistentConnection_ && n.persistentConnection_.interrupt(kp);
}
function us(n, ...e) {
    let t = "";
    (n.persistentConnection_ && (t = n.persistentConnection_.id + ":"), M(t, ...e));
}
function Ua(n, e, t) {
    return Pa(n.serverSyncTree_, e, t) || m.EMPTY_NODE;
}
function ds(n, e = n.transactionQueueTree_) {
    if ((e || xn(n, e), rt(e))) {
        const t = Ba(n, e);
        (f(t.length > 0, "Sending zero length transaction queue"), t.every((s) => s.status === 0) && Bp(n, Gt(e), t));
    } else
        Da(e) &&
            Mn(e, (t) => {
                ds(n, t);
            });
}
function Bp(n, e, t) {
    const i = t.map((l) => l.currentWriteId),
        s = Ua(n, e, i);
    let r = s;
    const o = s.hash();
    for (let l = 0; l < t.length; l++) {
        const h = t[l];
        (f(h.status === 0, "tryToSendTransactionQueue_: items in queue should all be run."), (h.status = 1), h.retryCount++);
        const u = x(e, h.path);
        r = r.updateChild(u, h.currentOutputSnapshotRaw);
    }
    const a = r.val(!0),
        c = e;
    n.server_.put(
        c.toString(),
        a,
        (l) => {
            us(n, "transaction put response", { path: c.toString(), status: l });
            let h = [];
            if (l === "ok") {
                const u = [];
                for (let d = 0; d < t.length; d++) ((t[d].status = 2), (h = h.concat(Ve(n.serverSyncTree_, t[d].currentWriteId))), t[d].onComplete && u.push(() => t[d].onComplete(null, !0, t[d].currentOutputSnapshotResolved)), t[d].unwatcher());
                (xn(n, os(n.transactionQueueTree_, e)), ds(n, n.transactionQueueTree_), Te(n.eventQueue_, e, h));
                for (let d = 0; d < u.length; d++) Bt(u[d]);
            } else {
                if (l === "datastale") for (let u = 0; u < t.length; u++) t[u].status === 3 ? (t[u].status = 4) : (t[u].status = 0);
                else {
                    B("transaction at " + c.toString() + " failed: " + l);
                    for (let u = 0; u < t.length; u++) ((t[u].status = 4), (t[u].abortReason = l));
                }
                fs(n, e);
            }
        },
        o,
    );
}
function fs(n, e) {
    const t = Wa(n, e),
        i = Gt(t),
        s = Ba(n, t);
    return (Hp(n, s, i), i);
}
function Hp(n, e, t) {
    if (e.length === 0) return;
    const i = [];
    let s = [];
    const o = e.filter((a) => a.status === 0).map((a) => a.currentWriteId);
    for (let a = 0; a < e.length; a++) {
        const c = e[a],
            l = x(t, c.path);
        let h = !1,
            u;
        if ((f(l !== null, "rerunTransactionsUnderNode_: relativePath should not be null."), c.status === 4)) ((h = !0), (u = c.abortReason), (s = s.concat(Ve(n.serverSyncTree_, c.currentWriteId, !0))));
        else if (c.status === 0)
            if (c.retryCount >= Np) ((h = !0), (u = "maxretry"), (s = s.concat(Ve(n.serverSyncTree_, c.currentWriteId, !0))));
            else {
                const d = Ua(n, c.path, o);
                c.currentInputSnapshot = d;
                const _ = e[a].update(d.val());
                if (_ !== void 0) {
                    cs("transaction failed: Data returned ", _, c.path);
                    let p = L(_);
                    (typeof _ == "object" && _ != null && X(_, ".priority")) || (p = p.updatePriority(d.getPriority()));
                    const S = c.currentWriteId,
                        N = Fa(n),
                        ae = mp(p, d, N);
                    ((c.currentOutputSnapshotRaw = p), (c.currentOutputSnapshotResolved = ae), (c.currentWriteId = xp(n)), o.splice(o.indexOf(S), 1), (s = s.concat(tp(n.serverSyncTree_, c.path, ae, c.currentWriteId, c.applyLocally))), (s = s.concat(Ve(n.serverSyncTree_, S, !0))));
                } else ((h = !0), (u = "nodata"), (s = s.concat(Ve(n.serverSyncTree_, c.currentWriteId, !0))));
            }
        (Te(n.eventQueue_, t, s),
            (s = []),
            h &&
                ((e[a].status = 2),
                (function (d) {
                    setTimeout(d, Math.floor(0));
                })(e[a].unwatcher),
                e[a].onComplete && (u === "nodata" ? i.push(() => e[a].onComplete(null, !1, e[a].currentInputSnapshot)) : i.push(() => e[a].onComplete(new Error(u), !1, null)))));
    }
    xn(n, n.transactionQueueTree_);
    for (let a = 0; a < i.length; a++) Bt(i[a]);
    ds(n, n.transactionQueueTree_);
}
function Wa(n, e) {
    let t,
        i = n.transactionQueueTree_;
    for (t = I(e); t !== null && rt(i) === void 0; ) ((i = os(i, t)), (e = b(e)), (t = I(e)));
    return i;
}
function Ba(n, e) {
    const t = [];
    return (Ha(n, e, t), t.sort((i, s) => i.order - s.order), t);
}
function Ha(n, e, t) {
    const i = rt(e);
    if (i) for (let s = 0; s < i.length; s++) t.push(i[s]);
    Mn(e, (s) => {
        Ha(n, s, t);
    });
}
function xn(n, e) {
    const t = rt(e);
    if (t) {
        let i = 0;
        for (let s = 0; s < t.length; s++) t[s].status !== 2 && ((t[i] = t[s]), i++);
        ((t.length = i), Oa(e, t.length > 0 ? t : void 0));
    }
    Mn(e, (i) => {
        xn(n, i);
    });
}
function Vp(n, e) {
    const t = Gt(Wa(n, e)),
        i = os(n.transactionQueueTree_, e);
    return (
        Ep(i, (s) => {
            ei(n, s);
        }),
        ei(n, i),
        La(i, (s) => {
            ei(n, s);
        }),
        t
    );
}
function ei(n, e) {
    const t = rt(e);
    if (t) {
        const i = [];
        let s = [],
            r = -1;
        for (let o = 0; o < t.length; o++)
            t[o].status === 3
                ? (f(r === o - 1, "All SENT_NEEDS_ABORT items should be at beginning of queue."), (r = o))
                : t[o].status === 1
                  ? (f(r === o - 1, "All SENT items should be at beginning of queue."), (r = o), (t[o].status = 3), (t[o].abortReason = "set"))
                  : (f(t[o].status === 0, "Unexpected transaction status in abort"), t[o].unwatcher(), (s = s.concat(Ve(n.serverSyncTree_, t[o].currentWriteId, !0))), t[o].onComplete && i.push(t[o].onComplete.bind(null, new Error("set"), !1, null)));
        (r === -1 ? Oa(e, void 0) : (t.length = r + 1), Te(n.eventQueue_, Gt(e), s));
        for (let o = 0; o < i.length; o++) Bt(i[o]);
    }
}
function $p(n) {
    let e = "";
    const t = n.split("/");
    for (let i = 0; i < t.length; i++)
        if (t[i].length > 0) {
            let s = t[i];
            try {
                s = decodeURIComponent(s.replace(/\+/g, " "));
            } catch {}
            e += "/" + s;
        }
    return e;
}
function Gp(n) {
    const e = {};
    n.charAt(0) === "?" && (n = n.substring(1));
    for (const t of n.split("&")) {
        if (t.length === 0) continue;
        const i = t.split("=");
        i.length === 2 ? (e[decodeURIComponent(i[0])] = decodeURIComponent(i[1])) : B(`Invalid query segment '${t}' in query '${n}'`);
    }
    return e;
}
const Nr = function (n, e) {
        const t = qp(n),
            i = t.namespace;
        (t.domain === "firebase.com" && se(t.host + " is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"), (!i || i === "undefined") && t.domain !== "localhost" && se("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"), t.secure || Zu());
        const s = t.scheme === "ws" || t.scheme === "wss";
        return { repoInfo: new $o(t.host, t.secure, i, s, e, "", i !== t.subdomain), path: new T(t.pathString) };
    },
    qp = function (n) {
        let e = "",
            t = "",
            i = "",
            s = "",
            r = "",
            o = !0,
            a = "https",
            c = 443;
        if (typeof n == "string") {
            let l = n.indexOf("//");
            l >= 0 && ((a = n.substring(0, l - 1)), (n = n.substring(l + 2)));
            let h = n.indexOf("/");
            h === -1 && (h = n.length);
            let u = n.indexOf("?");
            (u === -1 && (u = n.length), (e = n.substring(0, Math.min(h, u))), h < u && (s = $p(n.substring(h, u))));
            const d = Gp(n.substring(Math.min(n.length, u)));
            ((l = e.indexOf(":")), l >= 0 ? ((o = a === "https" || a === "wss"), (c = parseInt(e.substring(l + 1), 10))) : (l = e.length));
            const _ = e.slice(0, l);
            if (_.toLowerCase() === "localhost") t = "localhost";
            else if (_.split(".").length <= 2) t = _;
            else {
                const p = e.indexOf(".");
                ((i = e.substring(0, p).toLowerCase()), (t = e.substring(p + 1)), (r = i));
            }
            "ns" in d && (r = d.ns);
        }
        return { host: e, port: c, domain: t, subdomain: i, secure: o, scheme: a, pathString: s, namespace: r };
    };
class jp {
    constructor(e, t, i, s) {
        ((this.eventType = e), (this.eventRegistration = t), (this.snapshot = i), (this.prevName = s));
    }
    getPath() {
        const e = this.snapshot.ref;
        return this.eventType === "value" ? e._path : e.parent._path;
    }
    getEventType() {
        return this.eventType;
    }
    getEventRunner() {
        return this.eventRegistration.getEventRunner(this);
    }
    toString() {
        return this.getPath().toString() + ":" + this.eventType + ":" + A(this.snapshot.exportVal());
    }
}
class zp {
    constructor(e, t, i) {
        ((this.eventRegistration = e), (this.error = t), (this.path = i));
    }
    getPath() {
        return this.path;
    }
    getEventType() {
        return "cancel";
    }
    getEventRunner() {
        return this.eventRegistration.getEventRunner(this);
    }
    toString() {
        return this.path.toString() + ":cancel";
    }
}
class Kp {
    constructor(e, t) {
        ((this.snapshotCallback = e), (this.cancelCallback = t));
    }
    onValue(e, t) {
        this.snapshotCallback.call(null, e, t);
    }
    onCancel(e) {
        return (f(this.hasCancelCallback, "Raising a cancel event on a listener with no cancel callback"), this.cancelCallback.call(null, e));
    }
    get hasCancelCallback() {
        return !!this.cancelCallback;
    }
    matches(e) {
        return this.snapshotCallback === e.snapshotCallback || (this.snapshotCallback.userCallback !== void 0 && this.snapshotCallback.userCallback === e.snapshotCallback.userCallback && this.snapshotCallback.context === e.snapshotCallback.context);
    }
}
class ot {
    constructor(e, t, i, s) {
        ((this._repo = e), (this._path = t), (this._queryParams = i), (this._orderByCalled = s));
    }
    get key() {
        return E(this._path) ? null : Xo(this._path);
    }
    get ref() {
        return new oe(this._repo, this._path);
    }
    get _queryIdentifier() {
        const e = _r(this._queryParams),
            t = Ui(e);
        return t === "{}" ? "default" : t;
    }
    get _queryObject() {
        return _r(this._queryParams);
    }
    isEqual(e) {
        if (((e = H(e)), !(e instanceof ot))) return !1;
        const t = this._repo === e._repo,
            i = ta(this._path, e._path),
            s = this._queryIdentifier === e._queryIdentifier;
        return t && i && s;
    }
    toJSON() {
        return this.toString();
    }
    toString() {
        return this._repo.toString() + Md(this._path);
    }
}
function Yp(n, e) {
    if (n._orderByCalled === !0) throw new Error(e + ": You can't combine multiple orderBy calls.");
}
function ps(n) {
    let e = null,
        t = null;
    if ((n.hasStart() && (e = n.getIndexStartValue()), n.hasEnd() && (t = n.getIndexEndValue()), n.getIndex() === ke)) {
        const i = "Query: When ordering by key, you may only pass one argument to startAt(), endAt(), or equalTo().",
            s = "Query: When ordering by key, the argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() must be a string.";
        if (n.hasStart()) {
            if (n.getIndexStartName() !== Me) throw new Error(i);
            if (typeof e != "string") throw new Error(s);
        }
        if (n.hasEnd()) {
            if (n.getIndexEndName() !== Ee) throw new Error(i);
            if (typeof t != "string") throw new Error(s);
        }
    } else if (n.getIndex() === P) {
        if ((e != null && !Pr(e)) || (t != null && !Pr(t))) throw new Error("Query: When ordering by priority, the first argument passed to startAt(), startAfter() endAt(), endBefore(), or equalTo() must be a valid priority value (null, a number, or a string).");
    } else if ((f(n.getIndex() instanceof Gi || n.getIndex() === ca, "unknown index type."), (e != null && typeof e == "object") || (t != null && typeof t == "object")))
        throw new Error("Query: First argument passed to startAt(), startAfter(), endAt(), endBefore(), or equalTo() cannot be an object.");
}
function Va(n) {
    if (n.hasStart() && n.hasEnd() && n.hasLimit() && !n.hasAnchoredLimit()) throw new Error("Query: Can't combine startAt(), startAfter(), endAt(), endBefore(), and limit(). Use limitToFirst() or limitToLast() instead.");
}
class oe extends ot {
    constructor(e, t) {
        super(e, t, new ji(), !1);
    }
    get parent() {
        const e = ea(this._path);
        return e === null ? null : new oe(this._repo, e);
    }
    get root() {
        let e = this;
        for (; e.parent !== null; ) e = e.parent;
        return e;
    }
}
class Nt {
    constructor(e, t, i) {
        ((this._node = e), (this.ref = t), (this._index = i));
    }
    get priority() {
        return this._node.getPriority().val();
    }
    get key() {
        return this.ref.key;
    }
    get size() {
        return this._node.numChildren();
    }
    child(e) {
        const t = new T(e),
            i = Ei(this.ref, e);
        return new Nt(this._node.getChild(t), i, P);
    }
    exists() {
        return !this._node.isEmpty();
    }
    exportVal() {
        return this._node.val(!0);
    }
    forEach(e) {
        return this._node.isLeafNode() ? !1 : !!this._node.forEachChild(this._index, (i, s) => e(new Nt(s, Ei(this.ref, i), P)));
    }
    hasChild(e) {
        const t = new T(e);
        return !this._node.getChild(t).isEmpty();
    }
    hasChildren() {
        return this._node.isLeafNode() ? !1 : !this._node.isEmpty();
    }
    toJSON() {
        return this.exportVal();
    }
    val() {
        return this._node.val();
    }
}
function u_(n, e) {
    return ((n = H(n)), n._checkNotDeleted("ref"), e !== void 0 ? Ei(n._root, e) : n._root);
}
function Ei(n, e) {
    return ((n = H(n)), I(n._path) === null ? Tp("child", "path", e) : ls("child", "path", e), new oe(n._repo, k(n._path, e)));
}
function d_(n) {
    n = H(n);
    const e = new Kp(() => {}),
        t = new _s(e);
    return Fp(n._repo, n, t).then((i) => new Nt(i, new oe(n._repo, n._path), n._queryParams.getIndex()));
}
class _s {
    constructor(e) {
        this.callbackContext = e;
    }
    respondsTo(e) {
        return e === "value";
    }
    createEvent(e, t) {
        const i = t._queryParams.getIndex();
        return new jp("value", this, new Nt(e.snapshotNode, new oe(t._repo, t._path), i));
    }
    getEventRunner(e) {
        return e.getEventType() === "cancel" ? () => this.callbackContext.onCancel(e.error) : () => this.callbackContext.onValue(e.snapshot, null);
    }
    createCancelEvent(e, t) {
        return this.callbackContext.hasCancelCallback ? new zp(this, e, t) : null;
    }
    matches(e) {
        return e instanceof _s ? (!e.callbackContext || !this.callbackContext ? !0 : e.callbackContext.matches(this.callbackContext)) : !1;
    }
    hasAnyCallback() {
        return this.callbackContext !== null;
    }
}
class Fn {}
class Qp extends Fn {
    constructor(e, t) {
        (super(), (this._value = e), (this._key = t), (this.type = "endAt"));
    }
    _apply(e) {
        as("endAt", this._value, e._path, !0);
        const t = rf(e._queryParams, this._value, this._key);
        if ((Va(t), ps(t), e._queryParams.hasEnd())) throw new Error("endAt: Starting point was already set (by another call to endAt, endBefore or equalTo).");
        return new ot(e._repo, e._path, t, e._orderByCalled);
    }
}
class Jp extends Fn {
    constructor(e, t) {
        (super(), (this._value = e), (this._key = t), (this.type = "startAt"));
    }
    _apply(e) {
        as("startAt", this._value, e._path, !0);
        const t = sf(e._queryParams, this._value, this._key);
        if ((Va(t), ps(t), e._queryParams.hasStart())) throw new Error("startAt: Starting point was already set (by another call to startAt, startBefore or equalTo).");
        return new ot(e._repo, e._path, t, e._orderByCalled);
    }
}
class Xp extends Fn {
    constructor(e) {
        (super(), (this._path = e), (this.type = "orderByChild"));
    }
    _apply(e) {
        Yp(e, "orderByChild");
        const t = new T(this._path);
        if (E(t)) throw new Error("orderByChild: cannot pass in empty path. Use orderByValue() instead.");
        const i = new Gi(t),
            s = of(e._queryParams, i);
        return (ps(s), new ot(e._repo, e._path, s, !0));
    }
}
function f_(n) {
    return (ls("orderByChild", "path", n), new Xp(n));
}
class Zp extends Fn {
    constructor(e, t) {
        (super(), (this._value = e), (this._key = t), (this.type = "equalTo"));
    }
    _apply(e) {
        if ((as("equalTo", this._value, e._path, !1), e._queryParams.hasStart())) throw new Error("equalTo: Starting point was already set (by another call to startAt/startAfter or equalTo).");
        if (e._queryParams.hasEnd()) throw new Error("equalTo: Ending point was already set (by another call to endAt/endBefore or equalTo).");
        return new Qp(this._value, this._key)._apply(new Jp(this._value, this._key)._apply(e));
    }
}
function p_(n, e) {
    return new Zp(n, e);
}
function __(n, ...e) {
    let t = H(n);
    for (const i of e) t = i._apply(t);
    return t;
}
zf(oe);
Xf(oe);
const e_ = "FIREBASE_DATABASE_EMULATOR_HOST",
    vi = {};
let t_ = !1;
function n_(n, e, t, i) {
    const s = e.lastIndexOf(":"),
        r = e.substring(0, s),
        o = Dt(r);
    ((n.repoInfo_ = new $o(e, o, n.repoInfo_.namespace, n.repoInfo_.webSocketOnly, n.repoInfo_.nodeAdmin, n.repoInfo_.persistenceKey, n.repoInfo_.includeNamespaceInQueryParams, !0, t)), i && (n.authTokenProvider_ = i));
}
function i_(n, e, t, i, s) {
    let r = i || n.options.databaseURL;
    r === void 0 && (n.options.projectId || se("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."), M("Using default host for project ", n.options.projectId), (r = `${n.options.projectId}-default-rtdb.firebaseio.com`));
    let o = Nr(r, s),
        a = o.repoInfo,
        c;
    (typeof process < "u" && Js && (c = Js[e_]), c ? ((r = `http://${c}?ns=${a.namespace}`), (o = Nr(r, s)), (a = o.repoInfo)) : o.repoInfo.secure);
    const l = new ld(n.name, n.options, e);
    (Sp("Invalid Firebase Database URL", o), E(o.path) || se("Database URL must point to the root of a Firebase Database (not including a child path)."));
    const h = r_(a, n, l, new cd(n, t));
    return new o_(h, n);
}
function s_(n, e) {
    const t = vi[e];
    ((!t || t[n.key] !== n) && se(`Database ${e}(${n.repoInfo_}) has already been deleted.`), Wp(n), delete t[n.key]);
}
function r_(n, e, t, i) {
    let s = vi[e.name];
    s || ((s = {}), (vi[e.name] = s));
    let r = s[n.toURLString()];
    return (r && se("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."), (r = new Op(n, t_, t, i)), (s[n.toURLString()] = r), r);
}
class o_ {
    constructor(e, t) {
        ((this._repoInternal = e), (this.app = t), (this.type = "database"), (this._instanceStarted = !1));
    }
    get _repo() {
        return (this._instanceStarted || (Dp(this._repoInternal, this.app.options.appId, this.app.options.databaseAuthVariableOverride), (this._instanceStarted = !0)), this._repoInternal);
    }
    get _root() {
        return (this._rootInternal || (this._rootInternal = new oe(this._repo, w())), this._rootInternal);
    }
    _delete() {
        return (this._rootInternal !== null && (s_(this._repo, this.app.name), (this._repoInternal = null), (this._rootInternal = null)), Promise.resolve());
    }
    _checkNotDeleted(e) {
        this._rootInternal === null && se("Cannot call " + e + " on a deleted database.");
    }
}
function g_(n = Gr(), e) {
    const t = Ri(n, "database").getImmediate({ identifier: e });
    if (!t._instanceStarted) {
        const i = ic("database");
        i && a_(t, ...i);
    }
    return t;
}
function a_(n, e, t, i = {}) {
    ((n = H(n)), n._checkNotDeleted("useEmulator"));
    const s = `${e}:${t}`,
        r = n._repoInternal;
    if (n._instanceStarted) {
        if (s === n._repoInternal.repoInfo_.host && Ne(i, r.repoInfo_.emulatorOptions)) return;
        se("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.");
    }
    let o;
    if (r.repoInfo_.nodeAdmin) (i.mockUserToken && se('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'), (o = new Zt(Zt.OWNER)));
    else if (i.mockUserToken) {
        const a = typeof i.mockUserToken == "string" ? i.mockUserToken : sc(i.mockUserToken, n.app.options.projectId);
        o = new Zt(a);
    }
    (Dt(e) && Hr(e), n_(r, s, i, o));
}
function c_(n) {
    (zu(tt),
        Ke(
            new Oe(
                "database",
                (e, { instanceIdentifier: t }) => {
                    const i = e.getProvider("app").getImmediate(),
                        s = e.getProvider("auth-internal"),
                        r = e.getProvider("app-check-internal");
                    return i_(i, s, r, t);
                },
                "PUBLIC",
            ).setMultipleInstances(!0),
        ),
        _e(Xs, Zs, n),
        _e(Xs, Zs, "esm2020"));
}
ie.prototype.simpleListen = function (n, e) {
    this.sendRequest("q", { p: n }, e);
};
ie.prototype.echo = function (n, e) {
    this.sendRequest("echo", { d: n }, e);
};
c_();
export { h_ as a, d_ as b, p_ as e, g_ as g, El as i, f_ as o, __ as q, u_ as r, l_ as s };
