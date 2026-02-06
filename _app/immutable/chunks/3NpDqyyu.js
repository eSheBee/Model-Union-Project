import {
    V as U,
    W as k,
    X as x,
    Y as V,
    Z as T,
    _ as $,
    $ as N,
    i as W,
    a0 as R,
    a1 as z,
    a2 as B,
    a3 as S,
    p as b,
    s as M,
    a as G,
    g,
    a4 as X,
    a5 as Z,
    a6 as F,
    a7 as J,
    a8 as K,
    a9 as Q,
    q as ee,
    e as te,
    h as O,
    N as ae,
    D as i,
    d as ne,
    P as re,
    aa as y,
    G as se,
    ab as oe,
    ac as j,
    ad as ie,
    A as C,
    ae as le,
    af as ue,
    ag as ce,
    ah as fe,
    ai as de,
    aj as _e,
    ak as pe
} from "./DnOxDIuk.js";
import {
    c as ve
} from "./BmEU5UI7.js";
const he = ["touchstart", "touchmove"];

function ge(e) {
    return he.includes(e)
}
const ye = new Set,
    P = new Set;

function w(e) {
    var t = this,
        n = t.ownerDocument,
        u = e.type,
        s = e.composedPath ? .() || [],
        a = s[0] || e.target,
        l = 0,
        f = e.__root;
    if (f) {
        var d = s.indexOf(f);
        if (d !== -1 && (t === document || t === window)) {
            e.__root = t;
            return
        }
        var p = s.indexOf(t);
        if (p === -1) return;
        d <= p && (l = d)
    }
    if (a = s[l] || e.target, a !== t) {
        U(e, "currentTarget", {
            configurable: !0,
            get() {
                return a || n
            }
        });
        var E = T,
            c = $;
        k(null), x(null);
        try {
            for (var r, o = []; a !== null;) {
                var v = a.assignedSlot || a.parentNode || a.host || null;
                try {
                    var _ = a["__" + u];
                    if (_ != null && (!a.disabled || e.target === a))
                        if (V(_)) {
                            var [H, ...q] = _;
                            H.apply(a, [e, ...q])
                        } else _.call(a, e)
                } catch (m) {
                    r ? o.push(m) : r = m
                }
                if (e.cancelBubble || v === t || v === null) break;
                a = v
            }
            if (r) {
                for (let m of o) queueMicrotask(() => {
                    throw m
                });
                throw r
            }
        } finally {
            e.__root = t, delete e.currentTarget, k(E), x(c)
        }
    }
}

function De(e, t) {
    var n = t == null ? "" : typeof t == "object" ? t + "" : t;
    n !== (e.__t ? ? = e.nodeValue) && (e.__t = n, e.nodeValue = n + "")
}

function I(e, t) {
    return L(e, t)
}

function me(e, t) {
    N(), t.intro = t.intro ? ? !1;
    const n = t.target,
        u = O,
        s = g;
    try {
        for (var a = W(n); a && (a.nodeType !== R || a.data !== z);) a = B(a);
        if (!a) throw S;
        b(!0), M(a), G();
        const l = L(e, { ...t,
            anchor: a
        });
        if (g === null || g.nodeType !== R || g.data !== X) throw Z(), S;
        return b(!1), l
    } catch (l) {
        if (l === S) return t.recover === !1 && F(), N(), J(n), b(!1), I(e, t);
        throw l
    } finally {
        b(u), M(s)
    }
}
const h = new Map;

function L(e, {
    target: t,
    anchor: n,
    props: u = {},
    events: s,
    context: a,
    intro: l = !0
}) {
    N();
    var f = new Set,
        d = c => {
            for (var r = 0; r < c.length; r++) {
                var o = c[r];
                if (!f.has(o)) {
                    f.add(o);
                    var v = ge(o);
                    t.addEventListener(o, w, {
                        passive: v
                    });
                    var _ = h.get(o);
                    _ === void 0 ? (document.addEventListener(o, w, {
                        passive: v
                    }), h.set(o, 1)) : h.set(o, _ + 1)
                }
            }
        };
    d(K(ye)), P.add(d);
    var p = void 0,
        E = Q(() => {
            var c = n ? ? t.appendChild(ee());
            return te(() => {
                if (a) {
                    ae({});
                    var r = i;
                    r.c = a
                }
                s && (u.$$events = s), O && ne(c, null), p = e(c, u) || {}, O && ($.nodes_end = g), a && re()
            }), () => {
                for (var r of f) {
                    t.removeEventListener(r, w);
                    var o = h.get(r);
                    --o === 0 ? (document.removeEventListener(r, w), h.delete(r)) : h.set(r, o)
                }
                P.delete(d), c !== n && c.parentNode ? .removeChild(c)
            }
        });
    return A.set(p, E), p
}
let A = new WeakMap;

function be(e, t) {
    const n = A.get(e);
    return n ? (A.delete(e), n(t)) : Promise.resolve()
}

function we() {
    return T === null && oe(), (T.ac ? ? = new AbortController).signal
}

function Y(e) {
    i === null && y(), ie && i.l !== null ? D(i).m.push(e) : se(() => {
        const t = C(e);
        if (typeof t == "function") return t
    })
}

function Ee(e) {
    i === null && y(), Y(() => () => C(e))
}

function Se(e, t, {
    bubbles: n = !1,
    cancelable: u = !1
} = {}) {
    return new CustomEvent(e, {
        detail: t,
        bubbles: n,
        cancelable: u
    })
}

function Te() {
    const e = i;
    return e === null && y(), (t, n, u) => {
        const s = e.s.$$events ? .[t];
        if (s) {
            const a = V(s) ? s.slice() : [s],
                l = Se(t, n, u);
            for (const f of a) f.call(e.x, l);
            return !l.defaultPrevented
        }
        return !0
    }
}

function Ne(e) {
    i === null && y(), i.l === null && j(), D(i).b.push(e)
}

function Oe(e) {
    i === null && y(), i.l === null && j(), D(i).a.push(e)
}

function D(e) {
    var t = e.l;
    return t.u ? ? = {
        a: [],
        b: [],
        m: []
    }
}
const ke = Object.freeze(Object.defineProperty({
    __proto__: null,
    afterUpdate: Oe,
    beforeUpdate: Ne,
    createEventDispatcher: Te,
    createRawSnippet: ve,
    flushSync: le,
    getAbortSignal: we,
    getAllContexts: ue,
    getContext: ce,
    hasContext: fe,
    hydrate: me,
    mount: I,
    onDestroy: Ee,
    onMount: Y,
    setContext: de,
    settled: _e,
    tick: pe,
    unmount: be,
    untrack: C
}, Symbol.toStringTag, {
    value: "Module"
}));
export {
    ke as a, me as h, I as m, Y as o, De as s, be as u
};