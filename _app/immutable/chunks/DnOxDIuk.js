var Me = Array.isArray,
    Fe = Array.prototype.indexOf,
    Sn = Array.from,
    Gt = Object.defineProperty,
    it = Object.getOwnPropertyDescriptor,
    qe = Object.getOwnPropertyDescriptors,
    Le = Object.prototype,
    je = Array.prototype,
    ne = Object.getPrototypeOf,
    Kt = Object.isExtensible;
const On = () => {};

function Cn(t) {
    return t()
}

function re(t) {
    for (var e = 0; e < t.length; e++) t[e]()
}

function Ye() {
    var t, e, n = new Promise((r, a) => {
        t = r, e = a
    });
    return {
        promise: n,
        resolve: t,
        reject: e
    }
}
const x = 2,
    Nt = 4,
    gt = 8,
    ct = 16,
    M = 32,
    et = 64,
    se = 128,
    S = 256,
    ht = 512,
    y = 1024,
    T = 2048,
    K = 4096,
    j = 8192,
    nt = 16384,
    Dt = 32768,
    ae = 65536,
    Wt = 1 << 17,
    He = 1 << 18,
    It = 1 << 19,
    Pt = 1 << 20,
    Rt = 1 << 21,
    Mt = 1 << 22,
    H = 1 << 23,
    U = Symbol("$state"),
    Nn = Symbol("legacy props"),
    Dn = Symbol(""),
    Ft = new class extends Error {
        name = "StaleReactionError";
        message = "The reaction that called `getAbortSignal()` was re-run or destroyed"
    },
    qt = 3,
    ie = 8;

function Ue() {
    throw new Error("https://svelte.dev/e/await_outside_boundary")
}

function Be(t) {
    throw new Error("https://svelte.dev/e/lifecycle_outside_component")
}

function Ve() {
    throw new Error("https://svelte.dev/e/async_derived_orphan")
}

function $e(t) {
    throw new Error("https://svelte.dev/e/effect_in_teardown")
}

function Ge() {
    throw new Error("https://svelte.dev/e/effect_in_unowned_derived")
}

function Ke(t) {
    throw new Error("https://svelte.dev/e/effect_orphan")
}

function We() {
    throw new Error("https://svelte.dev/e/effect_update_depth_exceeded")
}

function Pn() {
    throw new Error("https://svelte.dev/e/get_abort_signal_outside_reaction")
}

function Mn() {
    throw new Error("https://svelte.dev/e/hydration_failed")
}

function Fn(t) {
    throw new Error("https://svelte.dev/e/lifecycle_legacy_only")
}

function qn(t) {
    throw new Error("https://svelte.dev/e/props_invalid_value")
}

function ze() {
    throw new Error("https://svelte.dev/e/state_descriptors_fixed")
}

function Xe() {
    throw new Error("https://svelte.dev/e/state_prototype_fixed")
}

function Ze() {
    throw new Error("https://svelte.dev/e/state_unsafe_mutation")
}
const Ln = 1,
    jn = 2,
    Yn = 4,
    Hn = 8,
    Un = 16,
    Bn = 1,
    Vn = 2,
    $n = 4,
    Gn = 8,
    Kn = 16,
    fe = 1,
    Je = 2,
    Qe = "[",
    tn = "[!",
    en = "]",
    Lt = {},
    g = Symbol(),
    Wn = "http://www.w3.org/1999/xhtml";

function jt(t) {
    console.warn("https://svelte.dev/e/hydration_mismatch")
}
let O = !1;

function zn(t) {
    O = t
}
let p;

function Z(t) {
    if (t === null) throw jt(), Lt;
    return p = t
}

function nn() {
    return Z(W(p))
}

function Xn(t) {
    if (O) {
        if (W(p) !== null) throw jt(), Lt;
        p = t
    }
}

function Zn(t = 1) {
    if (O) {
        for (var e = t, n = p; e--;) n = W(n);
        p = n
    }
}

function Jn() {
    for (var t = 0, e = p;;) {
        if (e.nodeType === ie) {
            var n = e.data;
            if (n === en) {
                if (t === 0) return e;
                t -= 1
            } else(n === Qe || n === tn) && (t += 1)
        }
        var r = W(e);
        e.remove(), e = r
    }
}

function Qn(t) {
    if (!t || t.nodeType !== ie) throw jt(), Lt;
    return t.data
}

function le(t) {
    return t === this.v
}

function rn(t, e) {
    return t != t ? e == e : t !== e || t !== null && typeof t == "object" || typeof t == "function"
}

function ue(t) {
    return !rn(t, this.v)
}
let Et = !1;

function tr() {
    Et = !0
}
let w = null;

function dt(t) {
    w = t
}

function er(t) {
    return bt().get(t)
}

function nr(t, e) {
    return bt().set(t, e), e
}

function rr(t) {
    return bt().has(t)
}

function sr() {
    return bt()
}

function ar(t, e = !1, n) {
    w = {
        p: w,
        c: null,
        e: null,
        s: t,
        x: null,
        l: Et && !e ? {
            s: null,
            u: null,
            $: []
        } : null
    }
}

function ir(t) {
    var e = w,
        n = e.e;
    if (n !== null) {
        e.e = null;
        for (var r of n) be(r)
    }
    return t !== void 0 && (e.x = t), w = e.p, t ? ? {}
}

function _t() {
    return !Et || w !== null && w.l === null
}

function bt(t) {
    return w === null && Be(), w.c ? ? = new Map(sn(w) || void 0)
}

function sn(t) {
    let e = t.p;
    for (; e !== null;) {
        const n = e.c;
        if (n !== null) return n;
        e = e.p
    }
    return null
}
const an = new WeakMap;

function fn(t) {
    var e = v;
    if (e === null) return _.f |= H, t;
    if ((e.f & Dt) === 0) {
        if ((e.f & se) === 0) throw !e.parent && t instanceof Error && oe(t), t;
        e.b.error(t)
    } else Yt(t, e)
}

function Yt(t, e) {
    for (; e !== null;) {
        if ((e.f & se) !== 0) try {
            e.b.error(t);
            return
        } catch (n) {
            t = n
        }
        e = e.parent
    }
    throw t instanceof Error && oe(t), t
}

function oe(t) {
    const e = an.get(t);
    e && (Gt(t, "message", {
        value: e.message
    }), Gt(t, "stack", {
        value: e.stack
    }))
}
const ln = typeof requestIdleCallback > "u" ? t => setTimeout(t, 1) : requestIdleCallback;
let lt = [],
    ut = [];

function ce() {
    var t = lt;
    lt = [], re(t)
}

function _e() {
    var t = ut;
    ut = [], re(t)
}

function fr(t) {
    lt.length === 0 && queueMicrotask(ce), lt.push(t)
}

function lr(t) {
    ut.length === 0 && ln(_e), ut.push(t)
}

function un() {
    lt.length > 0 && ce(), ut.length > 0 && _e()
}

function on() {
    for (var t = v.b; t !== null && !t.has_pending_snippet();) t = t.parent;
    return t === null && Ue(), t
}

function Ht(t) {
    var e = x | T,
        n = _ !== null && (_.f & x) !== 0 ? _ : null;
    return v === null || n !== null && (n.f & S) !== 0 ? e |= S : v.f |= It, {
        ctx: w,
        deps: null,
        effects: null,
        equals: le,
        f: e,
        fn: t,
        reactions: null,
        rv: 0,
        v: g,
        wv: 0,
        parent: n ? ? v,
        ac: null
    }
}

function cn(t, e) {
    let n = v;
    n === null && Ve();
    var r = n.b,
        a = void 0,
        s = Bt(g),
        f = null,
        u = !_;
    return mn(() => {
        try {
            var i = t()
        } catch (h) {
            i = Promise.reject(h)
        }
        var l = () => i;
        a = f ? .then(l, l) ? ? Promise.resolve(i), f = a;
        var o = k,
            c = r.pending;
        u && (r.update_pending_count(1), c || o.increment());
        const d = (h, A = void 0) => {
            f = null, c || o.activate(), A ? A !== Ft && (s.f |= H, Ot(s, A)) : ((s.f & H) !== 0 && (s.f ^= H), Ot(s, h)), u && (r.update_pending_count(-1), c || o.decrement()), de()
        };
        if (a.then(d, h => d(null, h || "unknown")), o) return () => {
            queueMicrotask(() => o.neuter())
        }
    }), new Promise(i => {
        function l(o) {
            function c() {
                o === a ? i(s) : l(a)
            }
            o.then(c, c)
        }
        l(a)
    })
}

function ur(t) {
    const e = Ht(t);
    return Se(e), e
}

function _n(t) {
    const e = Ht(t);
    return e.equals = ue, e
}

function ve(t) {
    var e = t.effects;
    if (e !== null) {
        t.effects = null;
        for (var n = 0; n < e.length; n += 1) G(e[n])
    }
}

function vn(t) {
    for (var e = t.parent; e !== null;) {
        if ((e.f & x) === 0) return e;
        e = e.parent
    }
    return null
}

function Ut(t) {
    var e, n = v;
    wt(vn(t));
    try {
        ve(t), e = Ne(t)
    } finally {
        wt(n)
    }
    return e
}

function he(t) {
    var e = Ut(t);
    if (t.equals(e) || (t.v = e, t.wv = Oe()), !rt)
        if (J !== null) J.set(t, t.v);
        else {
            var n = (q || (t.f & S) !== 0) && t.deps !== null ? K : y;
            m(t, n)
        }
}

function hn(t, e, n) {
    const r = _t() ? Ht : _n;
    if (e.length === 0) {
        n(t.map(r));
        return
    }
    var a = k,
        s = v,
        f = dn(),
        u = on();
    Promise.all(e.map(i => cn(i))).then(i => {
        a ? .activate(), f();
        try {
            n([...t.map(r), ...i])
        } catch (l) {
            (s.f & nt) === 0 && Yt(l, s)
        }
        a ? .deactivate(), de()
    }).catch(i => {
        u.error(i)
    })
}

function dn() {
    var t = v,
        e = _,
        n = w;
    return function() {
        wt(t), tt(e), dt(n)
    }
}

function de() {
    wt(null), tt(null), dt(null)
}
const vt = new Set;
let k = null,
    J = null,
    zt = new Set,
    pt = [];

function pe() {
    const t = pt.shift();
    pt.length > 0 && queueMicrotask(pe), t()
}
let z = [],
    Tt = null,
    St = !1;
class $ {#
    l = new Map;#
    a = new Map;#
    i = new Set;#
    e = 0;#
    u = null;#
    o = !1;#
    r = [];#
    f = [];#
    n = [];#
    t = [];#
    s = [];
    skipped_effects = new Set;#
    _(e) {
        z = [];
        var n = null;
        if (vt.size > 1) {
            n = new Map, J = new Map;
            for (const [s, f] of this.#l) n.set(s, {
                v: s.v,
                wv: s.wv
            }), s.v = f;
            for (const s of vt)
                if (s !== this)
                    for (const [f, u] of s.#a) n.has(f) || (n.set(f, {
                        v: f.v,
                        wv: f.wv
                    }), f.v = u)
        }
        for (const s of e) this.#v(s);
        if (this.#r.length === 0 && this.#e === 0) {
            var r = this.#n,
                a = this.#t;
            this.#n = [], this.#t = [], this.#s = [], this.#c(), Xt(r), Xt(a), this.#u ? .resolve()
        } else {
            for (const s of this.#n) m(s, y);
            for (const s of this.#t) m(s, y);
            for (const s of this.#s) m(s, y)
        }
        if (n) {
            for (const [s, {
                    v: f,
                    wv: u
                }] of n) s.wv <= u && (s.v = f);
            J = null
        }
        for (const s of this.#r) ft(s);
        for (const s of this.#f) ft(s);
        this.#r = [], this.#f = []
    }#
    v(e) {
        e.f ^= y;
        for (var n = e.first; n !== null;) {
            var r = n.f,
                a = (r & (M | et)) !== 0,
                s = a && (r & y) !== 0,
                f = s || (r & j) !== 0 || this.skipped_effects.has(n);
            if (!f && n.fn !== null) {
                if (a) n.f ^= y;
                else if ((r & Nt) !== 0) this.#t.push(n);
                else if (xt(n))
                    if ((r & Mt) !== 0) {
                        var u = n.b ? .pending ? this.#f : this.#r;
                        u.push(n)
                    } else(n.f & ct) !== 0 && this.#s.push(n), ft(n);
                var i = n.first;
                if (i !== null) {
                    n = i;
                    continue
                }
            }
            var l = n.parent;
            for (n = n.next; n === null && l !== null;) n = l.next, l = l.parent
        }
    }
    capture(e, n) {
        this.#a.has(e) || this.#a.set(e, n), this.#l.set(e, e.v)
    }
    activate() {
        k = this
    }
    deactivate() {
        k = null;
        for (const e of zt)
            if (zt.delete(e), e(), k !== null) break
    }
    neuter() {
        this.#o = !0
    }
    flush() {
        z.length > 0 ? this.flush_effects() : this.#c(), k === this && (this.#e === 0 && vt.delete(this), this.deactivate())
    }
    flush_effects() {
        var e = X;
        St = !0;
        try {
            var n = 0;
            for (Qt(!0); z.length > 0;) {
                if (n++ > 1e3) {
                    var r, a;
                    wn()
                }
                this.#_(z), B.clear()
            }
        } finally {
            St = !1, Qt(e), Tt = null
        }
    }#
    c() {
        if (!this.#o)
            for (const e of this.#i) e();
        this.#i.clear()
    }
    increment() {
        this.#e += 1
    }
    decrement() {
        if (this.#e -= 1, this.#e === 0) {
            for (const e of this.#n) m(e, T), L(e);
            for (const e of this.#t) m(e, T), L(e);
            for (const e of this.#s) m(e, T), L(e);
            this.#n = [], this.#t = [], this.flush()
        } else this.deactivate()
    }
    add_callback(e) {
        this.#i.add(e)
    }
    settled() {
        return (this.#u ? ? = Ye()).promise
    }
    static ensure(e = !0) {
        if (k === null) {
            const n = k = new $;
            vt.add(k), e && $.enqueue(() => {
                k === n && n.flush()
            })
        }
        return k
    }
    static enqueue(e) {
        pt.length === 0 && queueMicrotask(pe), pt.unshift(e)
    }
}

function pn(t) {
    var e;
    const n = $.ensure(!1);
    for (t && (n.flush_effects(), e = t());;) {
        if (un(), z.length === 0) return n === k && n.flush(), Tt = null, e;
        n.flush_effects()
    }
}

function wn() {
    try {
        We()
    } catch (t) {
        Yt(t, Tt)
    }
}

function Xt(t) {
    var e = t.length;
    if (e !== 0) {
        for (var n = 0; n < e; n++) {
            var r = t[n];
            if ((r.f & (nt | j)) === 0 && xt(r)) {
                var a = yt;
                if (ft(r), r.deps === null && r.first === null && r.nodes_start === null && (r.teardown === null && r.ac === null ? Ae(r) : r.fn = null), yt > a && (r.f & Pt) !== 0) break
            }
        }
        for (; n < e; n += 1) L(t[n])
    }
}

function L(t) {
    for (var e = Tt = t; e.parent !== null;) {
        e = e.parent;
        var n = e.f;
        if (St && e === v && (n & ct) !== 0) return;
        if ((n & (et | M)) !== 0) {
            if ((n & y) === 0) return;
            e.f ^= y
        }
    }
    z.push(e)
}
const B = new Map;

function Bt(t, e) {
    var n = {
        f: 0,
        v: t,
        reactions: null,
        equals: le,
        rv: 0,
        wv: 0
    };
    return n
}

function F(t, e) {
    const n = Bt(t);
    return Se(n), n
}

function or(t, e = !1, n = !0) {
    const r = Bt(t);
    return e || (r.equals = ue), Et && n && w !== null && w.l !== null && (w.l.s ? ? = []).push(r), r
}

function Y(t, e, n = !1) {
    _ !== null && (!N || (_.f & Wt) !== 0) && _t() && (_.f & (x | ct | Mt | Wt)) !== 0 && !P ? .includes(t) && Ze();
    let r = n ? st(e) : e;
    return Ot(t, r)
}

function Ot(t, e) {
    if (!t.equals(e)) {
        var n = t.v;
        rt ? B.set(t, e) : B.set(t, n), t.v = e, $.ensure().capture(t, n), (t.f & x) !== 0 && ((t.f & T) !== 0 && Ut(t), m(t, (t.f & S) === 0 ? y : K)), t.wv = Oe(), we(t, T), _t() && v !== null && (v.f & y) !== 0 && (v.f & (M | et)) === 0 && (R === null ? xn([t]) : R.push(t))
    }
    return e
}

function kt(t) {
    Y(t, t.v + 1)
}

function we(t, e) {
    var n = t.reactions;
    if (n !== null)
        for (var r = _t(), a = n.length, s = 0; s < a; s++) {
            var f = n[s],
                u = f.f;
            !r && f === v || ((u & T) === 0 && m(f, e), (u & x) !== 0 ? we(f, K) : (u & T) === 0 && L(f))
        }
}

function st(t) {
    if (typeof t != "object" || t === null || U in t) return t;
    const e = ne(t);
    if (e !== Le && e !== je) return t;
    var n = new Map,
        r = Me(t),
        a = F(0),
        s = V,
        f = u => {
            if (V === s) return u();
            var i = _,
                l = V;
            tt(null), ee(s);
            var o = u();
            return tt(i), ee(l), o
        };
    return r && n.set("length", F(t.length)), new Proxy(t, {
        defineProperty(u, i, l) {
            (!("value" in l) || l.configurable === !1 || l.enumerable === !1 || l.writable === !1) && ze();
            var o = n.get(i);
            return o === void 0 ? o = f(() => {
                var c = F(l.value);
                return n.set(i, c), c
            }) : Y(o, l.value, !0), !0
        },
        deleteProperty(u, i) {
            var l = n.get(i);
            if (l === void 0) {
                if (i in u) {
                    const o = f(() => F(g));
                    n.set(i, o), kt(a)
                }
            } else Y(l, g), kt(a);
            return !0
        },
        get(u, i, l) {
            if (i === U) return t;
            var o = n.get(i),
                c = i in u;
            if (o === void 0 && (!c || it(u, i) ? .writable) && (o = f(() => {
                    var h = st(c ? u[i] : g),
                        A = F(h);
                    return A
                }), n.set(i, o)), o !== void 0) {
                var d = at(o);
                return d === g ? void 0 : d
            }
            return Reflect.get(u, i, l)
        },
        getOwnPropertyDescriptor(u, i) {
            var l = Reflect.getOwnPropertyDescriptor(u, i);
            if (l && "value" in l) {
                var o = n.get(i);
                o && (l.value = at(o))
            } else if (l === void 0) {
                var c = n.get(i),
                    d = c ? .v;
                if (c !== void 0 && d !== g) return {
                    enumerable: !0,
                    configurable: !0,
                    value: d,
                    writable: !0
                }
            }
            return l
        },
        has(u, i) {
            if (i === U) return !0;
            var l = n.get(i),
                o = l !== void 0 && l.v !== g || Reflect.has(u, i);
            if (l !== void 0 || v !== null && (!o || it(u, i) ? .writable)) {
                l === void 0 && (l = f(() => {
                    var d = o ? st(u[i]) : g,
                        h = F(d);
                    return h
                }), n.set(i, l));
                var c = at(l);
                if (c === g) return !1
            }
            return o
        },
        set(u, i, l, o) {
            var c = n.get(i),
                d = i in u;
            if (r && i === "length")
                for (var h = l; h < c.v; h += 1) {
                    var A = n.get(h + "");
                    A !== void 0 ? Y(A, g) : h in u && (A = f(() => F(g)), n.set(h + "", A))
                }
            if (c === void 0)(!d || it(u, i) ? .writable) && (c = f(() => F(void 0)), Y(c, st(l)), n.set(i, c));
            else {
                d = c.v !== g;
                var Pe = f(() => st(l));
                Y(c, Pe)
            }
            var Vt = Reflect.getOwnPropertyDescriptor(u, i);
            if (Vt ? .set && Vt.set.call(o, l), !d) {
                if (r && typeof i == "string") {
                    var $t = n.get("length"),
                        At = Number(i);
                    Number.isInteger(At) && At >= $t.v && Y($t, At + 1)
                }
                kt(a)
            }
            return !0
        },
        ownKeys(u) {
            at(a);
            var i = Reflect.ownKeys(u).filter(c => {
                var d = n.get(c);
                return d === void 0 || d.v !== g
            });
            for (var [l, o] of n) o.v !== g && !(l in u) && i.push(l);
            return i
        },
        setPrototypeOf() {
            Xe()
        }
    })
}

function Zt(t) {
    try {
        if (t !== null && typeof t == "object" && U in t) return t[U]
    } catch {}
    return t
}

function cr(t, e) {
    return Object.is(Zt(t), Zt(e))
}
var Jt, ye, me, ge;

function _r() {
    if (Jt === void 0) {
        Jt = window, ye = /Firefox/.test(navigator.userAgent);
        var t = Element.prototype,
            e = Node.prototype,
            n = Text.prototype;
        me = it(e, "firstChild").get, ge = it(e, "nextSibling").get, Kt(t) && (t.__click = void 0, t.__className = void 0, t.__attributes = null, t.__style = void 0, t.__e = void 0), Kt(n) && (n.__t = void 0)
    }
}

function Q(t = "") {
    return document.createTextNode(t)
}

function C(t) {
    return me.call(t)
}

function W(t) {
    return ge.call(t)
}

function vr(t, e) {
    if (!O) return C(t);
    var n = C(p);
    if (n === null) n = p.appendChild(Q());
    else if (e && n.nodeType !== qt) {
        var r = Q();
        return n ? .before(r), Z(r), r
    }
    return Z(n), n
}

function hr(t, e) {
    if (!O) {
        var n = C(t);
        return n instanceof Comment && n.data === "" ? W(n) : n
    }
    return p
}

function dr(t, e = 1, n = !1) {
    let r = O ? p : t;
    for (var a; e--;) a = r, r = W(r);
    if (!O) return r;
    if (n && r ? .nodeType !== qt) {
        var s = Q();
        return r === null ? a ? .after(s) : r.before(s), Z(s), s
    }
    return Z(r), r
}

function pr(t) {
    t.textContent = ""
}

function wr() {
    return !1
}

function Ee(t) {
    v === null && _ === null && Ke(), _ !== null && (_.f & S) !== 0 && v === null && Ge(), rt && $e()
}

function yn(t, e) {
    var n = e.last;
    n === null ? e.last = e.first = t : (n.next = t, t.prev = n, e.last = t)
}

function I(t, e, n, r = !0) {
    var a = v;
    a !== null && (a.f & j) !== 0 && (t |= j);
    var s = {
        ctx: w,
        deps: null,
        nodes_start: null,
        nodes_end: null,
        f: t | T,
        first: null,
        fn: e,
        last: null,
        next: null,
        parent: a,
        b: a && a.b,
        prev: null,
        teardown: null,
        transitions: null,
        wv: 0,
        ac: null
    };
    if (n) try {
        ft(s), s.f |= Dt
    } catch (i) {
        throw G(s), i
    } else e !== null && L(s);
    var f = n && s.deps === null && s.first === null && s.nodes_start === null && s.teardown === null && (s.f & It) === 0;
    if (!f && r && (a !== null && yn(s, a), _ !== null && (_.f & x) !== 0)) {
        var u = _;
        (u.effects ? ? = []).push(s)
    }
    return s
}

function yr(t) {
    const e = I(gt, null, !1);
    return m(e, y), e.teardown = t, e
}

function mr(t) {
    Ee();
    var e = v.f,
        n = !_ && (e & M) !== 0 && (e & Dt) === 0;
    if (n) {
        var r = w;
        (r.e ? ? = []).push(t)
    } else return be(t)
}

function be(t) {
    return I(Nt | Pt, t, !1)
}

function gr(t) {
    return Ee(), I(gt | Pt, t, !0)
}

function Er(t) {
    $.ensure();
    const e = I(et, t, !0);
    return (n = {}) => new Promise(r => {
        n.outro ? bn(e, () => {
            G(e), r(void 0)
        }) : (G(e), r(void 0))
    })
}

function br(t) {
    return I(Nt, t, !1)
}

function mn(t) {
    return I(Mt | It, t, !0)
}

function Tr(t, e = 0) {
    return I(gt | e, t, !0)
}

function xr(t, e = [], n = []) {
    hn(e, n, r => {
        I(gt, () => t(...r.map(at)), !0)
    })
}

function Ar(t, e = 0) {
    var n = I(ct | e, t, !0);
    return n
}

function kr(t, e = !0) {
    return I(M, t, !0, e)
}

function Te(t) {
    var e = t.teardown;
    if (e !== null) {
        const n = rt,
            r = _;
        te(!0), tt(null);
        try {
            e.call(null)
        } finally {
            te(n), tt(r)
        }
    }
}

function xe(t, e = !1) {
    var n = t.first;
    for (t.first = t.last = null; n !== null;) {
        n.ac ? .abort(Ft);
        var r = n.next;
        (n.f & et) !== 0 ? n.parent = null : G(n, e), n = r
    }
}

function gn(t) {
    for (var e = t.first; e !== null;) {
        var n = e.next;
        (e.f & M) === 0 && G(e), e = n
    }
}

function G(t, e = !0) {
    var n = !1;
    (e || (t.f & He) !== 0) && t.nodes_start !== null && t.nodes_end !== null && (En(t.nodes_start, t.nodes_end), n = !0), xe(t, e && !n), mt(t, 0), m(t, nt);
    var r = t.transitions;
    if (r !== null)
        for (const s of r) s.stop();
    Te(t);
    var a = t.parent;
    a !== null && a.first !== null && Ae(t), t.next = t.prev = t.teardown = t.ctx = t.deps = t.fn = t.nodes_start = t.nodes_end = t.ac = null
}

function En(t, e) {
    for (; t !== null;) {
        var n = t === e ? null : W(t);
        t.remove(), t = n
    }
}

function Ae(t) {
    var e = t.parent,
        n = t.prev,
        r = t.next;
    n !== null && (n.next = r), r !== null && (r.prev = n), e !== null && (e.first === t && (e.first = r), e.last === t && (e.last = n))
}

function bn(t, e) {
    var n = [];
    ke(t, n, !0), Tn(n, () => {
        G(t), e && e()
    })
}

function Tn(t, e) {
    var n = t.length;
    if (n > 0) {
        var r = () => --n || e();
        for (var a of t) a.out(r)
    } else e()
}

function ke(t, e, n) {
    if ((t.f & j) === 0) {
        if (t.f ^= j, t.transitions !== null)
            for (const f of t.transitions)(f.is_global || n) && e.push(f);
        for (var r = t.first; r !== null;) {
            var a = r.next,
                s = (r.f & ae) !== 0 || (r.f & M) !== 0;
            ke(r, e, s ? n : !1), r = a
        }
    }
}

function Rr(t) {
    Re(t, !0)
}

function Re(t, e) {
    if ((t.f & j) !== 0) {
        t.f ^= j, (t.f & y) === 0 && (m(t, T), L(t));
        for (var n = t.first; n !== null;) {
            var r = n.next,
                a = (n.f & ae) !== 0 || (n.f & M) !== 0;
            Re(n, a ? e : !1), n = r
        }
        if (t.transitions !== null)
            for (const s of t.transitions)(s.is_global || e) && s.in()
    }
}
let X = !1;

function Qt(t) {
    X = t
}
let rt = !1;

function te(t) {
    rt = t
}
let _ = null,
    N = !1;

function tt(t) {
    _ = t
}
let v = null;

function wt(t) {
    v = t
}
let P = null;

function Se(t) {
    _ !== null && (P === null ? P = [t] : P.push(t))
}
let E = null,
    b = 0,
    R = null;

function xn(t) {
    R = t
}
let yt = 1,
    ot = 0,
    V = ot;

function ee(t) {
    V = t
}
let q = !1;

function Oe() {
    return ++yt
}

function xt(t) {
    var e = t.f;
    if ((e & T) !== 0) return !0;
    if ((e & K) !== 0) {
        var n = t.deps,
            r = (e & S) !== 0;
        if (n !== null) {
            var a, s, f = (e & ht) !== 0,
                u = r && v !== null && !q,
                i = n.length;
            if ((f || u) && (v === null || (v.f & nt) === 0)) {
                var l = t,
                    o = l.parent;
                for (a = 0; a < i; a++) s = n[a], (f || !s ? .reactions ? .includes(l)) && (s.reactions ? ? = []).push(l);
                f && (l.f ^= ht), u && o !== null && (o.f & S) === 0 && (l.f ^= S)
            }
            for (a = 0; a < i; a++)
                if (s = n[a], xt(s) && he(s), s.wv > t.wv) return !0
        }(!r || v !== null && !q) && m(t, y)
    }
    return !1
}

function Ce(t, e, n = !0) {
    var r = t.reactions;
    if (r !== null && !P ? .includes(t))
        for (var a = 0; a < r.length; a++) {
            var s = r[a];
            (s.f & x) !== 0 ? Ce(s, e, !1) : e === s && (n ? m(s, T) : (s.f & y) !== 0 && m(s, K), L(s))
        }
}

function Ne(t) {
    var e = E,
        n = b,
        r = R,
        a = _,
        s = q,
        f = P,
        u = w,
        i = N,
        l = V,
        o = t.f;
    E = null, b = 0, R = null, q = (o & S) !== 0 && (N || !X || _ === null), _ = (o & (M | et)) === 0 ? t : null, P = null, dt(t.ctx), N = !1, V = ++ot, t.ac !== null && (t.ac.abort(Ft), t.ac = null);
    try {
        t.f |= Rt;
        var c = (0, t.fn)(),
            d = t.deps;
        if (E !== null) {
            var h;
            if (mt(t, b), d !== null && b > 0)
                for (d.length = b + E.length, h = 0; h < E.length; h++) d[b + h] = E[h];
            else t.deps = d = E;
            if (!q || (o & x) !== 0 && t.reactions !== null)
                for (h = b; h < d.length; h++)(d[h].reactions ? ? = []).push(t)
        } else d !== null && b < d.length && (mt(t, b), d.length = b);
        if (_t() && R !== null && !N && d !== null && (t.f & (x | K | T)) === 0)
            for (h = 0; h < R.length; h++) Ce(R[h], t);
        return a !== null && a !== t && (ot++, R !== null && (r === null ? r = R : r.push(...R))), (t.f & H) !== 0 && (t.f ^= H), c
    } catch (A) {
        return fn(A)
    } finally {
        t.f ^= Rt, E = e, b = n, R = r, _ = a, q = s, P = f, dt(u), N = i, V = l
    }
}

function An(t, e) {
    let n = e.reactions;
    if (n !== null) {
        var r = Fe.call(n, t);
        if (r !== -1) {
            var a = n.length - 1;
            a === 0 ? n = e.reactions = null : (n[r] = n[a], n.pop())
        }
    }
    n === null && (e.f & x) !== 0 && (E === null || !E.includes(e)) && (m(e, K), (e.f & (S | ht)) === 0 && (e.f ^= ht), ve(e), mt(e, 0))
}

function mt(t, e) {
    var n = t.deps;
    if (n !== null)
        for (var r = e; r < n.length; r++) An(t, n[r])
}

function ft(t) {
    var e = t.f;
    if ((e & nt) === 0) {
        m(t, y);
        var n = v,
            r = X;
        v = t, X = !0;
        try {
            (e & ct) !== 0 ? gn(t) : xe(t), Te(t);
            var a = Ne(t);
            t.teardown = typeof a == "function" ? a : null, t.wv = yt;
            var s
        } finally {
            X = r, v = n
        }
    }
}
async function Sr() {
    await Promise.resolve(), pn()
}

function Or() {
    return $.ensure().settled()
}

function at(t) {
    var e = t.f,
        n = (e & x) !== 0;
    if (_ !== null && !N) {
        var r = v !== null && (v.f & nt) !== 0;
        if (!r && !P ? .includes(t)) {
            var a = _.deps;
            if ((_.f & Rt) !== 0) t.rv < ot && (t.rv = ot, E === null && a !== null && a[b] === t ? b++ : E === null ? E = [t] : (!q || !E.includes(t)) && E.push(t));
            else {
                (_.deps ? ? = []).push(t);
                var s = t.reactions;
                s === null ? t.reactions = [_] : s.includes(_) || s.push(_)
            }
        }
    } else if (n && t.deps === null && t.effects === null) {
        var f = t,
            u = f.parent;
        u !== null && (u.f & S) === 0 && (f.f ^= S)
    }
    if (rt) {
        if (B.has(t)) return B.get(t);
        if (n) {
            f = t;
            var i = f.v;
            return ((f.f & y) === 0 && f.reactions !== null || De(f)) && (i = Ut(f)), B.set(f, i), i
        }
    } else if (n) {
        if (f = t, J ? .has(f)) return J.get(f);
        xt(f) && he(f)
    }
    if ((t.f & H) !== 0) throw t.v;
    return t.v
}

function De(t) {
    if (t.v === g) return !0;
    if (t.deps === null) return !1;
    for (const e of t.deps)
        if (B.has(e) || (e.f & x) !== 0 && De(e)) return !0;
    return !1
}

function Cr(t) {
    var e = N;
    try {
        return N = !0, t()
    } finally {
        N = e
    }
}
const kn = -7169;

function m(t, e) {
    t.f = t.f & kn | e
}

function Nr(t) {
    if (!(typeof t != "object" || !t || t instanceof EventTarget)) {
        if (U in t) Ct(t);
        else if (!Array.isArray(t))
            for (let e in t) {
                const n = t[e];
                typeof n == "object" && n && U in n && Ct(n)
            }
    }
}

function Ct(t, e = new Set) {
    if (typeof t == "object" && t !== null && !(t instanceof EventTarget) && !e.has(t)) {
        e.add(t), t instanceof Date && t.getTime();
        for (let r in t) try {
            Ct(t[r], e)
        } catch {}
        const n = ne(t);
        if (n !== Object.prototype && n !== Array.prototype && n !== Map.prototype && n !== Set.prototype && n !== Date.prototype) {
            const r = qe(n);
            for (let a in r) {
                const s = r[a].get;
                if (s) try {
                    s.call(t)
                } catch {}
            }
        }
    }
}

function Ie(t) {
    var e = document.createElement("template");
    return e.innerHTML = t.replaceAll("<!>", "<!---->"), e.content
}

function D(t, e) {
    var n = v;
    n.nodes_start === null && (n.nodes_start = t, n.nodes_end = e)
}

function Dr(t, e) {
    var n = (e & fe) !== 0,
        r = (e & Je) !== 0,
        a, s = !t.startsWith("<!>");
    return () => {
        if (O) return D(p, null), p;
        a === void 0 && (a = Ie(s ? t : "<!>" + t), n || (a = C(a)));
        var f = r || ye ? document.importNode(a, !0) : a.cloneNode(!0);
        if (n) {
            var u = C(f),
                i = f.lastChild;
            D(u, i)
        } else D(f, f);
        return f
    }
}

function Rn(t, e, n = "svg") {
    var r = !t.startsWith("<!>"),
        a = (e & fe) !== 0,
        s = `<${n}>${r?t:"<!>"+t}</${n}>`,
        f;
    return () => {
        if (O) return D(p, null), p;
        if (!f) {
            var u = Ie(s),
                i = C(u);
            if (a)
                for (f = document.createDocumentFragment(); C(i);) f.appendChild(C(i));
            else f = C(i)
        }
        var l = f.cloneNode(!0);
        if (a) {
            var o = C(l),
                c = l.lastChild;
            D(o, c)
        } else D(l, l);
        return l
    }
}

function Ir(t, e) {
    return Rn(t, e, "svg")
}

function Pr(t = "") {
    if (!O) {
        var e = Q(t + "");
        return D(e, e), e
    }
    var n = p;
    return n.nodeType !== qt && (n.before(n = Q()), Z(n)), D(n, n), n
}

function Mr() {
    if (O) return D(p, null), p;
    var t = document.createDocumentFragment(),
        e = document.createComment(""),
        n = Q();
    return t.append(e, n), D(e, n), t
}

function Fr(t, e) {
    if (O) {
        v.nodes_end = p, nn();
        return
    }
    t !== null && t.before(e)
}
export {
    _r as $, Cr as A, fr as B, Dr as C, w as D, ae as E, gr as F, mr as G, tn as H, re as I, Cn as J, at as K, Nr as L, Ht as M, ar as N, xr as O, ir as P, vr as Q, Xn as R, U as S, dr as T, g as U, Gt as V, tt as W, wt as X, Me as Y, _ as Z, v as _, nn as a, ie as a0, Qe as a1, W as a2, Lt as a3, en as a4, jt as a5, Mn as a6, pr as a7, Sn as a8, Er as a9, ur as aA, Pr as aB, Yn as aC, Ln as aD, jn as aE, Ot as aF, Bt as aG, Un as aH, j as aI, Hn as aJ, ke as aK, Tn as aL, En as aM, Dn as aN, Wn as aO, ne as aP, qe as aQ, lr as aR, cr as aS, Ir as aT, Zn as aU, rn as aV, Be as aa, Pn as ab, Fn as ac, Et as ad, pn as ae, sr as af, er as ag, rr as ah, nr as ai, Or as aj, Sr as ak, it as al, qn as am, $n as an, _n as ao, st as ap, Y as aq, rt as ar, nt as as, Gn as at, Vn as au, Bn as av, Kn as aw, Nn as ax, or as ay, F as az, Ar as b, Ie as c, D as d, kr as e, G as f, p as g, O as h, C as i, tr as j, Mr as k, hr as l, Fr as m, On as n, Jn as o, zn as p, Q as q, Qn as r, Z as s, yr as t, k as u, wr as v, Rr as w, bn as x, br as y, Tr as z
};