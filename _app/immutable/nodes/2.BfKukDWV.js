import "../chunks/NZTpNUN0.js";
import {
    W as Ti,
    X as wi,
    Z as us,
    _ as ti,
    q as sa,
    b as hs,
    aC as ra,
    s as Ue,
    h as yt,
    i as Le,
    a as Hn,
    K as r,
    ao as _s,
    r as fs,
    H as vs,
    o as Ni,
    p as Ln,
    g as ae,
    a0 as oa,
    a4 as ds,
    e as Yn,
    v as ps,
    aD as an,
    aE as sn,
    u as gs,
    aF as Si,
    ay as ms,
    aG as Ai,
    a8 as la,
    Y as ys,
    w as ca,
    x as xs,
    aH as bs,
    aI as Pn,
    B as Fn,
    f as ua,
    aJ as ks,
    a2 as ha,
    aK as Ts,
    a7 as ws,
    aL as Ns,
    O as ct,
    aM as Ss,
    a5 as As,
    a3 as Cs,
    d as Ci,
    c as js,
    aN as Ms,
    aO as Es,
    aP as qs,
    aQ as Rs,
    aR as Is,
    z as Ls,
    t as Ps,
    aS as Ds,
    N as re,
    aq as Z,
    G as De,
    C as ht,
    m as O,
    P as oe,
    az as lt,
    Q as m,
    T as b,
    R as g,
    ap as rn,
    aA as Ht,
    aT as le,
    l as K,
    k as Pe,
    aU as Dn,
    aB as ji
} from "../chunks/DnOxDIuk.js";
import {
    s as L,
    o as on
} from "../chunks/3NpDqyyu.js";
import {
    b as Oe,
    i as It
} from "../chunks/lNahgj0K.js";
import {
    q as Vn,
    d as Os,
    s as Bs,
    c as Gs,
    P as Xs,
    h as Mi,
    e as et,
    t as Ke,
    a as ne,
    b as Et,
    m as On,
    f as Ei,
    p as qi,
    g as ve,
    i as $,
    j as Ri,
    k as zs,
    l as Ws,
    n as Hs,
    w as Ys,
    r as Fs,
    o as Bn,
    u as Qt,
    v as Ii,
    x as Li,
    y as Vs,
    z as Us,
    A as Ks,
    B as Zs,
    C as de,
    D as Js,
    E as Qs,
    F as $s,
    G as tr,
    H as er,
    I as nr,
    J as ir,
    K as pe,
    L as _a,
    M as ar,
    N as sr,
    O as Ye,
    Q as rr,
    R as Je,
    S as or,
    T as lr,
    U as cr,
    V as ur,
    W as hr,
    X as xe,
    Y as _r,
    Z as fr,
    _ as Pi,
    $ as vr,
    a0 as dr,
    a1 as pr,
    a2 as fa,
    a3 as gr,
    a4 as mr,
    a5 as yr,
    a6 as ln,
    a7 as Di,
    a8 as cn,
    a9 as xr,
    aa as br,
    ab as un,
    ac as hn,
    ad as Be,
    ae as kr,
    af as Qe,
    ag as Oi,
    ah as Bi,
    ai as Tr,
    aj as Un,
    ak as va,
    al as wr,
    am as Nr,
    an as Sr,
    ao as Fe,
    ap as Ar,
    aq as da,
    ar as Cr,
    as as jr,
    at as Mr,
    au as Er,
    av as qr,
    aw as Rr,
    ax as Ir,
    ay as Lr,
    az as Kn,
    aA as qt,
    aB as Ge,
    aC as Pr,
    aD as Dr,
    aE as pa,
    aF as Or,
    aG as ut,
    aH as Br,
    aI as Gi,
    aJ as Gr,
    aK as Xr,
    aL as ge,
    aM as Yt,
    aN as Xe,
    aO as Lt,
    aP as Gn,
    aQ as ze,
    aR as z,
    aS as se,
    aT as _n,
    aU as ga,
    aV as ma,
    aW as Zn,
    aX as zr,
    aY as Wt,
    aZ as Xi,
    a_ as Wr,
    a$ as Hr,
    b0 as fe,
    b1 as Re,
    b2 as Yr,
    b3 as Fr,
    b4 as zi,
    b5 as Vr,
    b6 as Ur,
    b7 as Kr,
    b8 as Zr,
    b9 as Jr,
    ba as Qr,
    bb as $r,
    bc as ie
} from "../chunks/DaAxOwqo.js";
import {
    b as to
} from "../chunks/BaXJz9cb.js";
let Wi = !1;

function ya() {
    Wi || (Wi = !0, document.addEventListener("reset", t => {
        Promise.resolve().then(() => {
            if (!t.defaultPrevented)
                for (const e of t.target.elements) e.__on_r ? .()
        })
    }, {
        capture: !0
    }))
}

function eo(t) {
    var e = us,
        n = ti;
    Ti(null), wi(null);
    try {
        return t()
    } finally {
        Ti(e), wi(n)
    }
}

function no(t, e, n, i = n) {
    t.addEventListener(e, () => eo(n));
    const s = t.__on_r;
    s ? t.__on_r = () => {
        s(), i(!0)
    } : t.__on_r = () => i(!0), ya()
}

function me(t, e) {
    return e
}

function io(t, e, n) {
    for (var i = t.items, s = [], o = e.length, u = 0; u < o; u++) Ts(e[u].e, s, !0);
    var c = o > 0 && s.length === 0 && n !== null;
    if (c) {
        var a = n.parentNode;
        ws(a), a.append(n), i.clear(), Rt(t, e[0].prev, e[o - 1].next)
    }
    Ns(s, () => {
        for (var h = 0; h < o; h++) {
            var l = e[h];
            c || (i.delete(l.k), Rt(t, l.prev, l.next)), ua(l.e, !c)
        }
    })
}

function ye(t, e, n, i, s, o = null) {
    var u = t,
        c = {
            flags: e,
            items: new Map,
            first: null
        },
        a = (e & ra) !== 0;
    if (a) {
        var h = t;
        u = yt ? Ue(Le(h)) : h.appendChild(sa())
    }
    yt && Hn();
    var l = null,
        f = !1,
        _ = new Map,
        x = _s(() => {
            var p = n();
            return ys(p) ? p : p == null ? [] : la(p)
        }),
        d, w;

    function T() {
        ao(w, d, c, _, u, s, e, i, n), o !== null && (d.length === 0 ? l ? ca(l) : l = Yn(() => o(u)) : l !== null && xs(l, () => {
            l = null
        }))
    }
    hs(() => {
        w ? ? = ti, d = r(x);
        var p = d.length;
        if (f && p === 0) return;
        f = p === 0;
        let k = !1;
        if (yt) {
            var N = fs(u) === vs;
            N !== (p === 0) && (u = Ni(), Ue(u), Ln(!1), k = !0)
        }
        if (yt) {
            for (var C = null, S, v = 0; v < p; v++) {
                if (ae.nodeType === oa && ae.data === ds) {
                    u = ae, k = !0, Ln(!1);
                    break
                }
                var y = d[v],
                    M = i(y, v);
                S = Jn(ae, c, C, null, y, M, v, s, e, n), c.items.set(M, S), C = S
            }
            p > 0 && Ue(Ni())
        }
        if (yt) p === 0 && o && (l = Yn(() => o(u)));
        else if (ps()) {
            var I = new Set,
                R = gs;
            for (v = 0; v < p; v += 1) {
                y = d[v], M = i(y, v);
                var j = c.items.get(M) ? ? _.get(M);
                j ? (e & (an | sn)) !== 0 && xa(j, y, v, e) : (S = Jn(null, c, null, null, y, M, v, s, e, n, !0), _.set(M, S)), I.add(M)
            }
            for (const [P, A] of c.items) I.has(P) || R.skipped_effects.add(A.e);
            R.add_callback(T)
        } else T();
        k && Ln(!0), r(x)
    }), yt && (u = ae)
}

function ao(t, e, n, i, s, o, u, c, a) {
    var h = (u & ks) !== 0,
        l = (u & (an | sn)) !== 0,
        f = e.length,
        _ = n.items,
        x = n.first,
        d = x,
        w, T = null,
        p, k = [],
        N = [],
        C, S, v, y;
    if (h)
        for (y = 0; y < f; y += 1) C = e[y], S = c(C, y), v = _.get(S), v !== void 0 && (v.a ? .measure(), (p ? ? = new Set).add(v));
    for (y = 0; y < f; y += 1) {
        if (C = e[y], S = c(C, y), v = _.get(S), v === void 0) {
            var M = i.get(S);
            if (M !== void 0) {
                i.delete(S), _.set(S, M);
                var I = T ? T.next : d;
                Rt(n, T, M), Rt(n, M, I), Xn(M, I, s), T = M
            } else {
                var R = d ? d.e.nodes_start : s;
                T = Jn(R, n, T, T === null ? n.first : T.next, C, S, y, o, u, a)
            }
            _.set(S, T), k = [], N = [], d = T.next;
            continue
        }
        if (l && xa(v, C, y, u), (v.e.f & Pn) !== 0 && (ca(v.e), h && (v.a ? .unfix(), (p ? ? = new Set).delete(v))), v !== d) {
            if (w !== void 0 && w.has(v)) {
                if (k.length < N.length) {
                    var j = N[0],
                        P;
                    T = j.prev;
                    var A = k[0],
                        E = k[k.length - 1];
                    for (P = 0; P < k.length; P += 1) Xn(k[P], j, s);
                    for (P = 0; P < N.length; P += 1) w.delete(N[P]);
                    Rt(n, A.prev, E.next), Rt(n, T, A), Rt(n, E, j), d = j, T = E, y -= 1, k = [], N = []
                } else w.delete(v), Xn(v, d, s), Rt(n, v.prev, v.next), Rt(n, v, T === null ? n.first : T.next), Rt(n, T, v), T = v;
                continue
            }
            for (k = [], N = []; d !== null && d.k !== S;)(d.e.f & Pn) === 0 && (w ? ? = new Set).add(d), N.push(d), d = d.next;
            if (d === null) continue;
            v = d
        }
        k.push(v), T = v, d = v.next
    }
    if (d !== null || w !== void 0) {
        for (var D = w === void 0 ? [] : la(w); d !== null;)(d.e.f & Pn) === 0 && D.push(d), d = d.next;
        var B = D.length;
        if (B > 0) {
            var W = (u & ra) !== 0 && f === 0 ? s : null;
            if (h) {
                for (y = 0; y < B; y += 1) D[y].a ? .measure();
                for (y = 0; y < B; y += 1) D[y].a ? .fix()
            }
            io(n, D, W)
        }
    }
    h && Fn(() => {
        if (p !== void 0)
            for (v of p) v.a ? .apply()
    }), t.first = n.first && n.first.e, t.last = T && T.e;
    for (var G of i.values()) ua(G.e);
    i.clear()
}

function xa(t, e, n, i) {
    (i & an) !== 0 && Si(t.v, e), (i & sn) !== 0 ? Si(t.i, n) : t.i = n
}

function Jn(t, e, n, i, s, o, u, c, a, h, l) {
    var f = (a & an) !== 0,
        _ = (a & bs) === 0,
        x = f ? _ ? ms(s, !1, !1) : Ai(s) : s,
        d = (a & sn) === 0 ? u : Ai(u),
        w = {
            i: d,
            v: x,
            k: o,
            a: null,
            e: null,
            prev: n,
            next: i
        };
    try {
        if (t === null) {
            var T = document.createDocumentFragment();
            T.append(t = sa())
        }
        return w.e = Yn(() => c(t, x, d, h), yt), w.e.prev = n && n.e, w.e.next = i && i.e, n === null ? l || (e.first = w) : (n.next = w, n.e.next = w.e), i !== null && (i.prev = w, i.e.prev = w.e), w
    } finally {}
}

function Xn(t, e, n) {
    for (var i = t.next ? t.next.e.nodes_start : n, s = e ? e.e.nodes_start : n, o = t.e.nodes_start; o !== null && o !== i;) {
        var u = ha(o);
        s.before(o), o = u
    }
}

function Rt(t, e, n) {
    e === null ? t.first = n : (e.next = n, e.e.next = n && n.e), n !== null && (n.prev = e, n.e.prev = e && e.e)
}

function H(t, e, n = !1, i = !1, s = !1) {
    var o = t,
        u = "";
    ct(() => {
        var c = ti;
        if (u === (u = e() ? ? "")) {
            yt && Hn();
            return
        }
        if (c.nodes_start !== null && (Ss(c.nodes_start, c.nodes_end), c.nodes_start = c.nodes_end = null), u !== "") {
            if (yt) {
                ae.data;
                for (var a = Hn(), h = a; a !== null && (a.nodeType !== oa || a.data !== "");) h = a, a = ha(a);
                if (a === null) throw As(), Cs;
                Ci(ae, h), o = Ue(a);
                return
            }
            var l = u + "";
            n ? l = `<svg>${l}</svg>` : i && (l = `<math>${l}</math>`);
            var f = js(l);
            if ((n || i) && (f = Le(f)), Ci(Le(f), f.lastChild), n || i)
                for (; Le(f);) o.before(Le(f));
            else o.before(f)
        }
    })
}
const so = Symbol("is custom element"),
    ro = Symbol("is html");

function Hi(t) {
    if (yt) {
        var e = !1,
            n = () => {
                if (!e) {
                    if (e = !0, t.hasAttribute("value")) {
                        var i = t.value;
                        q(t, "value", null), t.value = i
                    }
                    if (t.hasAttribute("checked")) {
                        var s = t.checked;
                        q(t, "checked", null), t.checked = s
                    }
                }
            };
        t.__on_r = n, Is(n), ya()
    }
}

function q(t, e, n, i) {
    var s = oo(t);
    yt && (s[e] = t.getAttribute(e), e === "src" || e === "srcset" || e === "href" && t.nodeName === "LINK") || s[e] !== (s[e] = n) && (e === "loading" && (t[Ms] = n), n == null ? t.removeAttribute(e) : typeof n != "string" && lo(t).includes(e) ? t[e] = n : t.setAttribute(e, n))
}

function oo(t) {
    return t.__attributes ? ? = {
        [so]: t.nodeName.includes("-"),
        [ro]: t.namespaceURI === Es
    }
}
var Yi = new Map;

function lo(t) {
    var e = Yi.get(t.nodeName);
    if (e) return e;
    Yi.set(t.nodeName, e = []);
    for (var n, i = t, s = Element.prototype; s !== i;) {
        n = Rs(i);
        for (var o in n) n[o].set && e.push(o);
        i = qs(i)
    }
    return e
}
const zn = new Set;

function Fi(t, e, n, i, s = i) {
    var o = n.getAttribute("type") === "checkbox",
        u = t;
    let c = !1;
    if (e !== null)
        for (var a of e) u = u[a] ? ? = [];
    u.push(n), no(n, "change", () => {
        var h = n.__value;
        o && (h = Vi(u, h, n.checked)), s(h)
    }, () => s(o ? [] : null)), Ls(() => {
        var h = i();
        if (yt && n.defaultChecked !== n.checked) {
            c = !0;
            return
        }
        o ? (h = h || [], n.checked = h.includes(n.__value)) : n.checked = Ds(n.__value, h)
    }), Ps(() => {
        var h = u.indexOf(n);
        h !== -1 && u.splice(h, 1)
    }), zn.has(u) || (zn.add(u), Fn(() => {
        u.sort((h, l) => h.compareDocumentPosition(l) === 4 ? -1 : 1), zn.delete(u)
    })), Fn(() => {
        if (c) {
            var h;
            if (o) h = Vi(u, h, n.checked);
            else {
                var l = u.find(f => f.checked);
                h = l ? .__value
            }
            s(h)
        }
    })
}

function Vi(t, e, n) {
    for (var i = new Set, s = 0; s < t.length; s += 1) t[s].checked && i.add(t[s].__value);
    return n || i.delete(e), Array.from(i)
}

function ei(t, e) {
    let n = 0;
    for (let i of t) i != null && (i = +i) >= i && ++n;
    return n
}

function co(t) {
    return Math.max(1, Math.ceil(Math.log(ei(t)) / Math.LN2) + 1)
}

function uo(t, e, n) {
    const i = ei(t),
        s = Vn(t, .75) - Vn(t, .25);
    return i && s ? Math.ceil((n - e) / (2 * s * Math.pow(i, -1 / 3))) : 1
}

function ba(t, e, n) {
    const i = ei(t),
        s = Os(t);
    return i && s ? Math.ceil((n - e) * Math.cbrt(i) / (3.49 * s)) : 1
}

function ho(t) {
    return Bs(Gs(t).call(document.documentElement))
}

function F(t) {
    return function() {
        return t
    }
}

function ka(t) {
    let e = 3;
    return t.digits = function(n) {
        if (!arguments.length) return e;
        if (n == null) e = null;
        else {
            const i = Math.floor(n);
            if (!(i >= 0)) throw new RangeError(`invalid digits: ${n}`);
            e = i
        }
        return t
    }, () => new Xs(e)
}

function _o(t) {
    return t.innerRadius
}

function fo(t) {
    return t.outerRadius
}

function vo(t) {
    return t.startAngle
}

function po(t) {
    return t.endAngle
}

function go(t) {
    return t && t.padAngle
}

function mo(t, e, n, i, s, o, u, c) {
    var a = n - t,
        h = i - e,
        l = u - s,
        f = c - o,
        _ = f * a - l * h;
    if (!(_ * _ < et)) return _ = (l * (e - o) - f * (t - s)) / _, [t + _ * a, e + _ * h]
}

function Ve(t, e, n, i, s, o, u) {
    var c = t - n,
        a = e - i,
        h = (u ? o : -o) / ve(c * c + a * a),
        l = h * a,
        f = -h * c,
        _ = t + l,
        x = e + f,
        d = n + l,
        w = i + f,
        T = (_ + d) / 2,
        p = (x + w) / 2,
        k = d - _,
        N = w - x,
        C = k * k + N * N,
        S = s - o,
        v = _ * w - d * x,
        y = (N < 0 ? -1 : 1) * ve(Ws(0, S * S * C - v * v)),
        M = (v * N - k * y) / C,
        I = (-v * k - N * y) / C,
        R = (v * N + k * y) / C,
        j = (-v * k + N * y) / C,
        P = M - T,
        A = I - p,
        E = R - T,
        D = j - p;
    return P * P + A * A > E * E + D * D && (M = R, I = j), {
        cx: M,
        cy: I,
        x01: -l,
        y01: -f,
        x11: M * (s / S - 1),
        y11: I * (s / S - 1)
    }
}

function Ui() {
    var t = _o,
        e = fo,
        n = F(0),
        i = null,
        s = vo,
        o = po,
        u = go,
        c = null,
        a = ka(h);

    function h() {
        var l, f, _ = +t.apply(this, arguments),
            x = +e.apply(this, arguments),
            d = s.apply(this, arguments) - Mi,
            w = o.apply(this, arguments) - Mi,
            T = Ei(w - d),
            p = w > d;
        if (c || (c = l = a()), x < _ && (f = x, x = _, _ = f), !(x > et)) c.moveTo(0, 0);
        else if (T > Ke - et) c.moveTo(x * ne(d), x * Et(d)), c.arc(0, 0, x, d, w, !p), _ > et && (c.moveTo(_ * ne(w), _ * Et(w)), c.arc(0, 0, _, w, d, p));
        else {
            var k = d,
                N = w,
                C = d,
                S = w,
                v = T,
                y = T,
                M = u.apply(this, arguments) / 2,
                I = M > et && (i ? +i.apply(this, arguments) : ve(_ * _ + x * x)),
                R = On(Ei(x - _) / 2, +n.apply(this, arguments)),
                j = R,
                P = R,
                A, E;
            if (I > et) {
                var D = Ri(I / _ * Et(M)),
                    B = Ri(I / x * Et(M));
                (v -= D * 2) > et ? (D *= p ? 1 : -1, C += D, S -= D) : (v = 0, C = S = (d + w) / 2), (y -= B * 2) > et ? (B *= p ? 1 : -1, k += B, N -= B) : (y = 0, k = N = (d + w) / 2)
            }
            var W = x * ne(k),
                G = x * Et(k),
                rt = _ * ne(S),
                U = _ * Et(S);
            if (R > et) {
                var Q = x * ne(N),
                    Y = x * Et(N),
                    nt = _ * ne(C),
                    ot = _ * Et(C),
                    V;
                if (T < qi)
                    if (V = mo(W, G, nt, ot, Q, Y, rt, U)) {
                        var it = W - V[0],
                            at = G - V[1],
                            X = Q - V[0],
                            _t = Y - V[1],
                            xt = 1 / Et(zs((it * X + at * _t) / (ve(it * it + at * at) * ve(X * X + _t * _t))) / 2),
                            dt = ve(V[0] * V[0] + V[1] * V[1]);
                        j = On(R, (_ - dt) / (xt - 1)), P = On(R, (x - dt) / (xt + 1))
                    } else j = P = 0
            }
            y > et ? P > et ? (A = Ve(nt, ot, W, G, x, P, p), E = Ve(Q, Y, rt, U, x, P, p), c.moveTo(A.cx + A.x01, A.cy + A.y01), P < R ? c.arc(A.cx, A.cy, P, $(A.y01, A.x01), $(E.y01, E.x01), !p) : (c.arc(A.cx, A.cy, P, $(A.y01, A.x01), $(A.y11, A.x11), !p), c.arc(0, 0, x, $(A.cy + A.y11, A.cx + A.x11), $(E.cy + E.y11, E.cx + E.x11), !p), c.arc(E.cx, E.cy, P, $(E.y11, E.x11), $(E.y01, E.x01), !p))) : (c.moveTo(W, G), c.arc(0, 0, x, k, N, !p)) : c.moveTo(W, G), !(_ > et) || !(v > et) ? c.lineTo(rt, U) : j > et ? (A = Ve(rt, U, Q, Y, _, -j, p), E = Ve(W, G, nt, ot, _, -j, p), c.lineTo(A.cx + A.x01, A.cy + A.y01), j < R ? c.arc(A.cx, A.cy, j, $(A.y01, A.x01), $(E.y01, E.x01), !p) : (c.arc(A.cx, A.cy, j, $(A.y01, A.x01), $(A.y11, A.x11), !p), c.arc(0, 0, _, $(A.cy + A.y11, A.cx + A.x11), $(E.cy + E.y11, E.cx + E.x11), p), c.arc(E.cx, E.cy, j, $(E.y11, E.x11), $(E.y01, E.x01), !p))) : c.arc(0, 0, _, S, C, p)
        }
        if (c.closePath(), l) return c = null, l + "" || null
    }
    return h.centroid = function() {
        var l = (+t.apply(this, arguments) + +e.apply(this, arguments)) / 2,
            f = (+s.apply(this, arguments) + +o.apply(this, arguments)) / 2 - qi / 2;
        return [ne(f) * l, Et(f) * l]
    }, h.innerRadius = function(l) {
        return arguments.length ? (t = typeof l == "function" ? l : F(+l), h) : t
    }, h.outerRadius = function(l) {
        return arguments.length ? (e = typeof l == "function" ? l : F(+l), h) : e
    }, h.cornerRadius = function(l) {
        return arguments.length ? (n = typeof l == "function" ? l : F(+l), h) : n
    }, h.padRadius = function(l) {
        return arguments.length ? (i = l == null ? null : typeof l == "function" ? l : F(+l), h) : i
    }, h.startAngle = function(l) {
        return arguments.length ? (s = typeof l == "function" ? l : F(+l), h) : s
    }, h.endAngle = function(l) {
        return arguments.length ? (o = typeof l == "function" ? l : F(+l), h) : o
    }, h.padAngle = function(l) {
        return arguments.length ? (u = typeof l == "function" ? l : F(+l), h) : u
    }, h.context = function(l) {
        return arguments.length ? (c = l ? ? null, h) : c
    }, h
}

function Ta(t) {
    return typeof t == "object" && "length" in t ? t : Array.from(t)
}

function wa(t) {
    this._context = t
}
wa.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                break;
            case 1:
                this._point = 2;
            default:
                this._context.lineTo(t, e);
                break
        }
    }
};

function fn(t) {
    return new wa(t)
}

function yo(t) {
    return t[0]
}

function xo(t) {
    return t[1]
}

function bo(t, e) {
    var n = F(!0),
        i = null,
        s = fn,
        o = null,
        u = ka(c);
    t = typeof t == "function" ? t : t === void 0 ? yo : F(t), e = typeof e == "function" ? e : e === void 0 ? xo : F(e);

    function c(a) {
        var h, l = (a = Ta(a)).length,
            f, _ = !1,
            x;
        for (i == null && (o = s(x = u())), h = 0; h <= l; ++h) !(h < l && n(f = a[h], h, a)) === _ && ((_ = !_) ? o.lineStart() : o.lineEnd()), _ && o.point(+t(f, h, a), +e(f, h, a));
        if (x) return o = null, x + "" || null
    }
    return c.x = function(a) {
        return arguments.length ? (t = typeof a == "function" ? a : F(+a), c) : t
    }, c.y = function(a) {
        return arguments.length ? (e = typeof a == "function" ? a : F(+a), c) : e
    }, c.defined = function(a) {
        return arguments.length ? (n = typeof a == "function" ? a : F(!!a), c) : n
    }, c.curve = function(a) {
        return arguments.length ? (s = a, i != null && (o = s(i)), c) : s
    }, c.context = function(a) {
        return arguments.length ? (a == null ? i = o = null : o = s(i = a), c) : i
    }, c
}

function ko(t, e) {
    return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN
}

function To(t) {
    return t
}

function wo() {
    var t = To,
        e = ko,
        n = null,
        i = F(0),
        s = F(Ke),
        o = F(0);

    function u(c) {
        var a, h = (c = Ta(c)).length,
            l, f, _ = 0,
            x = new Array(h),
            d = new Array(h),
            w = +i.apply(this, arguments),
            T = Math.min(Ke, Math.max(-Ke, s.apply(this, arguments) - w)),
            p, k = Math.min(Math.abs(T) / h, o.apply(this, arguments)),
            N = k * (T < 0 ? -1 : 1),
            C;
        for (a = 0; a < h; ++a)(C = d[x[a] = a] = +t(c[a], a, c)) > 0 && (_ += C);
        for (e != null ? x.sort(function(S, v) {
                return e(d[S], d[v])
            }) : n != null && x.sort(function(S, v) {
                return n(c[S], c[v])
            }), a = 0, f = _ ? (T - h * N) / _ : 0; a < h; ++a, w = p) l = x[a], C = d[l], p = w + (C > 0 ? C * f : 0) + N, d[l] = {
            data: c[l],
            index: a,
            value: C,
            startAngle: w,
            endAngle: p,
            padAngle: k
        };
        return d
    }
    return u.value = function(c) {
        return arguments.length ? (t = typeof c == "function" ? c : F(+c), u) : t
    }, u.sortValues = function(c) {
        return arguments.length ? (e = c, n = null, u) : e
    }, u.sort = function(c) {
        return arguments.length ? (n = c, e = null, u) : n
    }, u.startAngle = function(c) {
        return arguments.length ? (i = typeof c == "function" ? c : F(+c), u) : i
    }, u.endAngle = function(c) {
        return arguments.length ? (s = typeof c == "function" ? c : F(+c), u) : s
    }, u.padAngle = function(c) {
        return arguments.length ? (o = typeof c == "function" ? c : F(+c), u) : o
    }, u
}
class Na {
    constructor(e, n) {
        this._context = e, this._x = n
    }
    areaStart() {
        this._line = 0
    }
    areaEnd() {
        this._line = NaN
    }
    lineStart() {
        this._point = 0
    }
    lineEnd() {
        (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    }
    point(e, n) {
        switch (e = +e, n = +n, this._point) {
            case 0:
                {
                    this._point = 1,
                    this._line ? this._context.lineTo(e, n) : this._context.moveTo(e, n);
                    break
                }
            case 1:
                this._point = 2;
            default:
                {
                    this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, n, e, n) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + n) / 2, e, this._y0, e, n);
                    break
                }
        }
        this._x0 = e, this._y0 = n
    }
}

function No(t) {
    return new Na(t, !0)
}

function So(t) {
    return new Na(t, !1)
}

function $t() {}

function $e(t, e, n) {
    t._context.bezierCurveTo((2 * t._x0 + t._x1) / 3, (2 * t._y0 + t._y1) / 3, (t._x0 + 2 * t._x1) / 3, (t._y0 + 2 * t._y1) / 3, (t._x0 + 4 * t._x1 + e) / 6, (t._y0 + 4 * t._y1 + n) / 6)
}

function vn(t) {
    this._context = t
}
vn.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 3:
                $e(this, this._x1, this._y1);
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
            default:
                $e(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e
    }
};

function Ao(t) {
    return new vn(t)
}

function Sa(t) {
    this._context = t
}
Sa.prototype = {
    areaStart: $t,
    areaEnd: $t,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 1:
                {
                    this._context.moveTo(this._x2, this._y2),
                    this._context.closePath();
                    break
                }
            case 2:
                {
                    this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
                    this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
                    this._context.closePath();
                    break
                }
            case 3:
                {
                    this.point(this._x2, this._y2),
                    this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4);
                    break
                }
        }
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._x2 = t, this._y2 = e;
                break;
            case 1:
                this._point = 2, this._x3 = t, this._y3 = e;
                break;
            case 2:
                this._point = 3, this._x4 = t, this._y4 = e, this._context.moveTo((this._x0 + 4 * this._x1 + t) / 6, (this._y0 + 4 * this._y1 + e) / 6);
                break;
            default:
                $e(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e
    }
};

function Co(t) {
    return new Sa(t)
}

function Aa(t) {
    this._context = t
}
Aa.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
                var n = (this._x0 + 4 * this._x1 + t) / 6,
                    i = (this._y0 + 4 * this._y1 + e) / 6;
                this._line ? this._context.lineTo(n, i) : this._context.moveTo(n, i);
                break;
            case 3:
                this._point = 4;
            default:
                $e(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e
    }
};

function jo(t) {
    return new Aa(t)
}

function Ca(t, e) {
    this._basis = new vn(t), this._beta = e
}
Ca.prototype = {
    lineStart: function() {
        this._x = [], this._y = [], this._basis.lineStart()
    },
    lineEnd: function() {
        var t = this._x,
            e = this._y,
            n = t.length - 1;
        if (n > 0)
            for (var i = t[0], s = e[0], o = t[n] - i, u = e[n] - s, c = -1, a; ++c <= n;) a = c / n, this._basis.point(this._beta * t[c] + (1 - this._beta) * (i + a * o), this._beta * e[c] + (1 - this._beta) * (s + a * u));
        this._x = this._y = null, this._basis.lineEnd()
    },
    point: function(t, e) {
        this._x.push(+t), this._y.push(+e)
    }
};
const Mo = function t(e) {
    function n(i) {
        return e === 1 ? new vn(i) : new Ca(i, e)
    }
    return n.beta = function(i) {
        return t(+i)
    }, n
}(.85);

function tn(t, e, n) {
    t._context.bezierCurveTo(t._x1 + t._k * (t._x2 - t._x0), t._y1 + t._k * (t._y2 - t._y0), t._x2 + t._k * (t._x1 - e), t._y2 + t._k * (t._y1 - n), t._x2, t._y2)
}

function ni(t, e) {
    this._context = t, this._k = (1 - e) / 6
}
ni.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                tn(this, this._x1, this._y1);
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                break;
            case 1:
                this._point = 2, this._x1 = t, this._y1 = e;
                break;
            case 2:
                this._point = 3;
            default:
                tn(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const Eo = function t(e) {
    function n(i) {
        return new ni(i, e)
    }
    return n.tension = function(i) {
        return t(+i)
    }, n
}(0);

function ii(t, e) {
    this._context = t, this._k = (1 - e) / 6
}
ii.prototype = {
    areaStart: $t,
    areaEnd: $t,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 1:
                {
                    this._context.moveTo(this._x3, this._y3),
                    this._context.closePath();
                    break
                }
            case 2:
                {
                    this._context.lineTo(this._x3, this._y3),
                    this._context.closePath();
                    break
                }
            case 3:
                {
                    this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4),
                    this.point(this._x5, this._y5);
                    break
                }
        }
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._x3 = t, this._y3 = e;
                break;
            case 1:
                this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = e);
                break;
            case 2:
                this._point = 3, this._x5 = t, this._y5 = e;
                break;
            default:
                tn(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const qo = function t(e) {
    function n(i) {
        return new ii(i, e)
    }
    return n.tension = function(i) {
        return t(+i)
    }, n
}(0);

function ai(t, e) {
    this._context = t, this._k = (1 - e) / 6
}
ai.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
                break;
            case 3:
                this._point = 4;
            default:
                tn(this, t, e);
                break
        }
        this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const Ro = function t(e) {
    function n(i) {
        return new ai(i, e)
    }
    return n.tension = function(i) {
        return t(+i)
    }, n
}(0);

function si(t, e, n) {
    var i = t._x1,
        s = t._y1,
        o = t._x2,
        u = t._y2;
    if (t._l01_a > et) {
        var c = 2 * t._l01_2a + 3 * t._l01_a * t._l12_a + t._l12_2a,
            a = 3 * t._l01_a * (t._l01_a + t._l12_a);
        i = (i * c - t._x0 * t._l12_2a + t._x2 * t._l01_2a) / a, s = (s * c - t._y0 * t._l12_2a + t._y2 * t._l01_2a) / a
    }
    if (t._l23_a > et) {
        var h = 2 * t._l23_2a + 3 * t._l23_a * t._l12_a + t._l12_2a,
            l = 3 * t._l23_a * (t._l23_a + t._l12_a);
        o = (o * h + t._x1 * t._l23_2a - e * t._l12_2a) / l, u = (u * h + t._y1 * t._l23_2a - n * t._l12_2a) / l
    }
    t._context.bezierCurveTo(i, s, o, u, t._x2, t._y2)
}

function ja(t, e) {
    this._context = t, this._alpha = e
}
ja.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x2, this._y2);
                break;
            case 3:
                this.point(this._x2, this._y2);
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        if (t = +t, e = +e, this._point) {
            var n = this._x2 - t,
                i = this._y2 - e;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(n * n + i * i, this._alpha))
        }
        switch (this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3;
            default:
                si(this, t, e);
                break
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const Io = function t(e) {
    function n(i) {
        return e ? new ja(i, e) : new ni(i, 0)
    }
    return n.alpha = function(i) {
        return t(+i)
    }, n
}(.5);

function Ma(t, e) {
    this._context = t, this._alpha = e
}
Ma.prototype = {
    areaStart: $t,
    areaEnd: $t,
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 1:
                {
                    this._context.moveTo(this._x3, this._y3),
                    this._context.closePath();
                    break
                }
            case 2:
                {
                    this._context.lineTo(this._x3, this._y3),
                    this._context.closePath();
                    break
                }
            case 3:
                {
                    this.point(this._x3, this._y3),
                    this.point(this._x4, this._y4),
                    this.point(this._x5, this._y5);
                    break
                }
        }
    },
    point: function(t, e) {
        if (t = +t, e = +e, this._point) {
            var n = this._x2 - t,
                i = this._y2 - e;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(n * n + i * i, this._alpha))
        }
        switch (this._point) {
            case 0:
                this._point = 1, this._x3 = t, this._y3 = e;
                break;
            case 1:
                this._point = 2, this._context.moveTo(this._x4 = t, this._y4 = e);
                break;
            case 2:
                this._point = 3, this._x5 = t, this._y5 = e;
                break;
            default:
                si(this, t, e);
                break
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const Lo = function t(e) {
    function n(i) {
        return e ? new Ma(i, e) : new ii(i, 0)
    }
    return n.alpha = function(i) {
        return t(+i)
    }, n
}(.5);

function Ea(t, e) {
    this._context = t, this._alpha = e
}
Ea.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0
    },
    lineEnd: function() {
        (this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        if (t = +t, e = +e, this._point) {
            var n = this._x2 - t,
                i = this._y2 - e;
            this._l23_a = Math.sqrt(this._l23_2a = Math.pow(n * n + i * i, this._alpha))
        }
        switch (this._point) {
            case 0:
                this._point = 1;
                break;
            case 1:
                this._point = 2;
                break;
            case 2:
                this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
                break;
            case 3:
                this._point = 4;
            default:
                si(this, t, e);
                break
        }
        this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = t, this._y0 = this._y1, this._y1 = this._y2, this._y2 = e
    }
};
const Po = function t(e) {
    function n(i) {
        return e ? new Ea(i, e) : new ai(i, 0)
    }
    return n.alpha = function(i) {
        return t(+i)
    }, n
}(.5);

function qa(t) {
    this._context = t
}
qa.prototype = {
    areaStart: $t,
    areaEnd: $t,
    lineStart: function() {
        this._point = 0
    },
    lineEnd: function() {
        this._point && this._context.closePath()
    },
    point: function(t, e) {
        t = +t, e = +e, this._point ? this._context.lineTo(t, e) : (this._point = 1, this._context.moveTo(t, e))
    }
};

function Do(t) {
    return new qa(t)
}

function Ki(t) {
    return t < 0 ? -1 : 1
}

function Zi(t, e, n) {
    var i = t._x1 - t._x0,
        s = e - t._x1,
        o = (t._y1 - t._y0) / (i || s < 0 && -0),
        u = (n - t._y1) / (s || i < 0 && -0),
        c = (o * s + u * i) / (i + s);
    return (Ki(o) + Ki(u)) * Math.min(Math.abs(o), Math.abs(u), .5 * Math.abs(c)) || 0
}

function Ji(t, e) {
    var n = t._x1 - t._x0;
    return n ? (3 * (t._y1 - t._y0) / n - e) / 2 : e
}

function Wn(t, e, n) {
    var i = t._x0,
        s = t._y0,
        o = t._x1,
        u = t._y1,
        c = (o - i) / 3;
    t._context.bezierCurveTo(i + c, s + c * e, o - c, u - c * n, o, u)
}

function en(t) {
    this._context = t
}
en.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0
    },
    lineEnd: function() {
        switch (this._point) {
            case 2:
                this._context.lineTo(this._x1, this._y1);
                break;
            case 3:
                Wn(this, this._t0, Ji(this, this._t0));
                break
        }(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line
    },
    point: function(t, e) {
        var n = NaN;
        if (t = +t, e = +e, !(t === this._x1 && e === this._y1)) {
            switch (this._point) {
                case 0:
                    this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                    break;
                case 1:
                    this._point = 2;
                    break;
                case 2:
                    this._point = 3, Wn(this, Ji(this, n = Zi(this, t, e)), n);
                    break;
                default:
                    Wn(this, this._t0, n = Zi(this, t, e));
                    break
            }
            this._x0 = this._x1, this._x1 = t, this._y0 = this._y1, this._y1 = e, this._t0 = n
        }
    }
};

function Ra(t) {
    this._context = new Ia(t)
}(Ra.prototype = Object.create(en.prototype)).point = function(t, e) {
    en.prototype.point.call(this, e, t)
};

function Ia(t) {
    this._context = t
}
Ia.prototype = {
    moveTo: function(t, e) {
        this._context.moveTo(e, t)
    },
    closePath: function() {
        this._context.closePath()
    },
    lineTo: function(t, e) {
        this._context.lineTo(e, t)
    },
    bezierCurveTo: function(t, e, n, i, s, o) {
        this._context.bezierCurveTo(e, t, i, n, o, s)
    }
};

function Oo(t) {
    return new en(t)
}

function Bo(t) {
    return new Ra(t)
}

function La(t) {
    this._context = t
}
La.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x = [], this._y = []
    },
    lineEnd: function() {
        var t = this._x,
            e = this._y,
            n = t.length;
        if (n)
            if (this._line ? this._context.lineTo(t[0], e[0]) : this._context.moveTo(t[0], e[0]), n === 2) this._context.lineTo(t[1], e[1]);
            else
                for (var i = Qi(t), s = Qi(e), o = 0, u = 1; u < n; ++o, ++u) this._context.bezierCurveTo(i[0][o], s[0][o], i[1][o], s[1][o], t[u], e[u]);
        (this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null
    },
    point: function(t, e) {
        this._x.push(+t), this._y.push(+e)
    }
};

function Qi(t) {
    var e, n = t.length - 1,
        i, s = new Array(n),
        o = new Array(n),
        u = new Array(n);
    for (s[0] = 0, o[0] = 2, u[0] = t[0] + 2 * t[1], e = 1; e < n - 1; ++e) s[e] = 1, o[e] = 4, u[e] = 4 * t[e] + 2 * t[e + 1];
    for (s[n - 1] = 2, o[n - 1] = 7, u[n - 1] = 8 * t[n - 1] + t[n], e = 1; e < n; ++e) i = s[e] / o[e - 1], o[e] -= i, u[e] -= i * u[e - 1];
    for (s[n - 1] = u[n - 1] / o[n - 1], e = n - 2; e >= 0; --e) s[e] = (u[e] - s[e + 1]) / o[e];
    for (o[n - 1] = (t[n] + s[n - 1]) / 2, e = 0; e < n - 1; ++e) o[e] = 2 * t[e + 1] - s[e + 1];
    return [s, o]
}

function Go(t) {
    return new La(t)
}

function dn(t, e) {
    this._context = t, this._t = e
}
dn.prototype = {
    areaStart: function() {
        this._line = 0
    },
    areaEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._x = this._y = NaN, this._point = 0
    },
    lineEnd: function() {
        0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line)
    },
    point: function(t, e) {
        switch (t = +t, e = +e, this._point) {
            case 0:
                this._point = 1, this._line ? this._context.lineTo(t, e) : this._context.moveTo(t, e);
                break;
            case 1:
                this._point = 2;
            default:
                {
                    if (this._t <= 0) this._context.lineTo(this._x, e),
                    this._context.lineTo(t, e);
                    else {
                        var n = this._x * (1 - this._t) + t * this._t;
                        this._context.lineTo(n, this._y), this._context.lineTo(n, e)
                    }
                    break
                }
        }
        this._x = t, this._y = e
    }
};

function Xo(t) {
    return new dn(t, .5)
}

function zo(t) {
    return new dn(t, 0)
}

function Wo(t) {
    return new dn(t, 1)
}
const Ho = new Map([
    ["basis", Ao],
    ["basis-closed", Co],
    ["basis-open", jo],
    ["bundle", Mo],
    ["bump-x", No],
    ["bump-y", So],
    ["cardinal", Eo],
    ["cardinal-closed", qo],
    ["cardinal-open", Ro],
    ["catmull-rom", Io],
    ["catmull-rom-closed", Lo],
    ["catmull-rom-open", Po],
    ["linear", fn],
    ["linear-closed", Do],
    ["monotone-x", Oo],
    ["monotone-y", Bo],
    ["natural", Go],
    ["step", Xo],
    ["step-after", Wo],
    ["step-before", zo]
]);

function Yo(t = fn, e) {
    if (typeof t == "function") return t;
    const n = Ho.get(`${t}`.toLowerCase());
    if (!n) throw new Error(`unknown curve: ${t}`);
    if (e !== void 0) {
        if ("beta" in n) return n.beta(e);
        if ("tension" in n) return n.tension(e);
        if ("alpha" in n) return n.alpha(e)
    }
    return n
}

function Fo(t = nn, e) {
    return typeof t != "function" && `${t}`.toLowerCase() === "auto" ? nn : Yo(t, e)
}

function nn(t) {
    return fn(t)
}

function Ze(t = {
    y: "count"
}, e = {}) {
    [t, e] = Zo(t, e);
    const {
        x: n,
        y: i
    } = e;
    return Ko(Jo(n, e, xe), null, null, i, t, Hs(e))
}

function Vo(t, e, n = {}) {
    if (n ? .interval == null) return n;
    const {
        reduce: i = Zs
    } = n, s = {
        filter: null
    };
    return n[e] != null && (s[e] = i), n[`${e}1`] != null && (s[`${e}1`] = i), n[`${e}2`] != null && (s[`${e}2`] = i), t(s, n)
}

function Uo(t = {}) {
    return Vo(Ze, "y", Ys(t, "x"))
}

function Ko(t, e, n, i, {
    data: s = Us,
    filter: o = Fs,
    sort: u,
    reverse: c,
    ...a
} = {}, h = {}) {
    t = $i(t), e = $i(e), a = $o(a, h), s = Oa(s, xe), u = u == null ? void 0 : Pa("sort", u, h), o = o == null ? void 0 : Da("filter", o, h), i != null && Bn(a, "y", "y1", "y2") && (i = null);
    const [l, f] = Qt(t), [_, x] = Qt(t), [d, w] = Qt(e), [T, p] = Qt(e), [k, N] = i != null ? [i, "y"] : [], [C, S] = Qt(k), {
        x: v,
        y,
        z: M,
        fill: I,
        stroke: R,
        x1: j,
        x2: P,
        y1: A,
        y2: E,
        domain: D,
        cumulative: B,
        thresholds: W,
        interval: G,
        ...rt
    } = h, [U, Q] = Qt(M), [Y] = Ii(I), [nt] = Ii(R), [ot, V] = Qt(Y), [it, at] = Qt(nt);
    return { ..."z" in h && {
            z: U || M
        },
        ..."fill" in h && {
            fill: ot || I
        },
        ..."stroke" in h && {
            stroke: it || R
        },
        ...Vs(rt, (X, _t, xt) => {
            const dt = _r(pe(X, k), xt ? .[N]),
                Pt = pe(X, M),
                wt = pe(X, Y),
                Dt = pe(X, nt),
                Nt = fr(a, {
                    z: Pt,
                    fill: wt,
                    stroke: Dt
                }),
                te = [],
                Ft = [],
                be = dt && S([]),
                pn = Pt && Q([]),
                ke = wt && V([]),
                gn = Dt && at([]),
                Te = t && f([]),
                we = t && x([]),
                ce = e && w([]),
                mn = e && p([]),
                yn = nl(t, e, X);
            let Ne = 0;
            for (const St of a) St.initialize(X);
            u && u.initialize(X), o && o.initialize(X);
            for (const St of _t) {
                const We = [];
                for (const Vt of a) Vt.scope("facet", St);
                u && u.scope("facet", St), o && o.scope("facet", St);
                for (const [Vt, He] of Pi(St, Nt))
                    for (const [Se, ue] of Pi(He, dt))
                        for (const [pt, ft] of yn(ue))
                            if (Nt && (ft.z = Vt), !(o && !o.reduce(pt, ft))) {
                                We.push(Ne++), Ft.push(s.reduceIndex(pt, X, ft)), dt && be.push(Se), Pt && pn.push(Nt === Pt ? Vt : Pt[(pt.length > 0 ? pt : ue)[0]]), wt && ke.push(Nt === wt ? Vt : wt[(pt.length > 0 ? pt : ue)[0]]), Dt && gn.push(Nt === Dt ? Vt : Dt[(pt.length > 0 ? pt : ue)[0]]), Te && (Te.push(ft.x1), we.push(ft.x2)), ce && (ce.push(ft.y1), mn.push(ft.y2));
                                for (const Ae of a) Ae.reduce(pt, ft);
                                u && u.reduce(pt, ft)
                            }
                te.push(We)
            }
            return vr(te, u, c), {
                data: Ft,
                facets: te
            }
        }),
        ...!Bn(a, "x") && (l ? {
            x1: l,
            x2: _,
            x: Li(l, _)
        } : {
            x: v,
            x1: j,
            x2: P
        }),
        ...!Bn(a, "y") && (d ? {
            y1: d,
            y2: T,
            y: Li(d, T)
        } : {
            y,
            y1: A,
            y2: E
        }),
        ...C && {
            [N]: C
        },
        ...Object.fromEntries(a.map(({
            name: X,
            output: _t
        }) => [X, _t]))
    }
}

function Zo({
    cumulative: t,
    domain: e,
    thresholds: n,
    interval: i,
    ...s
}, o) {
    return [s, {
        cumulative: t,
        domain: e,
        thresholds: n,
        interval: i,
        ...o
    }]
}

function Jo(t, {
    cumulative: e,
    domain: n,
    thresholds: i,
    interval: s
}, o) {
    return t = { ...Ks(t)
    }, t.domain === void 0 && (t.domain = n), t.cumulative === void 0 && (t.cumulative = e), t.thresholds === void 0 && (t.thresholds = i), t.interval === void 0 && (t.interval = s), t.value === void 0 && (t.value = o), t.thresholds = Qo(t.thresholds, t.interval), t
}

function $i(t) {
    if (t == null) return;
    const {
        value: e,
        cumulative: n,
        domain: i = de,
        thresholds: s
    } = t, o = u => {
        let c = pe(u, e),
            a;
        if (_a(c) || el(s)) {
            c = ar(c, sr, Float64Array);
            let [l, f] = typeof i == "function" ? i(c) : i, _ = typeof s == "function" && !Ye(s) ? s(c, l, f) : s;
            typeof _ == "number" && (_ = rr(l, f, _)), Ye(_) && (i === de && (l = _.floor(l), f = _.offset(_.floor(f))), _ = _.range(l, _.offset(f))), a = _
        } else {
            c = Je(c);
            let [l, f] = typeof i == "function" ? i(c) : i, _ = typeof s == "function" && !Ye(s) ? s(c, l, f) : s;
            if (typeof _ == "number")
                if (i === de) {
                    let x = or(l, f, _);
                    if (isFinite(x))
                        if (x > 0) {
                            let d = Math.round(l / x),
                                w = Math.round(f / x);
                            d * x <= l || --d, w * x > f || ++w;
                            let T = w - d + 1;
                            _ = new Float64Array(T);
                            for (let p = 0; p < T; ++p) _[p] = (d + p) * x
                        } else if (x < 0) {
                        x = -x;
                        let d = Math.round(l * x),
                            w = Math.round(f * x);
                        d / x <= l || --d, w / x > f || ++w;
                        let T = w - d + 1;
                        _ = new Float64Array(T);
                        for (let p = 0; p < T; ++p) _[p] = (d + p) / x
                    } else _ = [l];
                    else _ = [l]
                } else _ = lr(l, f, _);
            else Ye(_) && (i === de && (l = _.floor(l), f = _.offset(_.floor(f))), _ = _.range(l, _.offset(f)));
            a = _
        }
        const h = [];
        if (a.length === 1) h.push([a[0], a[0]]);
        else
            for (let l = 1; l < a.length; ++l) h.push([a[l - 1], a[l]]);
        return h.bin = (n < 0 ? al : n > 0 ? il : ri)(h, a, c), h
    };
    return o.label = Js(e), o
}

function Qo(t, e, n = ta) {
    if (t === void 0) return e === void 0 ? n : nr(e);
    if (typeof t == "string") {
        switch (t.toLowerCase()) {
            case "freedman-diaconis":
                return uo;
            case "scott":
                return ba;
            case "sturges":
                return co;
            case "auto":
                return ta
        }
        return ir(t)
    }
    return t
}

function $o(t, e) {
    return Qs(t, e, Pa)
}

function Pa(t, e, n) {
    return tr(t, e, n, Da)
}

function Da(t, e, n) {
    return er(t, e, n, Oa)
}

function Oa(t, e) {
    return $s(t, e, tl)
}

function tl(t) {
    switch (`${t}`.toLowerCase()) {
        case "x":
            return sl;
        case "x1":
            return ol;
        case "x2":
            return ll;
        case "y":
            return rl;
        case "y1":
            return cl;
        case "y2":
            return ul;
        case "z":
            return dr
    }
    throw new Error(`invalid bin reduce: ${t}`)
}

function ta(t, e, n) {
    return Math.min(200, ba(t, e, n))
}

function el(t) {
    return cr(t) || ur(t) && _a(t)
}

function nl(t, e, n) {
    const i = t ? .(n),
        s = e ? .(n);
    return i && s ? function*(o) {
        const u = i.bin(o);
        for (const [c, [a, h]] of i.entries()) {
            const l = s.bin(u[c]);
            for (const [f, [_, x]] of s.entries()) yield [l[f], {
                data: n,
                x1: a,
                y1: _,
                x2: h,
                y2: x
            }]
        }
    } : i ? function*(o) {
        const u = i.bin(o);
        for (const [c, [a, h]] of i.entries()) yield [u[c], {
            data: n,
            x1: a,
            x2: h
        }]
    } : function*(o) {
        const u = s.bin(o);
        for (const [c, [a, h]] of s.entries()) yield [u[c], {
            data: n,
            y1: a,
            y2: h
        }]
    }
}

function ri(t, e, n) {
    return e = Je(e), i => {
        const s = t.map(() => []);
        for (const o of i) s[hr(e, n[o]) - 1] ? .push(o);
        return s
    }
}

function il(t, e, n) {
    const i = ri(t, e, n);
    return s => {
        const o = i(s);
        for (let u = 1, c = o.length; u < c; ++u) {
            const a = o[u - 1],
                h = o[u];
            for (const l of a) h.push(l)
        }
        return o
    }
}

function al(t, e, n) {
    const i = ri(t, e, n);
    return s => {
        const o = i(s);
        for (let u = o.length - 2; u >= 0; --u) {
            const c = o[u + 1],
                a = o[u];
            for (const h of c) a.push(h)
        }
        return o
    }
}

function Ba(t, e) {
    const n = (+t + +e) / 2;
    return t instanceof Date ? new Date(n) : n
}
const sl = {
        reduceIndex(t, e, {
            x1: n,
            x2: i
        }) {
            return Ba(n, i)
        }
    },
    rl = {
        reduceIndex(t, e, {
            y1: n,
            y2: i
        }) {
            return Ba(n, i)
        }
    },
    ol = {
        reduceIndex(t, e, {
            x1: n
        }) {
            return n
        }
    },
    ll = {
        reduceIndex(t, e, {
            x2: n
        }) {
            return n
        }
    },
    cl = {
        reduceIndex(t, e, {
            y1: n
        }) {
            return n
        }
    },
    ul = {
        reduceIndex(t, e, {
            y2: n
        }) {
            return n
        }
    },
    hl = {
        ariaLabel: "bar"
    };
class _l extends cn {
    constructor(e, n, i = {}, s = hl) {
        super(e, n, i, s), xr(this, i), br(this, i)
    }
    render(e, n, i, s, o) {
        const {
            rx: u,
            ry: c,
            rx1y1: a,
            rx1y2: h,
            rx2y1: l,
            rx2y2: f
        } = this, _ = this._x(n, i, s), x = this._y(n, i, s), d = this._width(n, i, s), w = this._height(n, i, s);
        return un("svg:g", o).call(hn, this, s, o).call(this._transform, this, n).call(T => T.selectAll().data(e).enter().call(a || h || l || f ? p => p.append("path").call(Be, this).call(kr, _, x, ea(_, d), ea(x, w), this).call(Qe, this, i) : p => p.append("rect").call(Be, this).attr("x", _).attr("width", d).attr("y", x).attr("height", w).call(Oi, "rx", u).call(Oi, "ry", c).call(Qe, this, i))).node()
    }
    _x(e, {
        x: n
    }, {
        marginLeft: i
    }) {
        const {
            insetLeft: s
        } = this;
        return n ? o => n[o] + s : i + s
    }
    _y(e, {
        y: n
    }, {
        marginTop: i
    }) {
        const {
            insetTop: s
        } = this;
        return n ? o => n[o] + s : i + s
    }
    _width({
        x: e
    }, {
        x: n
    }, {
        marginRight: i,
        marginLeft: s,
        width: o
    }) {
        const {
            insetLeft: u,
            insetRight: c
        } = this, a = n && e ? e.bandwidth() : o - i - s;
        return Math.max(0, a - u - c)
    }
    _height({
        y: e
    }, {
        y: n
    }, {
        marginTop: i,
        marginBottom: s,
        height: o
    }) {
        const {
            insetTop: u,
            insetBottom: c
        } = this, a = n && e ? e.bandwidth() : o - i - s;
        return Math.max(0, a - u - c)
    }
}

function ea(t, e) {
    return typeof t == "function" && typeof e == "function" ? n => t(n) + e(n) : typeof t == "function" ? n => t(n) + e : typeof e == "function" ? n => t + e(n) : t + e
}
class fl extends _l {
    constructor(e, n = {}, i) {
        const {
            x: s,
            y1: o,
            y2: u
        } = n;
        super(e, {
            y1: {
                value: o,
                scale: "y"
            },
            y2: {
                value: u,
                scale: "y"
            },
            x: {
                value: s,
                scale: "x",
                type: "band",
                optional: !0
            }
        }, n, i)
    }
    _transform(e, n, {
        y: i
    }) {
        e.call(ln, n, {
            y: i
        }, 0, 0)
    }
    _y({
        y: e
    }, {
        y1: n,
        y2: i
    }, {
        marginTop: s
    }) {
        const {
            insetTop: o
        } = this;
        return Di(e) ? s + o : u => Math.min(n[u], i[u]) + o
    }
    _height({
        y: e
    }, {
        y1: n,
        y2: i
    }, {
        marginTop: s,
        marginBottom: o,
        height: u
    }) {
        const {
            insetTop: c,
            insetBottom: a
        } = this;
        return Di(e) ? u - s - o - c - a : h => Math.max(0, Math.abs(i[h] - n[h]) - c - a)
    }
}

function Ie(t, e = {}) {
    return pr(e) || (e = { ...e,
        x: fa,
        y2: xe
    }), new fl(t, gr(mr(yr(e))))
}
const vl = {
    ariaLabel: "dot",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5
};

function Ga(t) {
    return t.sort === void 0 && t.reverse === void 0 ? Ar({
        channel: "-r"
    }, t) : t
}
class dl extends cn {
    constructor(e, n = {}) {
        const {
            x: i,
            y: s,
            r: o,
            rotate: u,
            symbol: c = Bi,
            frameAnchor: a
        } = n, [h, l] = Un(u, 0), [f, _] = Tr(c), [x, d] = Un(o, f == null ? 3 : 4.5);
        super(e, {
            x: {
                value: i,
                scale: "x",
                optional: !0
            },
            y: {
                value: s,
                scale: "y",
                optional: !0
            },
            r: {
                value: x,
                scale: "r",
                filter: va,
                optional: !0
            },
            rotate: {
                value: h,
                optional: !0
            },
            symbol: {
                value: f,
                scale: "auto",
                optional: !0
            }
        }, Ga(n), vl), this.r = d, this.rotate = l, this.symbol = _, this.frameAnchor = wr(a);
        const {
            channels: w
        } = this, {
            symbol: T
        } = w;
        if (T) {
            const {
                fill: p,
                stroke: k
            } = w;
            T.hint = {
                fill: p ? p.value === T.value ? "color" : "currentColor" : this.fill ? ? "currentColor",
                stroke: k ? k.value === T.value ? "color" : "currentColor" : this.stroke ? ? "none"
            }
        }
    }
    render(e, n, i, s, o) {
        const {
            x: u,
            y: c
        } = n, {
            x: a,
            y: h,
            r: l,
            rotate: f,
            symbol: _
        } = i, {
            r: x,
            rotate: d,
            symbol: w
        } = this, [T, p] = Nr(this, s), k = w === Bi, N = l ? void 0 : x * x * Math.PI;
        return da(x) && (e = []), un("svg:g", o).call(hn, this, s, o).call(ln, this, {
            x: a && u,
            y: h && c
        }).call(C => C.selectAll().data(e).enter().append(k ? "circle" : "path").call(Be, this).call(k ? S => {
            S.attr("cx", a ? v => a[v] : T).attr("cy", h ? v => h[v] : p).attr("r", l ? v => l[v] : x)
        } : S => {
            S.attr("transform", Sr `translate(${a?v=>a[v]:T},${h?v=>h[v]:p})${f?v=>` rotate(${f[v]})`:d?` rotate(${d})`:""}`).attr("d", l && _ ? v => {
                const y = Fe();
                return _[v].draw(y, l[v] * l[v] * Math.PI), y
            } : l ? v => {
                const y = Fe();
                return w.draw(y, l[v] * l[v] * Math.PI), y
            } : _ ? v => {
                const y = Fe();
                return _[v].draw(y, N), y
            } : (() => {
                const v = Fe();
                return w.draw(v, N), v
            })())
        }).call(Qe, this, i)).node()
    }
}

function pl(t, {
    x: e,
    y: n,
    ...i
} = {}) {
    return i.frameAnchor === void 0 && ([e, n] = Cr(e, n)), new dl(t, { ...i,
        x: e,
        y: n
    })
}
const gl = {
    ariaLabel: "line",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class ml extends cn {
    constructor(e, n = {}) {
        const {
            x: i,
            y: s,
            z: o,
            curve: u,
            tension: c
        } = n;
        super(e, {
            x: {
                value: i,
                scale: "x"
            },
            y: {
                value: s,
                scale: "y"
            },
            z: {
                value: jr(n),
                optional: !0
            }
        }, n, gl), this.z = o, this.curve = Fo(u, c), Mr(this, n)
    }
    filter(e) {
        return e
    }
    project(e, n, i) {
        this.curve !== nn && super.project(e, n, i)
    }
    render(e, n, i, s, o) {
        const {
            x: u,
            y: c
        } = i, {
            curve: a
        } = this;
        return un("svg:g", o).call(hn, this, s, o).call(ln, this, n).call(h => h.selectAll().data(Er(e, [u, c], this, i)).enter().append("path").call(Be, this).call(qr, this, i).call(Rr, this, i, o).attr("d", a === nn && o.projection ? yl(o.path(), u, c) : bo().curve(a).defined(l => l >= 0).x(l => u[l]).y(l => c[l]))).node()
    }
}

function yl(t, e, n) {
    return e = Je(e), n = Je(n), i => {
        let s = [];
        const o = [s];
        for (const u of i) u === -1 ? (s = [], o.push(s)) : s.push([e[u], n[u]]);
        return t({
            type: "MultiLineString",
            coordinates: o
        })
    }
}

function na(t, {
    x: e = fa,
    y: n = xe,
    ...i
} = {}) {
    return new ml(t, Uo({ ...i,
        x: e,
        y: n
    }))
}

function xl({
    geometry: t = xe,
    ...e
} = {}) {
    const n = Lr(i => pe(i, t));
    return Ir({ ...e,
        x: null,
        y: null,
        geometry: {
            transform: n
        }
    }, (i, s, o, u, c, a) => {
        const h = n(i),
            l = h.length,
            f = new Float64Array(l),
            _ = new Float64Array(l),
            {
                centroid: x
            } = a.path();
        for (let d = 0; d < l; ++d)[f[d], _[d]] = x(h[d]);
        return {
            data: i,
            facets: s,
            channels: {
                x: {
                    value: f,
                    scale: null,
                    source: null
                },
                y: {
                    value: _,
                    scale: null,
                    source: null
                }
            }
        }
    })
}
const bl = {
    ariaLabel: "geo",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeMiterlimit: 1
};
class kl extends cn {
    constructor(e, n = {}) {
        const [i, s] = Un(n.r, 3);
        super(e, {
            x: {
                value: n.tip ? n.x : null,
                scale: "x",
                optional: !0
            },
            y: {
                value: n.tip ? n.y : null,
                scale: "y",
                optional: !0
            },
            r: {
                value: i,
                scale: "r",
                filter: va,
                optional: !0
            },
            geometry: {
                value: n.geometry,
                scale: "projection"
            }
        }, Ga(n), bl), this.r = s
    }
    render(e, n, i, s, o) {
        const {
            geometry: u,
            r: c
        } = i, a = o.path(), {
            r: h
        } = this;
        return da(h) ? e = [] : h !== void 0 && a.pointRadius(h), un("svg:g", o).call(hn, this, s, o).call(ln, this, n).call(l => {
            l.selectAll().data(e).enter().append("path").call(Be, this).attr("d", c ? f => a.pointRadius(c[f])(u[f]) : f => a(u[f])).call(Qe, this, i)
        }).node()
    }
}

function Qn(t, e = {}) {
    return e.tip && e.x === void 0 && e.y === void 0 ? e = xl(e) : e.geometry === void 0 && (e = { ...e,
        geometry: xe
    }), new kl(t, e)
}

function Tl(t) {
    return t
}

function wl(t) {
    if (t == null) return Tl;
    var e, n, i = t.scale[0],
        s = t.scale[1],
        o = t.translate[0],
        u = t.translate[1];
    return function(c, a) {
        a || (e = n = 0);
        var h = 2,
            l = c.length,
            f = new Array(l);
        for (f[0] = (e += c[0]) * i + o, f[1] = (n += c[1]) * s + u; h < l;) f[h] = c[h], ++h;
        return f
    }
}

function Nl(t, e) {
    for (var n, i = t.length, s = i - e; s < --i;) n = t[s], t[s++] = t[i], t[i] = n
}

function $n(t, e) {
    return typeof e == "string" && (e = t.objects[e]), e.type === "GeometryCollection" ? {
        type: "FeatureCollection",
        features: e.geometries.map(function(n) {
            return ia(t, n)
        })
    } : ia(t, e)
}

function ia(t, e) {
    var n = e.id,
        i = e.bbox,
        s = e.properties == null ? {} : e.properties,
        o = Sl(t, e);
    return n == null && i == null ? {
        type: "Feature",
        properties: s,
        geometry: o
    } : i == null ? {
        type: "Feature",
        id: n,
        properties: s,
        geometry: o
    } : {
        type: "Feature",
        id: n,
        bbox: i,
        properties: s,
        geometry: o
    }
}

function Sl(t, e) {
    var n = wl(t.transform),
        i = t.arcs;

    function s(l, f) {
        f.length && f.pop();
        for (var _ = i[l < 0 ? ~l : l], x = 0, d = _.length; x < d; ++x) f.push(n(_[x], x));
        l < 0 && Nl(f, d)
    }

    function o(l) {
        return n(l)
    }

    function u(l) {
        for (var f = [], _ = 0, x = l.length; _ < x; ++_) s(l[_], f);
        return f.length < 2 && f.push(f[0]), f
    }

    function c(l) {
        for (var f = u(l); f.length < 4;) f.push(f[0]);
        return f
    }

    function a(l) {
        return l.map(c)
    }

    function h(l) {
        var f = l.type,
            _;
        switch (f) {
            case "GeometryCollection":
                return {
                    type: f,
                    geometries: l.geometries.map(h)
                };
            case "Point":
                _ = o(l.coordinates);
                break;
            case "MultiPoint":
                _ = l.coordinates.map(o);
                break;
            case "LineString":
                _ = u(l.arcs);
                break;
            case "MultiLineString":
                _ = l.arcs.map(u);
                break;
            case "Polygon":
                _ = a(l.arcs);
                break;
            case "MultiPolygon":
                _ = l.arcs.map(a);
                break;
            default:
                return null
        }
        return {
            type: f,
            coordinates: _
        }
    }
    return h(e)
}
var Al = ht('<div><div id="map-plot"></div> <p class="plot-description"> </p></div>');

function Cl(t, e) {
    re(e, !0);
    const n = "tilageon.json";
    let i = lt(void 0),
        s = lt(void 0);
    Kn(n).then(h => {
        Z(i, $n(h, h.objects.BGDADM4gbOpen), !0)
    }), De(() => {
        if (!r(i)) return;
        const h = qt({
            width: pa,
            height: Dr,
            projection: Pr.scale(24e4),
            color: {
                type: "ordinal",
                scheme: "Observable10",
                domain: Ge(1, 10).map(l => `${l}`)
            },
            x: {
                axis: null
            },
            y: {
                axis: null
            },
            marks: [Qn(r(i), {
                stroke: "black",
                fill: "lightgray"
            }), pl(Or, {
                x: "Long",
                y: "Lat",
                r: 4,
                stroke: "gray",
                fill: "Ward",
                opacity: 1,
                channels: {
                    name: "Village"
                },
                tip: !0
            })]
        });
        r(s).innerHTML = "", r(s).appendChild(h)
    });
    var o = Al(),
        u = m(o);
    Oe(u, h => Z(s, h), () => r(s));
    var c = b(u, 2),
        a = m(c, !0);
    g(c), g(o), ct(() => L(a, e.TEXT.villageMapDescription)), O(t, o), oe()
}

function Xa(t, {
    title: e,
    tickSize: n = 6,
    width: i = 320,
    height: s = 44 + n,
    marginTop: o = 18,
    marginRight: u = 0,
    marginBottom: c = 16 + n,
    marginLeft: a = 0,
    ticks: h = i / 64,
    tickFormat: l,
    tickValues: f,
    gradientName: _ = "legend-gradient"
} = {}) {
    if (t.domain()[0] == null) return "";

    function x(p, k = 256) {
        const N = document.createElement("canvas");
        N.width = k, N.height = 1;
        const C = N.getContext("2d");
        for (let S = 0; S < k; ++S) C.fillStyle = p(S / (k - 1)), C.fillRect(S, 0, 1, 1);
        return N
    }
    const d = ho("svg").attr("width", i).attr("height", s).attr("viewBox", [0, 0, i, s]).style("overflow", "visible").style("display", "block");
    let w = p => p.selectAll(".tick line").attr("y1", o + c - s),
        T;
    if (t.interpolate) {
        const p = t.domain(),
            k = t.range();
        k.length;
        const N = [Math.min(...p), Math.max(...p)];
        T = ut().domain(N).range([a, i - u]);
        const S = d.append("defs").append("linearGradient").attr("id", `${_}`).attr("x1", "0%").attr("x2", "100%").attr("y1", "0%").attr("y2", "0%");
        for (let v = 0; v < p.length; v++) {
            const y = (p[v] - N[0]) / (N[1] - N[0]);
            S.append("stop").attr("offset", `${y*100}%`).attr("stop-color", k[v])
        }
        d.append("rect").attr("x", a).attr("y", o).attr("width", i - a - u).attr("height", s - o - c).style("fill", `url(#${_})`)
    } else if (t.interpolator) {
        if (T = Object.assign(t.copy().interpolator(Br(a, i - u)), {
                range() {
                    return [a, i - u]
                }
            }), d.append("image").attr("x", a).attr("y", o).attr("width", i - a - u).attr("height", s - o - c).attr("preserveAspectRatio", "none").attr("xlink:href", x(t.interpolator()).toDataURL()), !T.ticks) {
            if (f === void 0) {
                const p = Math.round(h + 1);
                f = Ge(p).map(k => Vn(t.domain(), k / (p - 1)))
            }
            typeof l != "function" && (l = Gi(l === void 0 ? ",f" : l))
        }
    } else if (t.invertExtent) {
        const p = t.thresholds ? t.thresholds() : t.quantiles ? t.quantiles() : t.domain(),
            k = l === void 0 ? N => N : typeof l == "string" ? Gi(l) : l;
        T = ut().domain([-1, t.range().length - 1]).rangeRound([a, i - u]), d.append("g").selectAll("rect").data(t.range()).join("rect").attr("x", (N, C) => T(C - 1)).attr("y", o).attr("width", (N, C) => T(C) - T(C - 1)).attr("height", s - o - c).attr("fill", N => N), f = Ge(p.length), l = N => k(p[N], N)
    } else T = Gr().domain(t.domain()).rangeRound([a, i - u]), d.append("g").selectAll("rect").data(t.domain()).join("rect").attr("x", T).attr("y", o).attr("width", Math.max(0, T.bandwidth() - 1)).attr("height", s - o - c).attr("fill", t), w = () => {};
    return d.append("g").attr("transform", `translate(0,${s-c})`).call(Xr(T).ticks(h, typeof l == "string" ? l : void 0).tickFormat(typeof l == "function" ? l : void 0).tickSize(n).tickValues(f)).call(w).call(p => p.select(".domain").remove()).call(p => p.append("text").attr("x", a).attr("y", o + c - s - 6).attr("fill", "currentColor").attr("text-anchor", "start").attr("font-weight", "bold").attr("font-size", "10pt").attr("class", "title").text(e)), d.node()
}
var jl = le('<rect stroke="black"></rect><text font-weight="bold" fill="black"> </text><text fill="black"> </text><text fill="black"> </text><text y="330" fill="black"><tspan x="260">Total:</tspan> <tspan x="260" dy="1.7rem"> </tspan> <tspan x="260" dy="1.7rem"> </tspan></text>', 1),
    Ml = le("<!><svg></svg>", 1),
    El = ht('<div class="plot" id="map-plot"><h2 class="svelte-8ak1t5"> </h2> <!></div>');

function tt(t, e) {
    re(e, !0);
    let n = lt(rn(new Map));
    on(() => {
        if (e.data) {
            let v = ge(e.data, y => Yt[y.village]);
            v = Array.from(v, ([y, M]) => ({
                ward: y,
                size: M.length
            })), Z(n, Xe(e.data, y => y.filter(M => M[e.varName] == e.valueName).length, y => Yt[y.village]), !0)
        } else {
            let v = ge(Lt, y => Yt[y["7. the village"]]);
            v = Array.from(v, ([y, M]) => ({
                ward: y,
                size: M.length
            })), Z(n, Xe(Lt, y => y.filter(M => M[e.varName] == e.valueName).length, y => Yt[y["7. the village"]]), !0)
        }
    });
    let i = 300 * 1.2,
        s = 400 * 1.2,
        o = 4,
        u = 3,
        c = 4;
    const a = i / u - u * o,
        h = s / c - c * o;
    var l = ut().domain([0, 3]).range([0, i]),
        f = ut().domain([0, 4]).range([0, s]);
    let _ = Ht(() => {
            let v = new Map;
            for (let y of r(n).keys()) v.set(y, r(n).get(y) / Zn[y]);
            return v
        }),
        x = Ht(() => de(Array.from(r(_).values()))),
        d = Ht(() => e.colorScale == "good" ? ["white", ga] : ["white", ma]),
        w = Ht(() => ut().domain(r(x)).range(r(d))),
        T = Ht(() => ut().domain(r(x)).range(r(d)));
    var p = El(),
        k = m(p),
        N = m(k, !0);
    g(k);
    var C = b(k, 2); {
        var S = v => {
            var y = Ml(),
                M = K(y);
            H(M, () => Xa(r(T), {
                title: e.legendTitle,
                gradientName: e.colorScale,
                tickFormat: "%"
            }).outerHTML, !0);
            var I = b(M);
            q(I, "width", i), q(I, "height", s), ye(I, 21, () => Object.keys(_n), me, (R, j) => {
                var P = jl(),
                    A = K(P);
                q(A, "width", a), q(A, "height", h);
                var E = b(A),
                    D = m(E);
                g(E);
                var B = b(E),
                    W = m(B, !0);
                g(B);
                var G = b(B),
                    rt = m(G, !0);
                g(G);
                var U = b(G),
                    Q = b(m(U), 2),
                    Y = m(Q, !0);
                g(Q);
                var nt = b(Q, 2),
                    ot = m(nt, !0);
                g(nt), g(U), ct((V, it, at, X, _t, xt, dt, Pt, wt, Dt, Nt, te, Ft) => {
                    q(A, "x", V), q(A, "y", it), q(A, "fill", at), q(E, "x", X), q(E, "y", _t), L(D, `W${r(j)??""}`), q(B, "x", xt), q(B, "y", dt), L(W, Pt), q(G, "x", wt), q(G, "y", Dt), L(rt, Nt), L(Y, te), L(ot, Ft)
                }, [() => l(z[r(j)][0]), () => f(z[r(j)][1]), () => r(w)(+r(_).get(r(j))), () => l(z[r(j)][0]) + a / 2 - se(`W${r(j)}`) / 2, () => f(z[r(j)][1]) + h / 3.5, () => l(z[r(j)][0]) + a / 2 - se(r(n).get(r(j))) / 2, () => f(z[r(j)][1]) + h / 1.7, () => r(n).get(r(j)), () => l(z[r(j)][0]) + a / 2 - se(Gn(r(_).get(r(j)))) / 2, () => f(z[r(j)][1]) + h / 1.1, () => Gn(r(_).get(r(j))), () => ze(r(n).values()), () => Gn(ze(r(_).values()))]), O(R, P)
            }), g(I), O(v, y)
        };
        It(C, v => {
            r(n) && r(w) && r(T) && v(S)
        })
    }
    g(p), ct(() => L(N, e.title)), O(t, p), oe()
}
var ql = ht('<div id="map-plot"></div>');

function Rl(t, e) {
    re(e, !0);
    const n = "bangladeshOuterDelimitation.json",
        i = "tilageon.json";
    let s = lt(void 0),
        o = lt(void 0),
        u = lt(void 0);
    Kn(n).then(a => {
        Z(s, $n(a, a.objects.BGDADM4gbOpen), !0)
    }), Kn(i).then(a => {
        Z(o, $n(a, a.objects.BGDADM4gbOpen), !0)
    }), De(() => {
        if (!r(s) || !r(o)) return;
        const a = qt({
            width: pa,
            x: {
                axis: null
            },
            y: {
                axis: null
            },
            marks: [Qn(r(s), {
                stroke: "black",
                fill: "lightgray"
            }), Qn(r(o), {
                stroke: "red",
                fill: "red"
            }), zr(["Tilagaon"], {
                x: h => 91.9,
                y: 24.7,
                fontSize: 16,
                fill: "red"
            })]
        });
        r(u).innerHTML = "", r(u).appendChild(a)
    });
    var c = ql();
    Oe(c, a => Z(u, a), () => r(u)), O(t, c), oe()
}
var Il = le('<path stroke="black" opacity="0.4"></path><text font-size="14px" font-weight="bold" fill="black"><tspan> </tspan> <tspan x="0" y="1rem"> </tspan></text><text font-weight="bold" fill="black"> </text>', 1),
    Ll = le("<svg></svg>"),
    Pl = ht('<div id="plot" class="plot svelte-1p6wbte"><h2 class="svelte-1p6wbte"> </h2> <!></div>');

function Dl(t, e) {
    re(e, !0);
    let n = lt(void 0);
    on(() => {
        let v = ge(Lt, y => Yt[y["7. the village"]]);
        Z(n, {}, !0);
        for (const [y, M] of v) {
            r(n)[y] = {};
            for (let R of M) {
                let j = R[e.varName];
                j && (r(n)[y][j] ? r(n)[y][j] += 1 : r(n)[y][j] = 1)
            }
            const I = Object.entries(r(n)[y]).sort((R, j) => j[1] - R[1]).slice(0, 3);
            r(n)[y] = Object.fromEntries(I)
        }
    });
    let i = 300 * 1.4,
        s = 400 * 1.4,
        o = 3,
        u = 3,
        c = 4;
    const a = i / u - u * o,
        h = s / c - c * o;
    var l = ut().domain([0, 3]).range([a / 2, i + a / 2]);
    ut().domain([0, 4]).range([0, s]);
    const f = Math.min(a, h) / 2,
        _ = Ui().innerRadius(f * .2).outerRadius(f - 10),
        x = wo().padAngle(3 / f).value(v => v),
        d = _.outerRadius()() * .6,
        w = Ui().innerRadius(d).outerRadius(d);

    function T(v) {
        return Xi[v] ? Xi[v] : v
    }
    var p = Pl(),
        k = m(p),
        N = m(k, !0);
    g(k);
    var C = b(k, 2); {
        var S = v => {
            var y = Ll();
            q(y, "width", i), q(y, "height", s), ye(y, 21, () => Object.keys(_n), me, (M, I) => {
                var R = Pe(),
                    j = K(R);
                ye(j, 17, () => x(Object.values(r(n)[r(I)])), me, (P, A, E) => {
                    var D = Il(),
                        B = K(D),
                        W = b(B),
                        G = m(W),
                        rt = m(G, !0);
                    g(G);
                    var U = b(G, 2),
                        Q = m(U, !0);
                    g(U), g(W);
                    var Y = b(W);
                    q(Y, "y", h / 1.7);
                    var nt = m(Y);
                    g(Y), ct((ot, V, it, at, X, _t, xt) => {
                        q(B, "d", ot), q(B, "transform", V), q(B, "fill", Wt), q(W, "transform", it), L(rt, at), L(Q, X), q(Y, "x", _t), q(Y, "transform", xt), L(nt, `W${r(I)??""}`)
                    }, [() => _(r(A)), () => `translate(${l(z[r(I)][0])}, ${l(z[r(I)][1])})`, () => `translate(${l(z[r(I)][0])}, ${l(z[r(I)][1])})
                    translate(${w.centroid(r(A))})
                    `, () => T(Object.keys(r(n)[r(I)])[E]), () => Object.values(r(n)[r(I)])[E], () => -se("W5 ") / 2, () => `translate(${l(z[r(I)][0])}, ${l(z[r(I)][1])})`]), O(P, D)
                }), O(M, R)
            }), g(y), O(v, y)
        };
        It(C, v => {
            r(n) && w && v(S)
        })
    }
    g(p), ct(() => L(N, e.title)), O(t, p), oe()
}
var Ol = le('<rect stroke="black"></rect><text font-weight="bold"> </text>', 1),
    Bl = ht('<div><svg></svg> <p class="plot-description"> </p></div>');

function Gl(t, e) {
    re(e, !0);
    let n = lt(rn(new Map));
    const i = Wr().domain(Ge(1, 10).map(p => `${p}`)).range(Hr);
    on(() => {
        if (e.data) {
            let p = ge(e.data, k => Yt[k.village]);
            p = Array.from(p, ([k, N]) => ({
                ward: k,
                size: N.length
            })), Z(n, Xe(e.data, k => k.filter(N => N[e.varName] == e.valueName).length, k => Yt[k.village]), !0);
            for (let k of r(n).keys()) r(n).set(k, r(n).get(k) / Zn[k]);
            console.log("OK", e.data, r(n))
        } else {
            let p = ge(Lt, k => Yt[k["7. the village"]]);
            p = Array.from(p, ([k, N]) => ({
                ward: k,
                size: N.length
            })), Z(n, Xe(Lt, k => k.filter(N => N[e.varName] == e.valueName).length, k => Yt[k["7. the village"]]), !0);
            for (let k of r(n).keys()) r(n).set(k, r(n).get(k) / Zn[k])
        }
    });
    let s = 300 * 1.1,
        o = 400 * 1.1,
        u = 4,
        c = 3,
        a = 4;
    const h = s / c - c * u,
        l = o / a - a * u;
    var f = ut().domain([0, 3]).range([0, s]),
        _ = ut().domain([0, 4]).range([0, o]),
        x = Bl(),
        d = m(x);
    q(d, "width", s), q(d, "height", o), ye(d, 21, () => Object.keys(_n), me, (p, k) => {
        var N = Ol(),
            C = K(N);
        q(C, "width", h), q(C, "height", l);
        var S = b(C),
            v = m(S);
        g(S), ct((y, M, I, R, j) => {
            q(C, "x", y), q(C, "y", M), q(C, "fill", I), q(S, "x", R), q(S, "y", j), L(v, `W${r(k)??""}`)
        }, [() => f(z[r(k)][0]), () => _(z[r(k)][1]), () => i(r(k)), () => f(z[r(k)][0]) + h / 2 - se(`W${r(k)}`) / 2, () => _(z[r(k)][1]) + l / 2]), O(p, N)
    }), g(d);
    var w = b(d, 2),
        T = m(w, !0);
    g(w), g(x), ct(() => L(T, e.TEXT.wardMapDescription)), O(t, x), oe()
}
var Xl = le('<rect stroke="black"></rect><text font-weight="bold" fill="black"> </text><text fill="black"> </text><text y="330" fill="black"><tspan x="260">Total:</tspan> <tspan x="260" dy="1.7rem"> </tspan></text>', 1),
    zl = le("<!><svg></svg>", 1),
    Wl = ht('<div class="plot" id="map-plot"><h2 class="svelte-8ak1t5"> </h2> <!></div>');

function aa(t, e) {
    re(e, !0);
    let n = lt(rn(new Map));
    on(() => {
        if (e.data) {
            ge(e.data, S => S.Ward), Z(n, Xe(e.data, S => S.filter(v => typeof + v == "number").reduce((v, y) => v + +y[e.varName], 0), S => S.Ward), !0);
            for (let S of Ge(1, 10).map(v => `${v}`)) r(n).get(S) || r(n).set(S, 0)
        }
    });
    let i = 300 * 1.2,
        s = 400 * 1.2,
        o = 4,
        u = 3,
        c = 4;
    const a = i / u - u * o,
        h = s / c - c * o;
    var l = ut().domain([0, 3]).range([0, i]),
        f = ut().domain([0, 4]).range([0, s]);
    let _ = Ht(() => de(Array.from(r(n).values()))),
        x = Ht(() => e.colorScale == "good" ? ["white", ga] : ["white", ma]),
        d = Ht(() => ut().domain(r(_)).range(r(x))),
        w = Ht(() => ut().domain(r(_)).range(r(x)));
    var T = Wl(),
        p = m(T),
        k = m(p, !0);
    g(p);
    var N = b(p, 2); {
        var C = S => {
            var v = zl(),
                y = K(v);
            H(y, () => Xa(r(w), {
                title: e.legendTitle,
                gradientName: e.colorScale
            }).outerHTML, !0);
            var M = b(y);
            q(M, "width", i), q(M, "height", s), ye(M, 21, () => Object.keys(_n), me, (I, R) => {
                var j = Xl(),
                    P = K(j);
                q(P, "width", a), q(P, "height", h);
                var A = b(P),
                    E = m(A);
                g(A);
                var D = b(A),
                    B = m(D);
                g(D);
                var W = b(D),
                    G = b(m(W), 2),
                    rt = m(G, !0);
                g(G), g(W), ct((U, Q, Y, nt, ot, V, it, at, X) => {
                    q(P, "x", U), q(P, "y", Q), q(P, "fill", Y), q(A, "x", nt), q(A, "y", ot), L(E, `W${r(R)??""}`), q(D, "x", V), q(D, "y", it), L(B, `৳${at??""}`), L(rt, X)
                }, [() => l(z[r(R)][0]), () => f(z[r(R)][1]), () => r(d)(+r(n).get(r(R))), () => l(z[r(R)][0]) + a / 2 - se(`W${r(R)}`) / 2, () => f(z[r(R)][1]) + h / 3.5, () => l(z[r(R)][0]) + a / 2 - se("৳" + r(n).get(r(R))) / 2, () => f(z[r(R)][1]) + h / 1.7, () => r(n).get(r(R)), () => "৳" + ze(r(n).values())]), O(I, j)
            }), g(M), O(S, v)
        };
        It(N, S => {
            r(n) && r(d) && r(w) && S(C)
        })
    }
    g(T), ct(() => L(k, e.title)), O(t, T), oe()
}
var Hl = ht("<!> <!> <!> <!>", 1),
    Yl = ht('<p class="domain-description svelte-gptq6j"><!></p> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!></div> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!></div>', 1),
    Fl = ht('<p class="domain-description svelte-gptq6j"><!></p> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!> <!></div>', 1),
    Vl = ht('<p class="domain-description svelte-gptq6j"><!></p> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!> <!> <!></div> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!> <!></div>', 1),
    Ul = ht('<p class="domain-description svelte-gptq6j"><!></p> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!></div> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!></div>', 1),
    Kl = ht('<p class="domain-description svelte-gptq6j"><!></p> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!></div> <h3 class="svelte-gptq6j"> </h3> <div class="maps-block svelte-gptq6j"><!> <!></div>', 1),
    Zl = ht('<section class="svelte-gptq6j"><h2 class="svelte-gptq6j"><img class="header-icon svelte-gptq6j"/> <!></h2> <!></section>'),
    Jl = ht(`<section id="section-intro" class="svelte-gptq6j"><div id="title-div" style="align-self: baseline" class="svelte-gptq6j"><h1 style="margin-bottom: 0" class="svelte-gptq6j"> </h1> <h2 style="margin-top: 0.4rem; color: #7f7d7d"> </h2> <h3 class="svelte-gptq6j"> </h3> <p> </p></div> <!> <div id="menu" style="align-self: baseline" class="svelte-gptq6j"><a class="svelte-gptq6j"> </a> <h4>Language</h4> <label class="container"><input type="radio" checked="checked" name="radio"/> <span class="checkmark"></span>English</label><br/> <label class="container"><input type="radio" name="radio"/> <span class="checkmark"></span>Bengali</label></div></section> <section id="numbers-section" class="svelte-gptq6j"><div class="overview-numbers svelte-gptq6j"> </div> <div class="overview-numbers svelte-gptq6j"> </div> <div class="overview-numbers svelte-gptq6j"> </div> <div id="timelineGlyph"><!></div></section> <section id="map-section" class="svelte-gptq6j"><div id="map-description" class="svelte-gptq6j"><p><!></p> <ul><li><!></li> <li><!></li></ul></div> <!> <!></section> <section class="svelte-gptq6j"><h2> </h2> <p class="domain-description svelte-gptq6j"> </p> <div id="eco-charts-section" class="svelte-gptq6j"><div class="eco-cell svelte-gptq6j"><h2> </h2> <div style="margin-top: auto;"></div></div> <div class="eco-cell svelte-gptq6j"><h2> </h2> <div style="margin-top: auto;"></div></div> <div class="eco-cell svelte-gptq6j"><h2> </h2> <div style="margin-top: auto;"></div></div></div></section> <section class="svelte-gptq6j"><h2>Tax Money</h2> <div class="row-group svelte-gptq6j"><p style="width: 40%">Habitants of Tilagaon paid in total <strong> </strong> <strong> </strong> by going
            through the families.</p> <div><!></div></div> <h3 class="svelte-gptq6j"><!></h3> <div class="maps-block svelte-gptq6j"><!> <!></div></section> <section class="svelte-gptq6j"><h2>What are the people expectations from the Union Parishad?</h2> <div class="row-group svelte-gptq6j"><div><!></div> <p style="width: 30%;"><!></p></div></section> <section class="svelte-gptq6j"><h3 class="svelte-gptq6j"> </h3> <div id="domains-grid" class="svelte-gptq6j"><div class="svelte-gptq6j"><img src="./Icons/Health.svg" class="svelte-gptq6j"/><a href="#Health" class="svelte-gptq6j"> </a></div> <div class="svelte-gptq6j"><img src="./Icons/Sanitation.svg" class="svelte-gptq6j"/> <a href="#Sanitation" class="svelte-gptq6j"> </a></div> <div class="svelte-gptq6j"><img src="./Icons/Skills Training.svg" class="svelte-gptq6j"/><a href="#Skills Training" class="svelte-gptq6j"> </a></div> <div class="svelte-gptq6j"><img src="./Icons/Infrastructure.svg" class="svelte-gptq6j"/><a href="#Infrastructure" class="svelte-gptq6j"> </a></div> <div class="svelte-gptq6j"><img src="./Icons/Social Services.svg" class="svelte-gptq6j"/><a href="#Social Services" class="svelte-gptq6j"> </a></div></div></section> <!>`, 1);

function ac(t, e) {
    re(e, !0);
    const n = [],
        i = {
            marginLeft: 60,
            marginRight: 60,
            marginBottom: 60,
            marginTop: 60
        };
    let s = lt("english"),
        o = lt(void 0),
        u = lt(void 0),
        c = lt(void 0),
        a = lt(rn(zi));
    De(() => {
        r(s) == "english" ? Z(a, zi, !0) : Z(a, Vr, !0)
    });
    let h = ze(fe.map(J => J["Total Due"])),
        l = ze(fe.map(J => J["Collected by Volunteers"]));

    function f() {
        return qt({
            width: 450,
            height: 150,
            marginLeft: 60,
            marginTop: 30,
            marginBottom: 40,
            style: {
                fontSize: "12pt"
            },
            y: {
                label: "Number of families respondents"
            },
            marks: [na(Lt, Ze({
                y: "count"
            }, {
                x: "Date",
                stroke: Wt,
                strokeWidth: 3
            }))]
        })
    }

    function _() {
        return qt({
            width: 1200,
            ...i,
            marginBottom: 250,
            marginLeft: 120,
            y: {
                label: "Number of households"
            },
            x: {
                tickRotate: -40,
                label: "Expectations"
            },
            style: {
                fontSize: "18px"
            },
            marks: [Ie(ie, Re({
                y: "count"
            }, {
                x: "expectation",
                fill: Wt,
                opacity: .7,
                sort: {
                    x: "-y"
                }
            }))]
        })
    }

    function x() {
        return qt({
            width: 800,
            ...i,
            x: {
                tickRotate: -40,
                label: "Total Due",
                domain: [0, 2e3]
            },
            style: {
                fontSize: "18px"
            },
            marks: [$r(fe, Ze({
                y: "count"
            }, {
                x: "Total Due",
                fill: Wt,
                opacity: .7,
                sort: {
                    x: "-y"
                }
            }))]
        })
    }
    De(() => qt({
        width: 300,
        height: 100,
        y: {
            label: "Number of Respondents"
        },
        marks: [na(Lt, Ze({
            y: "count"
        }, {
            x: "",
            stroke: Wt,
            strokeWidth: 3
        }))]
    })), De(() => {
        let J = qt({ ...i,
            marginBottom: 200,
            x: {
                label: r(a).nbFamilyPlotX
            },
            y: {
                label: r(a).nbofFamilies
            },
            style: {
                fontSize: "18px"
            },
            marks: [Ie(Lt.filter(st => st["8.1 What is the number of family members?"] < 20), Re({
                y: "count"
            }, {
                x: st => +st["8.1 What is the number of family members?"],
                fill: Wt,
                opacity: .7
            }))]
        });
        r(o) ? .firstChild ? .remove(), r(o) ? .append(J);
        let gt = qt({ ...i,
            marginBottom: 200,
            y: {
                label: r(a).nbofFamilies
            },
            x: {
                tickRotate: -40,
                label: r(a).incomePlotX
            },
            style: {
                fontSize: "18px"
            },
            marks: [Ie(Yr.filter(st => Fr[st.incomeSource] > 10), Re({
                y: "count"
            }, {
                x: "incomeSource",
                fill: Wt,
                sort: {
                    x: "-y"
                },
                opacity: .7
            }))]
        });
        r(u) ? .firstChild ? .remove(), r(u) ? .append(gt);
        let Ce = qt({ ...i,
            marginBottom: 200,
            y: {
                label: r(a).nbofFamilies
            },
            x: {
                tickRotate: -40,
                label: r(a).ecoStatusX
            },
            style: {
                fontSize: "18px"
            },
            marks: [Ie(Lt.filter(st => st["12. What is the economic status of the family? "]), Re({
                y: "count"
            }, {
                x: "12. What is the economic status of the family? ",
                fill: Wt,
                sort: {
                    x: "-y"
                },
                opacity: .7
            }))]
        });
        r(c) ? .firstChild ? .remove(), r(c) ? .append(Ce), qt({ ...i,
            marginBottom: 200,
            width: 1200,
            y: {
                label: "Number of Families"
            },
            x: {
                tickRotate: -40
            },
            style: {
                fontSize: "18px"
            },
            marks: [Ie(Lt.filter(st => st && !["#VALUE!", "", " "].includes(st)), Re({
                y: "count"
            }, {
                x: "43. What are the expectations/claims of this family to the Union Parishad?",
                fill: Wt,
                sort: {
                    x: "-y"
                },
                opacity: .7
            }))]
        })
    });
    var d = Jl(),
        w = K(d),
        T = m(w),
        p = m(T),
        k = m(p, !0);
    g(p);
    var N = b(p, 2),
        C = m(N, !0);
    g(N);
    var S = b(N, 2),
        v = m(S, !0);
    g(S);
    var y = b(S, 2),
        M = m(y, !0);
    g(y), g(T);
    var I = b(T, 2);
    Rl(I, {});
    var R = b(I, 2),
        j = m(R),
        P = m(j, !0);
    g(j);
    var A = b(j, 4),
        E = m(A);
    Hi(E), E.value = E.__value = "english", Dn(3), g(A);
    var D = b(A, 3),
        B = m(D);
    Hi(B), B.value = B.__value = "bengali", Dn(3), g(D), g(R), g(w);
    var W = b(w, 2),
        G = m(W),
        rt = m(G);
    g(G);
    var U = b(G, 2),
        Q = m(U);
    g(U);
    var Y = b(U, 2),
        nt = m(Y);
    g(Y);
    var ot = b(Y, 2),
        V = m(ot);
    H(V, () => f().outerHTML), g(ot), g(W);
    var it = b(W, 2),
        at = m(it),
        X = m(at),
        _t = m(X);
    H(_t, () => r(a).mapDescription), g(X);
    var xt = b(X, 2),
        dt = m(xt),
        Pt = m(dt);
    H(Pt, () => r(a).mapNumber01), g(dt);
    var wt = b(dt, 2),
        Dt = m(wt);
    H(Dt, () => r(a).mapNumber02), g(wt), g(xt), g(at);
    var Nt = b(at, 2);
    Cl(Nt, {
        get TEXT() {
            return r(a)
        }
    });
    var te = b(Nt, 2);
    Gl(te, {
        get TEXT() {
            return r(a)
        }
    }), g(it);
    var Ft = b(it, 2),
        be = m(Ft),
        pn = m(be, !0);
    g(be);
    var ke = b(be, 2),
        gn = m(ke, !0);
    g(ke);
    var Te = b(ke, 2),
        we = m(Te),
        ce = m(we),
        mn = m(ce, !0);
    g(ce);
    var yn = b(ce, 2);
    Oe(yn, J => Z(o, J), () => r(o)), g(we);
    var Ne = b(we, 2),
        St = m(Ne),
        We = m(St, !0);
    g(St);
    var Vt = b(St, 2);
    Oe(Vt, J => Z(u, J), () => r(u)), g(Ne);
    var He = b(Ne, 2),
        Se = m(He),
        ue = m(Se, !0);
    g(Se);
    var pt = b(Se, 2);
    Oe(pt, J => Z(c, J), () => r(c)), g(He), g(Te), g(Ft);
    var ft = b(Ft, 2),
        Ae = b(m(ft), 2),
        xn = m(Ae),
        bn = b(m(xn)),
        za = m(bn);
    g(bn);
    var oi = b(bn),
        li = b(oi),
        Wa = m(li);
    g(li), Dn(), g(xn);
    var ci = b(xn, 2),
        Ha = m(ci);
    H(Ha, () => x().outerHTML), g(ci), g(Ae);
    var kn = b(Ae, 2),
        Ya = m(kn);
    H(Ya, () => r(a).taxMapTitle), g(kn);
    var ui = b(kn, 2),
        hi = m(ui);
    aa(hi, {
        get data() {
            return fe
        },
        varName: "Total Due",
        get title() {
            return r(a).tax1
        },
        get legendTitle() {
            return r(a).tax1Leg
        }
    });
    var Fa = b(hi, 2);
    aa(Fa, {
        get data() {
            return fe
        },
        varName: "Collected by Volunteers",
        get title() {
            return r(a).tax2
        },
        get legendTitle() {
            return r(a).tax2Leg
        }
    }), g(ui), g(ft);
    var Tn = b(ft, 2),
        _i = b(m(Tn), 2),
        wn = m(_i),
        Va = m(wn);
    H(Va, () => _().outerHTML), g(wn);
    var fi = b(wn, 2),
        Ua = m(fi);
    H(Ua, () => r(a).expectationText), g(fi), g(_i), g(Tn);
    var Nn = b(Tn, 2),
        Sn = m(Nn),
        Ka = m(Sn, !0);
    g(Sn);
    var vi = b(Sn, 2),
        An = m(vi),
        di = b(m(An)),
        Za = m(di, !0);
    g(di), g(An);
    var Cn = b(An, 2),
        pi = b(m(Cn), 2),
        Ja = m(pi, !0);
    g(pi), g(Cn);
    var jn = b(Cn, 2),
        gi = b(m(jn)),
        Qa = m(gi, !0);
    g(gi), g(jn);
    var Mn = b(jn, 2),
        mi = b(m(Mn)),
        $a = m(mi, !0);
    g(mi), g(Mn);
    var yi = b(Mn, 2),
        xi = b(m(yi)),
        ts = m(xi, !0);
    g(xi), g(yi), g(vi), g(Nn);
    var es = b(Nn, 2);
    return ye(es, 17, () => Ur, me, (J, gt) => {
        var Ce = Zl(),
            st = m(Ce),
            En = m(st),
            ns = b(En, 2); {
            var is = vt => {
                    var At = ji("Water and Sanitation");
                    O(vt, At)
                },
                as = vt => {
                    var At = ji();
                    ct(() => L(At, r(a)[r(gt).name])), O(vt, At)
                };
            It(ns, vt => {
                r(gt).name == "Sanitation" ? vt(is) : vt(as, !1)
            })
        }
        g(st);
        var ss = b(st, 2); {
            var rs = vt => {
                    var At = Yl(),
                        je = K(At),
                        qn = m(je);
                    H(qn, () => r(a).healthText), g(je);
                    var Me = b(je, 2),
                        Ut = m(Me);
                    H(Ut, () => r(a).surveyReport), g(Me);
                    var Ot = b(Me, 2),
                        ee = m(Ot); {
                        var Ee = Gt => {
                            var Kt = Hl(),
                                kt = K(Kt);
                            tt(kt, {
                                varName: "33. Type of disease if there is a family history of cancer, kidney or liver cirrhosis",
                                valueName: "কিডনী",
                                get title() {
                                    return r(a).kidney
                                },
                                get legendTitle() {
                                    return r(a).kidneyLeg
                                }
                            });
                            var mt = b(kt, 2);
                            tt(mt, {
                                varName: "33. Type of disease if there is a family history of cancer, kidney or liver cirrhosis",
                                valueName: "লিভার সিরোসিস",
                                get title() {
                                    return r(a).liver
                                },
                                get legendTitle() {
                                    return r(a).liverLeg
                                }
                            });
                            var Tt = b(mt, 2);
                            tt(Tt, {
                                varName: "33. Type of disease if there is a family history of cancer, kidney or liver cirrhosis",
                                valueName: "ক্যান্সার",
                                get title() {
                                    return r(a).cancer
                                },
                                get legendTitle() {
                                    return r(a).cancerLeg
                                }
                            });
                            var Zt = b(Tt, 2);
                            tt(Zt, {
                                varName: "39. Is there any disability in the family?",
                                valueName: "হ্যাঁ",
                                get title() {
                                    return r(a).disabilities
                                },
                                get legendTitle() {
                                    return r(a).disabilitiesLeg
                                }
                            }), O(Gt, Kt)
                        };
                        It(ee, Gt => {
                            Gt(Ee)
                        })
                    }
                    g(Ot);
                    var Bt = b(Ot, 2),
                        Ct = m(Bt);
                    H(Ct, () => r(a).householdExpectation), g(Bt);
                    var bt = b(Bt, 2),
                        jt = m(bt);
                    tt(jt, {
                        varName: "expectation",
                        valueName: "Health services",
                        get title() {
                            return r(a).HS
                        },
                        get legendTitle() {
                            return r(a).HSLeg
                        },
                        get data() {
                            return ie
                        },
                        colorScale: "bad"
                    }), g(bt), O(vt, At)
                },
                os = vt => {
                    var At = Pe(),
                        je = K(At); {
                        var qn = Ut => {
                                var Ot = Fl(),
                                    ee = K(Ot),
                                    Ee = m(ee);
                                H(Ee, () => r(a).skillsText), g(ee);
                                var Bt = b(ee, 2),
                                    Ct = m(Bt);
                                H(Ct, () => r(a).surveyReport), g(Bt);
                                var bt = b(Bt, 2),
                                    jt = m(bt);
                                Dl(jt, {
                                    varName: "Sector",
                                    get title() {
                                        return r(a).training
                                    }
                                });
                                var Gt = b(jt, 2);
                                tt(Gt, {
                                    varName: "Are there unemployed young people in the family?",
                                    get title() {
                                        return r(a).unemployed
                                    },
                                    get legendTitle() {
                                        return r(a).unemployedLeg
                                    },
                                    valueName: "Yes"
                                }), g(bt), O(Ut, Ot)
                            },
                            Me = Ut => {
                                var Ot = Pe(),
                                    ee = K(Ot); {
                                    var Ee = Ct => {
                                            var bt = Vl(),
                                                jt = K(bt),
                                                Gt = m(jt);
                                            H(Gt, () => r(a).sanitationText), g(jt);
                                            var Kt = b(jt, 2),
                                                kt = m(Kt);
                                            H(kt, () => r(a).surveyReport), g(Kt);
                                            var mt = b(Kt, 2),
                                                Tt = m(mt);
                                            tt(Tt, {
                                                varName: "30. Is the environment being destroyed by the toilet? (Check to make sure)",
                                                valueName: "হ্যাঁ",
                                                get legendTitle() {
                                                    return r(a).toiletLeg
                                                },
                                                get title() {
                                                    return r(a).toilet
                                                }
                                            });
                                            var Zt = b(Tt, 2);
                                            tt(Zt, {
                                                varName: "26. Does the household have its own tubewell?",
                                                valueName: "হ্যাঁ",
                                                get title() {
                                                    return r(a).tubewells
                                                },
                                                get legendTitle() {
                                                    return r(a).tubewellsLeg
                                                },
                                                colorScale: "good"
                                            });
                                            var Xt = b(Zt, 2);
                                            tt(Xt, {
                                                varName: "28. Does the family have their own closet?",
                                                valueName: "হ্যাঁ",
                                                get legendTitle() {
                                                    return r(a).closetLeg
                                                },
                                                get title() {
                                                    return r(a).closet
                                                },
                                                colorScale: "good"
                                            }), g(mt);
                                            var Jt = b(mt, 2),
                                                zt = m(Jt);
                                            H(zt, () => r(a).householdExpectation), g(Jt);
                                            var he = b(Jt, 2),
                                                Mt = m(he);
                                            tt(Mt, {
                                                varName: "expectation",
                                                valueName: "Tubewell",
                                                get title() {
                                                    return r(a).tubewellsReq
                                                },
                                                get legendTitle() {
                                                    return r(a).tubewellsReqLeg
                                                },
                                                get data() {
                                                    return ie
                                                },
                                                colorScale: "bad"
                                            });
                                            var qe = b(Mt, 2);
                                            tt(qe, {
                                                varName: "expectation",
                                                valueName: "Toilet",
                                                get title() {
                                                    return r(a).toiletsReq
                                                },
                                                get legendTitle() {
                                                    return r(a).toiletsReqLeg
                                                },
                                                get data() {
                                                    return ie
                                                },
                                                colorScale: "bad"
                                            }), g(he), O(Ct, bt)
                                        },
                                        Bt = Ct => {
                                            var bt = Pe(),
                                                jt = K(bt); {
                                                var Gt = kt => {
                                                        var mt = Ul(),
                                                            Tt = K(mt),
                                                            Zt = m(Tt);
                                                        H(Zt, () => r(a).infraText), g(Tt);
                                                        var Xt = b(Tt, 2),
                                                            Jt = m(Xt);
                                                        H(Jt, () => r(a).surveyReport), g(Xt);
                                                        var zt = b(Xt, 2),
                                                            he = m(zt);
                                                        tt(he, {
                                                            varName: "Are some family member using smartphones and internet?",
                                                            valueName: "Yes",
                                                            get title() {
                                                                return r(a).smartphones
                                                            },
                                                            get legendTitle() {
                                                                return r(a).smartphonesLeg
                                                            },
                                                            colorScale: "good"
                                                        }), g(zt);
                                                        var Mt = b(zt, 2),
                                                            qe = m(Mt);
                                                        H(qe, () => r(a).householdExpectation), g(Mt);
                                                        var _e = b(Mt, 2),
                                                            Rn = m(_e);
                                                        tt(Rn, {
                                                            varName: "expectation",
                                                            valueName: "Roads",
                                                            get title() {
                                                                return r(a).roads
                                                            },
                                                            get legendTitle() {
                                                                return r(a).roadsLeg
                                                            },
                                                            get data() {
                                                                return ie
                                                            },
                                                            colorScale: "bad"
                                                        }), g(_e), O(kt, mt)
                                                    },
                                                    Kt = kt => {
                                                        var mt = Pe(),
                                                            Tt = K(mt); {
                                                            var Zt = Xt => {
                                                                var Jt = Kl(),
                                                                    zt = K(Jt),
                                                                    he = m(zt);
                                                                H(he, () => r(a).socialText), g(zt);
                                                                var Mt = b(zt, 2),
                                                                    qe = m(Mt);
                                                                H(qe, () => r(a).surveyReport), g(Mt);
                                                                var _e = b(Mt, 2),
                                                                    Rn = m(_e);
                                                                tt(Rn, {
                                                                    varName: "41. Are there beneficiaries of the social security program?",
                                                                    valueName: "হ্যাঁ",
                                                                    get legendTitle() {
                                                                        return r(a).socialLeg
                                                                    },
                                                                    get title() {
                                                                        return r(a).social
                                                                    }
                                                                }), g(_e);
                                                                var In = b(_e, 2),
                                                                    ls = m(In, !0);
                                                                g(In);
                                                                var bi = b(In, 2),
                                                                    ki = m(bi);
                                                                tt(ki, {
                                                                    varName: "expectation",
                                                                    valueName: "General help",
                                                                    get title() {
                                                                        return r(a).help
                                                                    },
                                                                    get legendTitle() {
                                                                        return r(a).helpLeg
                                                                    },
                                                                    get data() {
                                                                        return ie
                                                                    },
                                                                    colorScale: "bad"
                                                                });
                                                                var cs = b(ki, 2);
                                                                tt(cs, {
                                                                    varName: "expectation",
                                                                    valueName: "Social Safety Net",
                                                                    get title() {
                                                                        return r(a).safetyNet
                                                                    },
                                                                    get legendTitle() {
                                                                        return r(a).safetyNetLeg
                                                                    },
                                                                    get data() {
                                                                        return ie
                                                                    },
                                                                    colorScale: "bad"
                                                                }), g(bi), ct(() => L(ls, r(a).householdExpectation)), O(Xt, Jt)
                                                            };
                                                            It(Tt, Xt => {
                                                                r(gt).name == "Social Services" && Xt(Zt)
                                                            }, !0)
                                                        }
                                                        O(kt, mt)
                                                    };
                                                It(jt, kt => {
                                                    r(gt).name == "Infrastructure" ? kt(Gt) : kt(Kt, !1)
                                                }, !0)
                                            }
                                            O(Ct, bt)
                                        };
                                    It(ee, Ct => {
                                        r(gt).name == "Sanitation" ? Ct(Ee) : Ct(Bt, !1)
                                    }, !0)
                                }
                                O(Ut, Ot)
                            };
                        It(je, Ut => {
                            r(gt).name == "Skills Training" ? Ut(qn) : Ut(Me, !1)
                        }, !0)
                    }
                    O(vt, At)
                };
            It(ss, vt => {
                r(gt).name == "Health" ? vt(rs) : vt(os, !1)
            })
        }
        g(Ce), ct(() => {
            q(st, "id", r(gt).name), q(En, "src", `./Icons/${r(gt).name??""}.svg`), q(En, "alt", r(gt).name)
        }), O(J, Ce)
    }), ct(() => {
        L(k, r(a).title), L(C, r(a).title2), L(v, r(a).subtitle), L(M, r(a).paragraph01), q(j, "href", `${to??""}/about`), L(P, r(a).about), L(rt, `${Kr??""} ${r(a).measure01??""}`), L(Q, `in ${Zr??""} ${r(a).measure02??""}`), L(nt, `${Jr??""} ${r(a).measure03??""}`), L(pn, r(a).economicTitle), L(gn, r(a).economicDescription), L(mn, r(a).nbFamilyPlotTitle), L(We, r(a).incomeSourcePlotTitle), L(ue, r(a).ecoStatusPlotTitle), L(za, `${h??""}৳`), L(oi, ` of tax money to the government.
            Among this, ${Qr??""} households didn't pay tax, among the ${fe.length??""} surveyed families.
            Among this sum, Model Union Project volunteers helped collect `), L(Wa, `${l??""}৳`), L(Ka, r(a).domainsText), L(Za, r(a).Health), L(Ja, r(a).Sanitation), L(Qa, r(a)["Skills Training"]), L($a, r(a).Infrastructure), L(ts, r(a)["Social Services"])
    }), Fi(n, [], E, () => r(s), J => Z(s, J)), Fi(n, [], B, () => r(s), J => Z(s, J)), O(t, d), oe({
        MARGINS: i
    })
}
export {
    ac as component
};