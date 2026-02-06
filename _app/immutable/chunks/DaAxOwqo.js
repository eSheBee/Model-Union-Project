function Et(t, n) {
    return t == null || n == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN
}

function Lr(t, n) {
    return t == null || n == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN
}

function fa(t) {
    let n, e, r;
    t.length !== 2 ? (n = Et, e = (f, c) => Et(t(f), c), r = (f, c) => t(f) - c) : (n = t === Et || t === Lr ? t : vp, e = t, r = t);

    function i(f, c, s = 0, u = f.length) {
        if (s < u) {
            if (n(c, c) !== 0) return u;
            do {
                const d = s + u >>> 1;
                e(f[d], c) < 0 ? s = d + 1 : u = d
            } while (s < u)
        }
        return s
    }

    function a(f, c, s = 0, u = f.length) {
        if (s < u) {
            if (n(c, c) !== 0) return u;
            do {
                const d = s + u >>> 1;
                e(f[d], c) <= 0 ? s = d + 1 : u = d
            } while (s < u)
        }
        return s
    }

    function o(f, c, s = 0, u = f.length) {
        const d = i(f, c, s, u - 1);
        return d > s && r(f[d - 1], c) > -r(f[d], c) ? d - 1 : d
    }
    return {
        left: i,
        center: o,
        right: a
    }
}

function vp() {
    return 0
}

function Os(t) {
    return t === null ? NaN : +t
}

function* xp(t, n) {
    if (n === void 0)
        for (let e of t) e != null && (e = +e) >= e && (yield e);
    else {
        let e = -1;
        for (let r of t)(r = n(r, ++e, t)) != null && (r = +r) >= r && (yield r)
    }
}
const $p = fa(Et),
    Cf = $p.right;
fa(Os).center;

function Mp(t) {
    return t.length | 0
}

function Tp(t) {
    return !(t > 0)
}

function _p(t) {
    return typeof t != "object" || "length" in t ? t : Array.from(t)
}

function Sp(t) {
    return n => t(...n)
}

function Ap(...t) {
    const n = typeof t[t.length - 1] == "function" && Sp(t.pop());
    t = t.map(_p);
    const e = t.map(Mp),
        r = t.length - 1,
        i = new Array(r + 1).fill(0),
        a = [];
    if (r < 0 || e.some(Tp)) return a;
    for (;;) {
        a.push(i.map((f, c) => t[c][f]));
        let o = r;
        for (; ++i[o] === e[o];) {
            if (o === 0) return n ? a.map(n) : a;
            i[o--] = 0
        }
    }
}

function Cp(t, n) {
    var e = 0;
    return Float64Array.from(t, r => e += +r || 0)
}

function Ps(t, n) {
    let e = 0,
        r, i = 0,
        a = 0;
    if (n === void 0)
        for (let o of t) o != null && (o = +o) >= o && (r = o - i, i += r / ++e, a += r * (o - i));
    else {
        let o = -1;
        for (let f of t)(f = n(f, ++o, t)) != null && (f = +f) >= f && (r = f - i, i += r / ++e, a += r * (f - i))
    }
    if (e > 1) return a / (e - 1)
}

function Ep(t, n) {
    const e = Ps(t, n);
    return e && Math.sqrt(e)
}

function Fn(t, n) {
    let e, r;
    if (n === void 0)
        for (const i of t) i != null && (e === void 0 ? i >= i && (e = r = i) : (e > i && (e = i), r < i && (r = i)));
    else {
        let i = -1;
        for (let a of t)(a = n(a, ++i, t)) != null && (e === void 0 ? a >= a && (e = r = a) : (e > a && (e = a), r < a && (r = a)))
    }
    return [e, r]
}
class te {
    constructor() {
        this._partials = new Float64Array(32), this._n = 0
    }
    add(n) {
        const e = this._partials;
        let r = 0;
        for (let i = 0; i < this._n && i < 32; i++) {
            const a = e[i],
                o = n + a,
                f = Math.abs(n) < Math.abs(a) ? n - (o - a) : a - (o - n);
            f && (e[r++] = f), n = o
        }
        return e[r] = n, this._n = r + 1, this
    }
    valueOf() {
        const n = this._partials;
        let e = this._n,
            r, i, a, o = 0;
        if (e > 0) {
            for (o = n[--e]; e > 0 && (r = o, i = n[--e], o = r + i, a = i - (o - r), !a););
            e > 0 && (a < 0 && n[e - 1] < 0 || a > 0 && n[e - 1] > 0) && (i = a * 2, r = o + i, i == r - o && (o = r))
        }
        return o
    }
}
class ne extends Map {
    constructor(n, e = qs) {
        if (super(), Object.defineProperties(this, {
                _intern: {
                    value: new Map
                },
                _key: {
                    value: e
                }
            }), n != null)
            for (const [r, i] of n) this.set(r, i)
    }
    get(n) {
        return super.get(_o(this, n))
    }
    has(n) {
        return super.has(_o(this, n))
    }
    set(n, e) {
        return super.set(Us(this, n), e)
    }
    delete(n) {
        return super.delete(zs(this, n))
    }
}
class ca extends Set {
    constructor(n, e = qs) {
        if (super(), Object.defineProperties(this, {
                _intern: {
                    value: new Map
                },
                _key: {
                    value: e
                }
            }), n != null)
            for (const r of n) this.add(r)
    }
    has(n) {
        return super.has(_o(this, n))
    }
    add(n) {
        return super.add(Us(this, n))
    }
    delete(n) {
        return super.delete(zs(this, n))
    }
}

function _o({
    _intern: t,
    _key: n
}, e) {
    const r = n(e);
    return t.has(r) ? t.get(r) : e
}

function Us({
    _intern: t,
    _key: n
}, e) {
    const r = n(e);
    return t.has(r) ? t.get(r) : (t.set(r, e), e)
}

function zs({
    _intern: t,
    _key: n
}, e) {
    const r = n(e);
    return t.has(r) && (e = t.get(r), t.delete(r)), e
}

function qs(t) {
    return t !== null && typeof t == "object" ? t.valueOf() : t
}

function So(t) {
    return t
}

function Rr(t, ...n) {
    return Ef(t, So, So, n)
}

function _e(t, n, ...e) {
    return Ef(t, So, n, e)
}

function Np(t, n, ...e) {
    return Ef(t, Array.from, n, e)
}

function Ef(t, n, e, r) {
    return function i(a, o) {
        if (o >= r.length) return e(a);
        const f = new ne,
            c = r[o++];
        let s = -1;
        for (const u of a) {
            const d = c(u, ++s, a),
                l = f.get(d);
            l ? l.push(u) : f.set(d, [u])
        }
        for (const [u, d] of f) f.set(u, i(d, o));
        return n(f)
    }(t, 0)
}

function kp(t, n) {
    return Array.from(n, e => t[e])
}

function Ci(t, ...n) {
    if (typeof t[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
    t = Array.from(t);
    let [e] = n;
    if (e && e.length !== 2 || n.length > 1) {
        const r = Uint32Array.from(t, (i, a) => a);
        return n.length > 1 ? (n = n.map(i => t.map(i)), r.sort((i, a) => {
            for (const o of n) {
                const f = Ei(o[i], o[a]);
                if (f) return f
            }
        })) : (e = t.map(e), r.sort((i, a) => Ei(e[i], e[a]))), kp(t, r)
    }
    return t.sort(Ws(e))
}

function Ws(t = Et) {
    if (t === Et) return Ei;
    if (typeof t != "function") throw new TypeError("compare is not a function");
    return (n, e) => {
        const r = t(n, e);
        return r || r === 0 ? r : (t(e, e) === 0) - (t(n, n) === 0)
    }
}

function Ei(t, n) {
    return (t == null || !(t >= t)) - (n == null || !(n >= n)) || (t < n ? -1 : t > n ? 1 : 0)
}

function Nf(t, n, e) {
    return (n.length !== 2 ? Ci(_e(t, n, e), ([r, i], [a, o]) => Et(i, o) || Et(r, a)) : Ci(Rr(t, e), ([r, i], [a, o]) => n(i, o) || Et(r, a))).map(([r]) => r)
}
const Ip = Math.sqrt(50),
    Dp = Math.sqrt(10),
    Lp = Math.sqrt(2);

function Ni(t, n, e) {
    const r = (n - t) / Math.max(0, e),
        i = Math.floor(Math.log10(r)),
        a = r / Math.pow(10, i),
        o = a >= Ip ? 10 : a >= Dp ? 5 : a >= Lp ? 2 : 1;
    let f, c, s;
    return i < 0 ? (s = Math.pow(10, -i) / o, f = Math.round(t * s), c = Math.round(n * s), f / s < t && ++f, c / s > n && --c, s = -s) : (s = Math.pow(10, i) * o, f = Math.round(t / s), c = Math.round(n / s), f * s < t && ++f, c * s > n && --c), c < f && .5 <= e && e < 2 ? Ni(t, n, e * 2) : [f, c, s]
}

function ki(t, n, e) {
    if (n = +n, t = +t, e = +e, !(e > 0)) return [];
    if (t === n) return [t];
    const r = n < t,
        [i, a, o] = r ? Ni(n, t, e) : Ni(t, n, e);
    if (!(a >= i)) return [];
    const f = a - i + 1,
        c = new Array(f);
    if (r)
        if (o < 0)
            for (let s = 0; s < f; ++s) c[s] = (a - s) / -o;
        else
            for (let s = 0; s < f; ++s) c[s] = (a - s) * o;
    else if (o < 0)
        for (let s = 0; s < f; ++s) c[s] = (i + s) / -o;
    else
        for (let s = 0; s < f; ++s) c[s] = (i + s) * o;
    return c
}

function Ao(t, n, e) {
    return n = +n, t = +t, e = +e, Ni(t, n, e)[2]
}

function Co(t, n, e) {
    n = +n, t = +t, e = +e;
    const r = n < t,
        i = r ? Ao(n, t, e) : Ao(t, n, e);
    return (r ? -1 : 1) * (i < 0 ? 1 / -i : i)
}

function Xt(t, n) {
    let e;
    if (n === void 0)
        for (const r of t) r != null && (e < r || e === void 0 && r >= r) && (e = r);
    else {
        let r = -1;
        for (let i of t)(i = n(i, ++r, t)) != null && (e < i || e === void 0 && i >= i) && (e = i)
    }
    return e
}

function Rp(t, n) {
    let e, r = -1,
        i = -1;
    if (n === void 0)
        for (const a of t) ++i, a != null && (e < a || e === void 0 && a >= a) && (e = a, r = i);
    else
        for (let a of t)(a = n(a, ++i, t)) != null && (e < a || e === void 0 && a >= a) && (e = a, r = i);
    return r
}

function _n(t, n) {
    let e;
    if (n === void 0)
        for (const r of t) r != null && (e > r || e === void 0 && r >= r) && (e = r);
    else {
        let r = -1;
        for (let i of t)(i = n(i, ++r, t)) != null && (e > i || e === void 0 && i >= i) && (e = i)
    }
    return e
}

function Fp(t, n) {
    let e, r = -1,
        i = -1;
    if (n === void 0)
        for (const a of t) ++i, a != null && (e > a || e === void 0 && a >= a) && (e = a, r = i);
    else
        for (let a of t)(a = n(a, ++i, t)) != null && (e > a || e === void 0 && a >= a) && (e = a, r = i);
    return r
}

function Hs(t, n, e = 0, r = 1 / 0, i) {
    if (n = Math.floor(n), e = Math.floor(Math.max(0, e)), r = Math.floor(Math.min(t.length - 1, r)), !(e <= n && n <= r)) return t;
    for (i = i === void 0 ? Ei : Ws(i); r > e;) {
        if (r - e > 600) {
            const c = r - e + 1,
                s = n - e + 1,
                u = Math.log(c),
                d = .5 * Math.exp(2 * u / 3),
                l = .5 * Math.sqrt(u * d * (c - d) / c) * (s - c / 2 < 0 ? -1 : 1),
                h = Math.max(e, Math.floor(n - s * d / c + l)),
                p = Math.min(r, Math.floor(n + (c - s) * d / c + l));
            Hs(t, n, h, p, i)
        }
        const a = t[n];
        let o = e,
            f = r;
        for (tr(t, e, n), i(t[r], a) > 0 && tr(t, e, r); o < f;) {
            for (tr(t, o, f), ++o, --f; i(t[o], a) < 0;) ++o;
            for (; i(t[f], a) > 0;) --f
        }
        i(t[e], a) === 0 ? tr(t, e, f) : (++f, tr(t, f, r)), f <= n && (e = f + 1), n <= f && (r = f - 1)
    }
    return t
}

function tr(t, n, e) {
    const r = t[n];
    t[n] = t[e], t[e] = r
}

function Bs(t, n = Et) {
    let e, r = !1;
    if (n.length === 1) {
        let i;
        for (const a of t) {
            const o = n(a);
            (r ? Et(o, i) > 0 : Et(o, o) === 0) && (e = a, i = o, r = !0)
        }
    } else
        for (const i of t)(r ? n(i, e) > 0 : n(i, i) === 0) && (e = i, r = !0);
    return e
}

function Ii(t, n, e) {
    if (t = Float64Array.from(xp(t, e)), !(!(r = t.length) || isNaN(n = +n))) {
        if (n <= 0 || r < 2) return _n(t);
        if (n >= 1) return Xt(t);
        var r, i = (r - 1) * n,
            a = Math.floor(i),
            o = Xt(Hs(t, a).subarray(0, a + 1)),
            f = _n(t.subarray(a + 1));
        return o + (f - o) * (i - a)
    }
}

function Op(t, n, e = Os) {
    if (!(!(r = t.length) || isNaN(n = +n))) {
        if (n <= 0 || r < 2) return +e(t[0], 0, t);
        if (n >= 1) return +e(t[r - 1], r - 1, t);
        var r, i = (r - 1) * n,
            a = Math.floor(i),
            o = +e(t[a], a, t),
            f = +e(t[a + 1], a + 1, t);
        return o + (f - o) * (i - a)
    }
}

function Ys(t, n) {
    let e = 0,
        r = 0;
    if (n === void 0)
        for (let i of t) i != null && (i = +i) >= i && (++e, r += i);
    else {
        let i = -1;
        for (let a of t)(a = n(a, ++i, t)) != null && (a = +a) >= a && (++e, r += a)
    }
    if (e) return r / e
}

function Eo(t, n) {
    return Ii(t, .5, n)
}

function* Pp(t) {
    for (const n of t) yield* n
}

function Vs(t) {
    return Array.from(Pp(t))
}

function Up(t, n) {
    const e = new ne;
    if (n === void 0)
        for (let a of t) a != null && a >= a && e.set(a, (e.get(a) || 0) + 1);
    else {
        let a = -1;
        for (let o of t)(o = n(o, ++a, t)) != null && o >= o && e.set(o, (e.get(o) || 0) + 1)
    }
    let r, i = 0;
    for (const [a, o] of e) o > i && (i = o, r = a);
    return r
}

function zp(t, n = qp) {
    const e = [];
    let r, i = !1;
    for (const a of t) i && e.push(n(r, a)), r = a, i = !0;
    return e
}

function qp(t, n) {
    return [t, n]
}

function No(t, n, e) {
    t = +t, n = +n, e = (i = arguments.length) < 2 ? (n = t, t = 0, 1) : i < 3 ? 1 : +e;
    for (var r = -1, i = Math.max(0, Math.ceil((n - t) / e)) | 0, a = new Array(i); ++r < i;) a[r] = t + r * e;
    return a
}

function Pn(t, n) {
    let e = 0;
    if (n === void 0)
        for (let r of t)(r = +r) && (e += r);
    else {
        let r = -1;
        for (let i of t)(i = +n(i, ++r, t)) && (e += i)
    }
    return e
}

function Di(t) {
    if (typeof t[Symbol.iterator] != "function") throw new TypeError("values is not iterable");
    return Array.from(t).reverse()
}

function Wp(t) {
    return t
}
var Hp = 3,
    Rc = 1e-6;

function Bp(t) {
    return "translate(" + t + ",0)"
}

function Yp(t) {
    return n => +t(n)
}

function Vp(t, n) {
    return n = Math.max(0, t.bandwidth() - n * 2) / 2, t.round() && (n = Math.round(n)), e => +t(e) + n
}

function Gp() {
    return !this.__axis
}

function Xp(t, n) {
    var e = [],
        r = null,
        i = null,
        a = 6,
        o = 6,
        f = 3,
        c = typeof window < "u" && window.devicePixelRatio > 1 ? 0 : .5,
        s = 1,
        u = "y",
        d = Bp;

    function l(h) {
        var p = r ? ? (n.ticks ? n.ticks.apply(n, e) : n.domain()),
            g = i ? ? (n.tickFormat ? n.tickFormat.apply(n, e) : Wp),
            m = Math.max(a, 0) + f,
            w = n.range(),
            y = +w[0] + c,
            v = +w[w.length - 1] + c,
            b = (n.bandwidth ? Vp : Yp)(n.copy(), c),
            x = h.selection ? h.selection() : h,
            $ = x.selectAll(".domain").data([null]),
            M = x.selectAll(".tick").data(p, n).order(),
            _ = M.exit(),
            A = M.enter().append("g").attr("class", "tick"),
            N = M.select("line"),
            T = M.select("text");
        $ = $.merge($.enter().insert("path", ".tick").attr("class", "domain").attr("stroke", "currentColor")), M = M.merge(A), N = N.merge(A.append("line").attr("stroke", "currentColor").attr(u + "2", s * a)), T = T.merge(A.append("text").attr("fill", "currentColor").attr(u, s * m).attr("dy", "0.71em")), h !== x && ($ = $.transition(h), M = M.transition(h), N = N.transition(h), T = T.transition(h), _ = _.transition(h).attr("opacity", Rc).attr("transform", function(I) {
            return isFinite(I = b(I)) ? d(I + c) : this.getAttribute("transform")
        }), A.attr("opacity", Rc).attr("transform", function(I) {
            var F = this.parentNode.__axis;
            return d((F && isFinite(F = F(I)) ? F : b(I)) + c)
        })), _.remove(), $.attr("d", o ? "M" + y + "," + s * o + "V" + c + "H" + v + "V" + s * o : "M" + y + "," + c + "H" + v), M.attr("opacity", 1).attr("transform", function(I) {
            return d(b(I) + c)
        }), N.attr(u + "2", s * a), T.attr(u, s * m).text(g), x.filter(Gp).attr("fill", "none").attr("font-size", 10).attr("font-family", "sans-serif").attr("text-anchor", "middle"), x.each(function() {
            this.__axis = b
        })
    }
    return l.scale = function(h) {
        return arguments.length ? (n = h, l) : n
    }, l.ticks = function() {
        return e = Array.from(arguments), l
    }, l.tickArguments = function(h) {
        return arguments.length ? (e = h == null ? [] : Array.from(h), l) : e.slice()
    }, l.tickValues = function(h) {
        return arguments.length ? (r = h == null ? null : Array.from(h), l) : r && r.slice()
    }, l.tickFormat = function(h) {
        return arguments.length ? (i = h, l) : i
    }, l.tickSize = function(h) {
        return arguments.length ? (a = o = +h, l) : a
    }, l.tickSizeInner = function(h) {
        return arguments.length ? (a = +h, l) : a
    }, l.tickSizeOuter = function(h) {
        return arguments.length ? (o = +h, l) : o
    }, l.tickPadding = function(h) {
        return arguments.length ? (f = +h, l) : f
    }, l.offset = function(h) {
        return arguments.length ? (c = +h, l) : c
    }, l
}

function jp(t) {
    return Xp(Hp, t)
}
var Zp = {
    value: () => {}
};

function Gs() {
    for (var t = 0, n = arguments.length, e = {}, r; t < n; ++t) {
        if (!(r = arguments[t] + "") || r in e || /[\s.]/.test(r)) throw new Error("illegal type: " + r);
        e[r] = []
    }
    return new xi(e)
}

function xi(t) {
    this._ = t
}

function Kp(t, n) {
    return t.trim().split(/^|\s+/).map(function(e) {
        var r = "",
            i = e.indexOf(".");
        if (i >= 0 && (r = e.slice(i + 1), e = e.slice(0, i)), e && !n.hasOwnProperty(e)) throw new Error("unknown type: " + e);
        return {
            type: e,
            name: r
        }
    })
}
xi.prototype = Gs.prototype = {
    constructor: xi,
    on: function(t, n) {
        var e = this._,
            r = Kp(t + "", e),
            i, a = -1,
            o = r.length;
        if (arguments.length < 2) {
            for (; ++a < o;)
                if ((i = (t = r[a]).type) && (i = Qp(e[i], t.name))) return i;
            return
        }
        if (n != null && typeof n != "function") throw new Error("invalid callback: " + n);
        for (; ++a < o;)
            if (i = (t = r[a]).type) e[i] = Fc(e[i], t.name, n);
            else if (n == null)
            for (i in e) e[i] = Fc(e[i], t.name, null);
        return this
    },
    copy: function() {
        var t = {},
            n = this._;
        for (var e in n) t[e] = n[e].slice();
        return new xi(t)
    },
    call: function(t, n) {
        if ((i = arguments.length - 2) > 0)
            for (var e = new Array(i), r = 0, i, a; r < i; ++r) e[r] = arguments[r + 2];
        if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
        for (a = this._[t], r = 0, i = a.length; r < i; ++r) a[r].value.apply(n, e)
    },
    apply: function(t, n, e) {
        if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
        for (var r = this._[t], i = 0, a = r.length; i < a; ++i) r[i].value.apply(n, e)
    }
};

function Qp(t, n) {
    for (var e = 0, r = t.length, i; e < r; ++e)
        if ((i = t[e]).name === n) return i.value
}

function Fc(t, n, e) {
    for (var r = 0, i = t.length; r < i; ++r)
        if (t[r].name === n) {
            t[r] = Zp, t = t.slice(0, r).concat(t.slice(r + 1));
            break
        }
    return e != null && t.push({
        name: n,
        value: e
    }), t
}
var ko = "http://www.w3.org/1999/xhtml";
const Ee = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: ko,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/"
};

function ua(t) {
    var n = t += "",
        e = n.indexOf(":");
    return e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)), Ee.hasOwnProperty(n) ? {
        space: Ee[n],
        local: t
    } : t
}

function Jp(t) {
    return function() {
        var n = this.ownerDocument,
            e = this.namespaceURI;
        return e === ko && n.documentElement.namespaceURI === ko ? n.createElement(t) : n.createElementNS(e, t)
    }
}

function tg(t) {
    return function() {
        return this.ownerDocument.createElementNS(t.space, t.local)
    }
}

function sa(t) {
    var n = ua(t);
    return (n.local ? tg : Jp)(n)
}

function ng() {}

function kf(t) {
    return t == null ? ng : function() {
        return this.querySelector(t)
    }
}

function eg(t) {
    typeof t != "function" && (t = kf(t));
    for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
        for (var a = n[i], o = a.length, f = r[i] = new Array(o), c, s, u = 0; u < o; ++u)(c = a[u]) && (s = t.call(c, c.__data__, u, a)) && ("__data__" in c && (s.__data__ = c.__data__), f[u] = s);
    return new Lt(r, this._parents)
}

function rg(t) {
    return t == null ? [] : Array.isArray(t) ? t : Array.from(t)
}

function ig() {
    return []
}

function Xs(t) {
    return t == null ? ig : function() {
        return this.querySelectorAll(t)
    }
}

function ag(t) {
    return function() {
        return rg(t.apply(this, arguments))
    }
}

function og(t) {
    typeof t == "function" ? t = ag(t) : t = Xs(t);
    for (var n = this._groups, e = n.length, r = [], i = [], a = 0; a < e; ++a)
        for (var o = n[a], f = o.length, c, s = 0; s < f; ++s)(c = o[s]) && (r.push(t.call(c, c.__data__, s, o)), i.push(c));
    return new Lt(r, i)
}

function js(t) {
    return function() {
        return this.matches(t)
    }
}

function Zs(t) {
    return function(n) {
        return n.matches(t)
    }
}
var fg = Array.prototype.find;

function cg(t) {
    return function() {
        return fg.call(this.children, t)
    }
}

function ug() {
    return this.firstElementChild
}

function sg(t) {
    return this.select(t == null ? ug : cg(typeof t == "function" ? t : Zs(t)))
}
var lg = Array.prototype.filter;

function dg() {
    return Array.from(this.children)
}

function hg(t) {
    return function() {
        return lg.call(this.children, t)
    }
}

function pg(t) {
    return this.selectAll(t == null ? dg : hg(typeof t == "function" ? t : Zs(t)))
}

function gg(t) {
    typeof t != "function" && (t = js(t));
    for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
        for (var a = n[i], o = a.length, f = r[i] = [], c, s = 0; s < o; ++s)(c = a[s]) && t.call(c, c.__data__, s, a) && f.push(c);
    return new Lt(r, this._parents)
}

function Ks(t) {
    return new Array(t.length)
}

function mg() {
    return new Lt(this._enter || this._groups.map(Ks), this._parents)
}

function Li(t, n) {
    this.ownerDocument = t.ownerDocument, this.namespaceURI = t.namespaceURI, this._next = null, this._parent = t, this.__data__ = n
}
Li.prototype = {
    constructor: Li,
    appendChild: function(t) {
        return this._parent.insertBefore(t, this._next)
    },
    insertBefore: function(t, n) {
        return this._parent.insertBefore(t, n)
    },
    querySelector: function(t) {
        return this._parent.querySelector(t)
    },
    querySelectorAll: function(t) {
        return this._parent.querySelectorAll(t)
    }
};

function bg(t) {
    return function() {
        return t
    }
}

function yg(t, n, e, r, i, a) {
    for (var o = 0, f, c = n.length, s = a.length; o < s; ++o)(f = n[o]) ? (f.__data__ = a[o], r[o] = f) : e[o] = new Li(t, a[o]);
    for (; o < c; ++o)(f = n[o]) && (i[o] = f)
}

function wg(t, n, e, r, i, a, o) {
    var f, c, s = new Map,
        u = n.length,
        d = a.length,
        l = new Array(u),
        h;
    for (f = 0; f < u; ++f)(c = n[f]) && (l[f] = h = o.call(c, c.__data__, f, n) + "", s.has(h) ? i[f] = c : s.set(h, c));
    for (f = 0; f < d; ++f) h = o.call(t, a[f], f, a) + "", (c = s.get(h)) ? (r[f] = c, c.__data__ = a[f], s.delete(h)) : e[f] = new Li(t, a[f]);
    for (f = 0; f < u; ++f)(c = n[f]) && s.get(l[f]) === c && (i[f] = c)
}

function vg(t) {
    return t.__data__
}

function xg(t, n) {
    if (!arguments.length) return Array.from(this, vg);
    var e = n ? wg : yg,
        r = this._parents,
        i = this._groups;
    typeof t != "function" && (t = bg(t));
    for (var a = i.length, o = new Array(a), f = new Array(a), c = new Array(a), s = 0; s < a; ++s) {
        var u = r[s],
            d = i[s],
            l = d.length,
            h = $g(t.call(u, u && u.__data__, s, r)),
            p = h.length,
            g = f[s] = new Array(p),
            m = o[s] = new Array(p),
            w = c[s] = new Array(l);
        e(u, d, g, m, w, h, n);
        for (var y = 0, v = 0, b, x; y < p; ++y)
            if (b = g[y]) {
                for (y >= v && (v = y + 1); !(x = m[v]) && ++v < p;);
                b._next = x || null
            }
    }
    return o = new Lt(o, r), o._enter = f, o._exit = c, o
}

function $g(t) {
    return typeof t == "object" && "length" in t ? t : Array.from(t)
}

function Mg() {
    return new Lt(this._exit || this._groups.map(Ks), this._parents)
}

function Tg(t, n, e) {
    var r = this.enter(),
        i = this,
        a = this.exit();
    return typeof t == "function" ? (r = t(r), r && (r = r.selection())) : r = r.append(t + ""), n != null && (i = n(i), i && (i = i.selection())), e == null ? a.remove() : e(a), r && i ? r.merge(i).order() : i
}

function _g(t) {
    for (var n = t.selection ? t.selection() : t, e = this._groups, r = n._groups, i = e.length, a = r.length, o = Math.min(i, a), f = new Array(i), c = 0; c < o; ++c)
        for (var s = e[c], u = r[c], d = s.length, l = f[c] = new Array(d), h, p = 0; p < d; ++p)(h = s[p] || u[p]) && (l[p] = h);
    for (; c < i; ++c) f[c] = e[c];
    return new Lt(f, this._parents)
}

function Sg() {
    for (var t = this._groups, n = -1, e = t.length; ++n < e;)
        for (var r = t[n], i = r.length - 1, a = r[i], o; --i >= 0;)(o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
    return this
}

function Ag(t) {
    t || (t = Cg);

    function n(d, l) {
        return d && l ? t(d.__data__, l.__data__) : !d - !l
    }
    for (var e = this._groups, r = e.length, i = new Array(r), a = 0; a < r; ++a) {
        for (var o = e[a], f = o.length, c = i[a] = new Array(f), s, u = 0; u < f; ++u)(s = o[u]) && (c[u] = s);
        c.sort(n)
    }
    return new Lt(i, this._parents).order()
}

function Cg(t, n) {
    return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN
}

function Eg() {
    var t = arguments[0];
    return arguments[0] = this, t.apply(null, arguments), this
}

function Ng() {
    return Array.from(this)
}

function kg() {
    for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
        for (var r = t[n], i = 0, a = r.length; i < a; ++i) {
            var o = r[i];
            if (o) return o
        }
    return null
}

function Ig() {
    let t = 0;
    for (const n of this) ++t;
    return t
}

function Dg() {
    return !this.node()
}

function Lg(t) {
    for (var n = this._groups, e = 0, r = n.length; e < r; ++e)
        for (var i = n[e], a = 0, o = i.length, f; a < o; ++a)(f = i[a]) && t.call(f, f.__data__, a, i);
    return this
}

function Rg(t) {
    return function() {
        this.removeAttribute(t)
    }
}

function Fg(t) {
    return function() {
        this.removeAttributeNS(t.space, t.local)
    }
}

function Og(t, n) {
    return function() {
        this.setAttribute(t, n)
    }
}

function Pg(t, n) {
    return function() {
        this.setAttributeNS(t.space, t.local, n)
    }
}

function Ug(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        e == null ? this.removeAttribute(t) : this.setAttribute(t, e)
    }
}

function zg(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        e == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, e)
    }
}

function qg(t, n) {
    var e = ua(t);
    if (arguments.length < 2) {
        var r = this.node();
        return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e)
    }
    return this.each((n == null ? e.local ? Fg : Rg : typeof n == "function" ? e.local ? zg : Ug : e.local ? Pg : Og)(e, n))
}

function Qs(t) {
    return t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView
}

function Wg(t) {
    return function() {
        this.style.removeProperty(t)
    }
}

function Hg(t, n, e) {
    return function() {
        this.style.setProperty(t, n, e)
    }
}

function Bg(t, n, e) {
    return function() {
        var r = n.apply(this, arguments);
        r == null ? this.style.removeProperty(t) : this.style.setProperty(t, r, e)
    }
}

function Yg(t, n, e) {
    return arguments.length > 1 ? this.each((n == null ? Wg : typeof n == "function" ? Bg : Hg)(t, n, e ? ? "")) : Ne(this.node(), t)
}

function Ne(t, n) {
    return t.style.getPropertyValue(n) || Qs(t).getComputedStyle(t, null).getPropertyValue(n)
}

function Vg(t) {
    return function() {
        delete this[t]
    }
}

function Gg(t, n) {
    return function() {
        this[t] = n
    }
}

function Xg(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        e == null ? delete this[t] : this[t] = e
    }
}

function jg(t, n) {
    return arguments.length > 1 ? this.each((n == null ? Vg : typeof n == "function" ? Xg : Gg)(t, n)) : this.node()[t]
}

function Js(t) {
    return t.trim().split(/^|\s+/)
}

function If(t) {
    return t.classList || new tl(t)
}

function tl(t) {
    this._node = t, this._names = Js(t.getAttribute("class") || "")
}
tl.prototype = {
    add: function(t) {
        var n = this._names.indexOf(t);
        n < 0 && (this._names.push(t), this._node.setAttribute("class", this._names.join(" ")))
    },
    remove: function(t) {
        var n = this._names.indexOf(t);
        n >= 0 && (this._names.splice(n, 1), this._node.setAttribute("class", this._names.join(" ")))
    },
    contains: function(t) {
        return this._names.indexOf(t) >= 0
    }
};

function nl(t, n) {
    for (var e = If(t), r = -1, i = n.length; ++r < i;) e.add(n[r])
}

function el(t, n) {
    for (var e = If(t), r = -1, i = n.length; ++r < i;) e.remove(n[r])
}

function Zg(t) {
    return function() {
        nl(this, t)
    }
}

function Kg(t) {
    return function() {
        el(this, t)
    }
}

function Qg(t, n) {
    return function() {
        (n.apply(this, arguments) ? nl : el)(this, t)
    }
}

function Jg(t, n) {
    var e = Js(t + "");
    if (arguments.length < 2) {
        for (var r = If(this.node()), i = -1, a = e.length; ++i < a;)
            if (!r.contains(e[i])) return !1;
        return !0
    }
    return this.each((typeof n == "function" ? Qg : n ? Zg : Kg)(e, n))
}

function tm() {
    this.textContent = ""
}

function nm(t) {
    return function() {
        this.textContent = t
    }
}

function em(t) {
    return function() {
        var n = t.apply(this, arguments);
        this.textContent = n ? ? ""
    }
}

function rm(t) {
    return arguments.length ? this.each(t == null ? tm : (typeof t == "function" ? em : nm)(t)) : this.node().textContent
}

function im() {
    this.innerHTML = ""
}

function am(t) {
    return function() {
        this.innerHTML = t
    }
}

function om(t) {
    return function() {
        var n = t.apply(this, arguments);
        this.innerHTML = n ? ? ""
    }
}

function fm(t) {
    return arguments.length ? this.each(t == null ? im : (typeof t == "function" ? om : am)(t)) : this.node().innerHTML
}

function cm() {
    this.nextSibling && this.parentNode.appendChild(this)
}

function um() {
    return this.each(cm)
}

function sm() {
    this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild)
}

function lm() {
    return this.each(sm)
}

function dm(t) {
    var n = typeof t == "function" ? t : sa(t);
    return this.select(function() {
        return this.appendChild(n.apply(this, arguments))
    })
}

function hm() {
    return null
}

function pm(t, n) {
    var e = typeof t == "function" ? t : sa(t),
        r = n == null ? hm : typeof n == "function" ? n : kf(n);
    return this.select(function() {
        return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null)
    })
}

function gm() {
    var t = this.parentNode;
    t && t.removeChild(this)
}

function mm() {
    return this.each(gm)
}

function bm() {
    var t = this.cloneNode(!1),
        n = this.parentNode;
    return n ? n.insertBefore(t, this.nextSibling) : t
}

function ym() {
    var t = this.cloneNode(!0),
        n = this.parentNode;
    return n ? n.insertBefore(t, this.nextSibling) : t
}

function wm(t) {
    return this.select(t ? ym : bm)
}

function vm(t) {
    return arguments.length ? this.property("__data__", t) : this.node().__data__
}

function xm(t) {
    return function(n) {
        t.call(this, n, this.__data__)
    }
}

function $m(t) {
    return t.trim().split(/^|\s+/).map(function(n) {
        var e = "",
            r = n.indexOf(".");
        return r >= 0 && (e = n.slice(r + 1), n = n.slice(0, r)), {
            type: n,
            name: e
        }
    })
}

function Mm(t) {
    return function() {
        var n = this.__on;
        if (n) {
            for (var e = 0, r = -1, i = n.length, a; e < i; ++e) a = n[e], (!t.type || a.type === t.type) && a.name === t.name ? this.removeEventListener(a.type, a.listener, a.options) : n[++r] = a;
            ++r ? n.length = r : delete this.__on
        }
    }
}

function Tm(t, n, e) {
    return function() {
        var r = this.__on,
            i, a = xm(n);
        if (r) {
            for (var o = 0, f = r.length; o < f; ++o)
                if ((i = r[o]).type === t.type && i.name === t.name) {
                    this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = e), i.value = n;
                    return
                }
        }
        this.addEventListener(t.type, a, e), i = {
            type: t.type,
            name: t.name,
            value: n,
            listener: a,
            options: e
        }, r ? r.push(i) : this.__on = [i]
    }
}

function _m(t, n, e) {
    var r = $m(t + ""),
        i, a = r.length,
        o;
    if (arguments.length < 2) {
        var f = this.node().__on;
        if (f) {
            for (var c = 0, s = f.length, u; c < s; ++c)
                for (i = 0, u = f[c]; i < a; ++i)
                    if ((o = r[i]).type === u.type && o.name === u.name) return u.value
        }
        return
    }
    for (f = n ? Tm : Mm, i = 0; i < a; ++i) this.each(f(r[i], n, e));
    return this
}

function rl(t, n, e) {
    var r = Qs(t),
        i = r.CustomEvent;
    typeof i == "function" ? i = new i(n, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(n, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(n, !1, !1)), t.dispatchEvent(i)
}

function Sm(t, n) {
    return function() {
        return rl(this, t, n)
    }
}

function Am(t, n) {
    return function() {
        return rl(this, t, n.apply(this, arguments))
    }
}

function Cm(t, n) {
    return this.each((typeof n == "function" ? Am : Sm)(t, n))
}

function* Em() {
    for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
        for (var r = t[n], i = 0, a = r.length, o; i < a; ++i)(o = r[i]) && (yield o)
}
var il = [null];

function Lt(t, n) {
    this._groups = t, this._parents = n
}

function Fr() {
    return new Lt([
        [document.documentElement]
    ], il)
}

function Nm() {
    return this
}
Lt.prototype = Fr.prototype = {
    constructor: Lt,
    select: eg,
    selectAll: og,
    selectChild: sg,
    selectChildren: pg,
    filter: gg,
    data: xg,
    enter: mg,
    exit: Mg,
    join: Tg,
    merge: _g,
    selection: Nm,
    order: Sg,
    sort: Ag,
    call: Eg,
    nodes: Ng,
    node: kg,
    size: Ig,
    empty: Dg,
    each: Lg,
    attr: qg,
    style: Yg,
    property: jg,
    classed: Jg,
    text: rm,
    html: fm,
    raise: um,
    lower: lm,
    append: dm,
    insert: pm,
    remove: mm,
    clone: wm,
    datum: vm,
    on: _m,
    dispatch: Cm,
    [Symbol.iterator]: Em
};

function Zn(t) {
    return typeof t == "string" ? new Lt([
        [document.querySelector(t)]
    ], [document.documentElement]) : new Lt([
        [t]
    ], il)
}

function km(t) {
    let n;
    for (; n = t.sourceEvent;) t = n;
    return t
}

function Im(t, n) {
    if (t = km(t), n === void 0 && (n = t.currentTarget), n) {
        var e = n.ownerSVGElement || n;
        if (e.createSVGPoint) {
            var r = e.createSVGPoint();
            return r.x = t.clientX, r.y = t.clientY, r = r.matrixTransform(n.getScreenCTM().inverse()), [r.x, r.y]
        }
        if (n.getBoundingClientRect) {
            var i = n.getBoundingClientRect();
            return [t.clientX - i.left - n.clientLeft, t.clientY - i.top - n.clientTop]
        }
    }
    return [t.pageX, t.pageY]
}

function Ve(t, n, e) {
    t.prototype = n.prototype = e, e.constructor = t
}

function Or(t, n) {
    var e = Object.create(t.prototype);
    for (var r in n) e[r] = n[r];
    return e
}

function Wn() {}
var ee = .7,
    ke = 1 / ee,
    Se = "\\s*([+-]?\\d+)\\s*",
    xr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
    on = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
    Dm = /^#([0-9a-f]{3,8})$/,
    Lm = new RegExp(`^rgb\\(${Se},${Se},${Se}\\)$`),
    Rm = new RegExp(`^rgb\\(${on},${on},${on}\\)$`),
    Fm = new RegExp(`^rgba\\(${Se},${Se},${Se},${xr}\\)$`),
    Om = new RegExp(`^rgba\\(${on},${on},${on},${xr}\\)$`),
    Pm = new RegExp(`^hsl\\(${xr},${on},${on}\\)$`),
    Um = new RegExp(`^hsla\\(${xr},${on},${on},${xr}\\)$`),
    Oc = {
        aliceblue: 15792383,
        antiquewhite: 16444375,
        aqua: 65535,
        aquamarine: 8388564,
        azure: 15794175,
        beige: 16119260,
        bisque: 16770244,
        black: 0,
        blanchedalmond: 16772045,
        blue: 255,
        blueviolet: 9055202,
        brown: 10824234,
        burlywood: 14596231,
        cadetblue: 6266528,
        chartreuse: 8388352,
        chocolate: 13789470,
        coral: 16744272,
        cornflowerblue: 6591981,
        cornsilk: 16775388,
        crimson: 14423100,
        cyan: 65535,
        darkblue: 139,
        darkcyan: 35723,
        darkgoldenrod: 12092939,
        darkgray: 11119017,
        darkgreen: 25600,
        darkgrey: 11119017,
        darkkhaki: 12433259,
        darkmagenta: 9109643,
        darkolivegreen: 5597999,
        darkorange: 16747520,
        darkorchid: 10040012,
        darkred: 9109504,
        darksalmon: 15308410,
        darkseagreen: 9419919,
        darkslateblue: 4734347,
        darkslategray: 3100495,
        darkslategrey: 3100495,
        darkturquoise: 52945,
        darkviolet: 9699539,
        deeppink: 16716947,
        deepskyblue: 49151,
        dimgray: 6908265,
        dimgrey: 6908265,
        dodgerblue: 2003199,
        firebrick: 11674146,
        floralwhite: 16775920,
        forestgreen: 2263842,
        fuchsia: 16711935,
        gainsboro: 14474460,
        ghostwhite: 16316671,
        gold: 16766720,
        goldenrod: 14329120,
        gray: 8421504,
        green: 32768,
        greenyellow: 11403055,
        grey: 8421504,
        honeydew: 15794160,
        hotpink: 16738740,
        indianred: 13458524,
        indigo: 4915330,
        ivory: 16777200,
        khaki: 15787660,
        lavender: 15132410,
        lavenderblush: 16773365,
        lawngreen: 8190976,
        lemonchiffon: 16775885,
        lightblue: 11393254,
        lightcoral: 15761536,
        lightcyan: 14745599,
        lightgoldenrodyellow: 16448210,
        lightgray: 13882323,
        lightgreen: 9498256,
        lightgrey: 13882323,
        lightpink: 16758465,
        lightsalmon: 16752762,
        lightseagreen: 2142890,
        lightskyblue: 8900346,
        lightslategray: 7833753,
        lightslategrey: 7833753,
        lightsteelblue: 11584734,
        lightyellow: 16777184,
        lime: 65280,
        limegreen: 3329330,
        linen: 16445670,
        magenta: 16711935,
        maroon: 8388608,
        mediumaquamarine: 6737322,
        mediumblue: 205,
        mediumorchid: 12211667,
        mediumpurple: 9662683,
        mediumseagreen: 3978097,
        mediumslateblue: 8087790,
        mediumspringgreen: 64154,
        mediumturquoise: 4772300,
        mediumvioletred: 13047173,
        midnightblue: 1644912,
        mintcream: 16121850,
        mistyrose: 16770273,
        moccasin: 16770229,
        navajowhite: 16768685,
        navy: 128,
        oldlace: 16643558,
        olive: 8421376,
        olivedrab: 7048739,
        orange: 16753920,
        orangered: 16729344,
        orchid: 14315734,
        palegoldenrod: 15657130,
        palegreen: 10025880,
        paleturquoise: 11529966,
        palevioletred: 14381203,
        papayawhip: 16773077,
        peachpuff: 16767673,
        peru: 13468991,
        pink: 16761035,
        plum: 14524637,
        powderblue: 11591910,
        purple: 8388736,
        rebeccapurple: 6697881,
        red: 16711680,
        rosybrown: 12357519,
        royalblue: 4286945,
        saddlebrown: 9127187,
        salmon: 16416882,
        sandybrown: 16032864,
        seagreen: 3050327,
        seashell: 16774638,
        sienna: 10506797,
        silver: 12632256,
        skyblue: 8900331,
        slateblue: 6970061,
        slategray: 7372944,
        slategrey: 7372944,
        snow: 16775930,
        springgreen: 65407,
        steelblue: 4620980,
        tan: 13808780,
        teal: 32896,
        thistle: 14204888,
        tomato: 16737095,
        turquoise: 4251856,
        violet: 15631086,
        wheat: 16113331,
        white: 16777215,
        whitesmoke: 16119285,
        yellow: 16776960,
        yellowgreen: 10145074
    };
Ve(Wn, re, {
    copy(t) {
        return Object.assign(new this.constructor, this, t)
    },
    displayable() {
        return this.rgb().displayable()
    },
    hex: Pc,
    formatHex: Pc,
    formatHex8: zm,
    formatHsl: qm,
    formatRgb: Uc,
    toString: Uc
});

function Pc() {
    return this.rgb().formatHex()
}

function zm() {
    return this.rgb().formatHex8()
}

function qm() {
    return al(this).formatHsl()
}

function Uc() {
    return this.rgb().formatRgb()
}

function re(t) {
    var n, e;
    return t = (t + "").trim().toLowerCase(), (n = Dm.exec(t)) ? (e = n[1].length, n = parseInt(n[1], 16), e === 6 ? zc(n) : e === 3 ? new yt(n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, (n & 15) << 4 | n & 15, 1) : e === 8 ? ei(n >> 24 & 255, n >> 16 & 255, n >> 8 & 255, (n & 255) / 255) : e === 4 ? ei(n >> 12 & 15 | n >> 8 & 240, n >> 8 & 15 | n >> 4 & 240, n >> 4 & 15 | n & 240, ((n & 15) << 4 | n & 15) / 255) : null) : (n = Lm.exec(t)) ? new yt(n[1], n[2], n[3], 1) : (n = Rm.exec(t)) ? new yt(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, 1) : (n = Fm.exec(t)) ? ei(n[1], n[2], n[3], n[4]) : (n = Om.exec(t)) ? ei(n[1] * 255 / 100, n[2] * 255 / 100, n[3] * 255 / 100, n[4]) : (n = Pm.exec(t)) ? Hc(n[1], n[2] / 100, n[3] / 100, 1) : (n = Um.exec(t)) ? Hc(n[1], n[2] / 100, n[3] / 100, n[4]) : Oc.hasOwnProperty(t) ? zc(Oc[t]) : t === "transparent" ? new yt(NaN, NaN, NaN, 0) : null
}

function zc(t) {
    return new yt(t >> 16 & 255, t >> 8 & 255, t & 255, 1)
}

function ei(t, n, e, r) {
    return r <= 0 && (t = n = e = NaN), new yt(t, n, e, r)
}

function Df(t) {
    return t instanceof Wn || (t = re(t)), t ? (t = t.rgb(), new yt(t.r, t.g, t.b, t.opacity)) : new yt
}

function Un(t, n, e, r) {
    return arguments.length === 1 ? Df(t) : new yt(t, n, e, r ? ? 1)
}

function yt(t, n, e, r) {
    this.r = +t, this.g = +n, this.b = +e, this.opacity = +r
}
Ve(yt, Un, Or(Wn, {
    brighter(t) {
        return t = t == null ? ke : Math.pow(ke, t), new yt(this.r * t, this.g * t, this.b * t, this.opacity)
    },
    darker(t) {
        return t = t == null ? ee : Math.pow(ee, t), new yt(this.r * t, this.g * t, this.b * t, this.opacity)
    },
    rgb() {
        return this
    },
    clamp() {
        return new yt(Kn(this.r), Kn(this.g), Kn(this.b), Ri(this.opacity))
    },
    displayable() {
        return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1
    },
    hex: qc,
    formatHex: qc,
    formatHex8: Wm,
    formatRgb: Wc,
    toString: Wc
}));

function qc() {
    return `#${jn(this.r)}${jn(this.g)}${jn(this.b)}`
}

function Wm() {
    return `#${jn(this.r)}${jn(this.g)}${jn(this.b)}${jn((isNaN(this.opacity)?1:this.opacity)*255)}`
}

function Wc() {
    const t = Ri(this.opacity);
    return `${t===1?"rgb(":"rgba("}${Kn(this.r)}, ${Kn(this.g)}, ${Kn(this.b)}${t===1?")":`, ${t})`}`
}

function Ri(t) {
    return isNaN(t) ? 1 : Math.max(0, Math.min(1, t))
}

function Kn(t) {
    return Math.max(0, Math.min(255, Math.round(t) || 0))
}

function jn(t) {
    return t = Kn(t), (t < 16 ? "0" : "") + t.toString(16)
}

function Hc(t, n, e, r) {
    return r <= 0 ? t = n = e = NaN : e <= 0 || e >= 1 ? t = n = NaN : n <= 0 && (t = NaN), new Vt(t, n, e, r)
}

function al(t) {
    if (t instanceof Vt) return new Vt(t.h, t.s, t.l, t.opacity);
    if (t instanceof Wn || (t = re(t)), !t) return new Vt;
    if (t instanceof Vt) return t;
    t = t.rgb();
    var n = t.r / 255,
        e = t.g / 255,
        r = t.b / 255,
        i = Math.min(n, e, r),
        a = Math.max(n, e, r),
        o = NaN,
        f = a - i,
        c = (a + i) / 2;
    return f ? (n === a ? o = (e - r) / f + (e < r) * 6 : e === a ? o = (r - n) / f + 2 : o = (n - e) / f + 4, f /= c < .5 ? a + i : 2 - a - i, o *= 60) : f = c > 0 && c < 1 ? 0 : o, new Vt(o, f, c, t.opacity)
}

function Io(t, n, e, r) {
    return arguments.length === 1 ? al(t) : new Vt(t, n, e, r ? ? 1)
}

function Vt(t, n, e, r) {
    this.h = +t, this.s = +n, this.l = +e, this.opacity = +r
}
Ve(Vt, Io, Or(Wn, {
    brighter(t) {
        return t = t == null ? ke : Math.pow(ke, t), new Vt(this.h, this.s, this.l * t, this.opacity)
    },
    darker(t) {
        return t = t == null ? ee : Math.pow(ee, t), new Vt(this.h, this.s, this.l * t, this.opacity)
    },
    rgb() {
        var t = this.h % 360 + (this.h < 0) * 360,
            n = isNaN(t) || isNaN(this.s) ? 0 : this.s,
            e = this.l,
            r = e + (e < .5 ? e : 1 - e) * n,
            i = 2 * e - r;
        return new yt(za(t >= 240 ? t - 240 : t + 120, i, r), za(t, i, r), za(t < 120 ? t + 240 : t - 120, i, r), this.opacity)
    },
    clamp() {
        return new Vt(Bc(this.h), ri(this.s), ri(this.l), Ri(this.opacity))
    },
    displayable() {
        return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1
    },
    formatHsl() {
        const t = Ri(this.opacity);
        return `${t===1?"hsl(":"hsla("}${Bc(this.h)}, ${ri(this.s)*100}%, ${ri(this.l)*100}%${t===1?")":`, ${t})`}`
    }
}));

function Bc(t) {
    return t = (t || 0) % 360, t < 0 ? t + 360 : t
}

function ri(t) {
    return Math.max(0, Math.min(1, t || 0))
}

function za(t, n, e) {
    return (t < 60 ? n + (e - n) * t / 60 : t < 180 ? e : t < 240 ? n + (e - n) * (240 - t) / 60 : n) * 255
}
const ol = Math.PI / 180,
    fl = 180 / Math.PI,
    Fi = 18,
    cl = .96422,
    ul = 1,
    sl = .82521,
    ll = 4 / 29,
    Ae = 6 / 29,
    dl = 3 * Ae * Ae,
    Hm = Ae * Ae * Ae;

function hl(t) {
    if (t instanceof fn) return new fn(t.l, t.a, t.b, t.opacity);
    if (t instanceof vn) return pl(t);
    t instanceof yt || (t = Df(t));
    var n = Ba(t.r),
        e = Ba(t.g),
        r = Ba(t.b),
        i = qa((.2225045 * n + .7168786 * e + .0606169 * r) / ul),
        a, o;
    return n === e && e === r ? a = o = i : (a = qa((.4360747 * n + .3850649 * e + .1430804 * r) / cl), o = qa((.0139322 * n + .0971045 * e + .7141733 * r) / sl)), new fn(116 * i - 16, 500 * (a - i), 200 * (i - o), t.opacity)
}

function Do(t, n, e, r) {
    return arguments.length === 1 ? hl(t) : new fn(t, n, e, r ? ? 1)
}

function fn(t, n, e, r) {
    this.l = +t, this.a = +n, this.b = +e, this.opacity = +r
}
Ve(fn, Do, Or(Wn, {
    brighter(t) {
        return new fn(this.l + Fi * (t ? ? 1), this.a, this.b, this.opacity)
    },
    darker(t) {
        return new fn(this.l - Fi * (t ? ? 1), this.a, this.b, this.opacity)
    },
    rgb() {
        var t = (this.l + 16) / 116,
            n = isNaN(this.a) ? t : t + this.a / 500,
            e = isNaN(this.b) ? t : t - this.b / 200;
        return n = cl * Wa(n), t = ul * Wa(t), e = sl * Wa(e), new yt(Ha(3.1338561 * n - 1.6168667 * t - .4906146 * e), Ha(-.9787684 * n + 1.9161415 * t + .033454 * e), Ha(.0719453 * n - .2289914 * t + 1.4052427 * e), this.opacity)
    }
}));

function qa(t) {
    return t > Hm ? Math.pow(t, 1 / 3) : t / dl + ll
}

function Wa(t) {
    return t > Ae ? t * t * t : dl * (t - ll)
}

function Ha(t) {
    return 255 * (t <= .0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - .055)
}

function Ba(t) {
    return (t /= 255) <= .04045 ? t / 12.92 : Math.pow((t + .055) / 1.055, 2.4)
}

function Bm(t) {
    if (t instanceof vn) return new vn(t.h, t.c, t.l, t.opacity);
    if (t instanceof fn || (t = hl(t)), t.a === 0 && t.b === 0) return new vn(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
    var n = Math.atan2(t.b, t.a) * fl;
    return new vn(n < 0 ? n + 360 : n, Math.sqrt(t.a * t.a + t.b * t.b), t.l, t.opacity)
}

function Lo(t, n, e, r) {
    return arguments.length === 1 ? Bm(t) : new vn(t, n, e, r ? ? 1)
}

function vn(t, n, e, r) {
    this.h = +t, this.c = +n, this.l = +e, this.opacity = +r
}

function pl(t) {
    if (isNaN(t.h)) return new fn(t.l, 0, 0, t.opacity);
    var n = t.h * ol;
    return new fn(t.l, Math.cos(n) * t.c, Math.sin(n) * t.c, t.opacity)
}
Ve(vn, Lo, Or(Wn, {
    brighter(t) {
        return new vn(this.h, this.c, this.l + Fi * (t ? ? 1), this.opacity)
    },
    darker(t) {
        return new vn(this.h, this.c, this.l - Fi * (t ? ? 1), this.opacity)
    },
    rgb() {
        return pl(this).rgb()
    }
}));
var gl = -.14861,
    Lf = 1.78277,
    Rf = -.29227,
    la = -.90649,
    $r = 1.97294,
    Yc = $r * la,
    Vc = $r * Lf,
    Gc = Lf * Rf - la * gl;

function Ym(t) {
    if (t instanceof Qn) return new Qn(t.h, t.s, t.l, t.opacity);
    t instanceof yt || (t = Df(t));
    var n = t.r / 255,
        e = t.g / 255,
        r = t.b / 255,
        i = (Gc * r + Yc * n - Vc * e) / (Gc + Yc - Vc),
        a = r - i,
        o = ($r * (e - i) - Rf * a) / la,
        f = Math.sqrt(o * o + a * a) / ($r * i * (1 - i)),
        c = f ? Math.atan2(o, a) * fl - 120 : NaN;
    return new Qn(c < 0 ? c + 360 : c, f, i, t.opacity)
}

function cn(t, n, e, r) {
    return arguments.length === 1 ? Ym(t) : new Qn(t, n, e, r ? ? 1)
}

function Qn(t, n, e, r) {
    this.h = +t, this.s = +n, this.l = +e, this.opacity = +r
}
Ve(Qn, cn, Or(Wn, {
    brighter(t) {
        return t = t == null ? ke : Math.pow(ke, t), new Qn(this.h, this.s, this.l * t, this.opacity)
    },
    darker(t) {
        return t = t == null ? ee : Math.pow(ee, t), new Qn(this.h, this.s, this.l * t, this.opacity)
    },
    rgb() {
        var t = isNaN(this.h) ? 0 : (this.h + 120) * ol,
            n = +this.l,
            e = isNaN(this.s) ? 0 : this.s * n * (1 - n),
            r = Math.cos(t),
            i = Math.sin(t);
        return new yt(255 * (n + e * (gl * r + Lf * i)), 255 * (n + e * (Rf * r + la * i)), 255 * (n + e * ($r * r)), this.opacity)
    }
}));

function Vm(t, n, e, r, i) {
    var a = t * t,
        o = a * t;
    return ((1 - 3 * t + 3 * a - o) * n + (4 - 6 * a + 3 * o) * e + (1 + 3 * t + 3 * a - 3 * o) * r + o * i) / 6
}

function Gm(t) {
    var n = t.length - 1;
    return function(e) {
        var r = e <= 0 ? e = 0 : e >= 1 ? (e = 1, n - 1) : Math.floor(e * n),
            i = t[r],
            a = t[r + 1],
            o = r > 0 ? t[r - 1] : 2 * i - a,
            f = r < n - 1 ? t[r + 2] : 2 * a - i;
        return Vm((e - r / n) * n, o, i, a, f)
    }
}
const da = t => () => t;

function ml(t, n) {
    return function(e) {
        return t + e * n
    }
}

function Xm(t, n, e) {
    return t = Math.pow(t, e), n = Math.pow(n, e) - t, e = 1 / e,
        function(r) {
            return Math.pow(t + r * n, e)
        }
}

function Ff(t, n) {
    var e = n - t;
    return e ? ml(t, e > 180 || e < -180 ? e - 360 * Math.round(e / 360) : e) : da(isNaN(t) ? n : t)
}

function jm(t) {
    return (t = +t) == 1 ? Mt : function(n, e) {
        return e - n ? Xm(n, e, t) : da(isNaN(n) ? e : n)
    }
}

function Mt(t, n) {
    var e = n - t;
    return e ? ml(t, e) : da(isNaN(t) ? n : t)
}
const ie = function t(n) {
    var e = jm(n);

    function r(i, a) {
        var o = e((i = Un(i)).r, (a = Un(a)).r),
            f = e(i.g, a.g),
            c = e(i.b, a.b),
            s = Mt(i.opacity, a.opacity);
        return function(u) {
            return i.r = o(u), i.g = f(u), i.b = c(u), i.opacity = s(u), i + ""
        }
    }
    return r.gamma = t, r
}(1);

function Zm(t) {
    return function(n) {
        var e = n.length,
            r = new Array(e),
            i = new Array(e),
            a = new Array(e),
            o, f;
        for (o = 0; o < e; ++o) f = Un(n[o]), r[o] = f.r || 0, i[o] = f.g || 0, a[o] = f.b || 0;
        return r = t(r), i = t(i), a = t(a), f.opacity = 1,
            function(c) {
                return f.r = r(c), f.g = i(c), f.b = a(c), f + ""
            }
    }
}
var Km = Zm(Gm);

function Qm(t, n) {
    n || (n = []);
    var e = t ? Math.min(n.length, t.length) : 0,
        r = n.slice(),
        i;
    return function(a) {
        for (i = 0; i < e; ++i) r[i] = t[i] * (1 - a) + n[i] * a;
        return r
    }
}

function Jm(t) {
    return ArrayBuffer.isView(t) && !(t instanceof DataView)
}

function tb(t, n) {
    var e = n ? n.length : 0,
        r = t ? Math.min(e, t.length) : 0,
        i = new Array(r),
        a = new Array(e),
        o;
    for (o = 0; o < r; ++o) i[o] = Pr(t[o], n[o]);
    for (; o < e; ++o) a[o] = n[o];
    return function(f) {
        for (o = 0; o < r; ++o) a[o] = i[o](f);
        return a
    }
}

function nb(t, n) {
    var e = new Date;
    return t = +t, n = +n,
        function(r) {
            return e.setTime(t * (1 - r) + n * r), e
        }
}

function xt(t, n) {
    return t = +t, n = +n,
        function(e) {
            return t * (1 - e) + n * e
        }
}

function eb(t, n) {
    var e = {},
        r = {},
        i;
    (t === null || typeof t != "object") && (t = {}), (n === null || typeof n != "object") && (n = {});
    for (i in n) i in t ? e[i] = Pr(t[i], n[i]) : r[i] = n[i];
    return function(a) {
        for (i in e) r[i] = e[i](a);
        return r
    }
}
var Ro = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
    Ya = new RegExp(Ro.source, "g");

function rb(t) {
    return function() {
        return t
    }
}

function ib(t) {
    return function(n) {
        return t(n) + ""
    }
}

function bl(t, n) {
    var e = Ro.lastIndex = Ya.lastIndex = 0,
        r, i, a, o = -1,
        f = [],
        c = [];
    for (t = t + "", n = n + "";
        (r = Ro.exec(t)) && (i = Ya.exec(n));)(a = i.index) > e && (a = n.slice(e, a), f[o] ? f[o] += a : f[++o] = a), (r = r[0]) === (i = i[0]) ? f[o] ? f[o] += i : f[++o] = i : (f[++o] = null, c.push({
        i: o,
        x: xt(r, i)
    })), e = Ya.lastIndex;
    return e < n.length && (a = n.slice(e), f[o] ? f[o] += a : f[++o] = a), f.length < 2 ? c[0] ? ib(c[0].x) : rb(n) : (n = c.length, function(s) {
        for (var u = 0, d; u < n; ++u) f[(d = c[u]).i] = d.x(s);
        return f.join("")
    })
}

function Pr(t, n) {
    var e = typeof n,
        r;
    return n == null || e === "boolean" ? da(n) : (e === "number" ? xt : e === "string" ? (r = re(n)) ? (n = r, ie) : bl : n instanceof re ? ie : n instanceof Date ? nb : Jm(n) ? Qm : Array.isArray(n) ? tb : typeof n.valueOf != "function" && typeof n.toString != "function" || isNaN(n) ? eb : xt)(t, n)
}

function Of(t, n) {
    return t = +t, n = +n,
        function(e) {
            return Math.round(t * (1 - e) + n * e)
        }
}
var Xc = 180 / Math.PI,
    Fo = {
        translateX: 0,
        translateY: 0,
        rotate: 0,
        skewX: 0,
        scaleX: 1,
        scaleY: 1
    };

function yl(t, n, e, r, i, a) {
    var o, f, c;
    return (o = Math.sqrt(t * t + n * n)) && (t /= o, n /= o), (c = t * e + n * r) && (e -= t * c, r -= n * c), (f = Math.sqrt(e * e + r * r)) && (e /= f, r /= f, c /= f), t * r < n * e && (t = -t, n = -n, c = -c, o = -o), {
        translateX: i,
        translateY: a,
        rotate: Math.atan2(n, t) * Xc,
        skewX: Math.atan(c) * Xc,
        scaleX: o,
        scaleY: f
    }
}
var ii;

function ab(t) {
    const n = new(typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(t + "");
    return n.isIdentity ? Fo : yl(n.a, n.b, n.c, n.d, n.e, n.f)
}

function ob(t) {
    return t == null || (ii || (ii = document.createElementNS("http://www.w3.org/2000/svg", "g")), ii.setAttribute("transform", t), !(t = ii.transform.baseVal.consolidate())) ? Fo : (t = t.matrix, yl(t.a, t.b, t.c, t.d, t.e, t.f))
}

function wl(t, n, e, r) {
    function i(s) {
        return s.length ? s.pop() + " " : ""
    }

    function a(s, u, d, l, h, p) {
        if (s !== d || u !== l) {
            var g = h.push("translate(", null, n, null, e);
            p.push({
                i: g - 4,
                x: xt(s, d)
            }, {
                i: g - 2,
                x: xt(u, l)
            })
        } else(d || l) && h.push("translate(" + d + n + l + e)
    }

    function o(s, u, d, l) {
        s !== u ? (s - u > 180 ? u += 360 : u - s > 180 && (s += 360), l.push({
            i: d.push(i(d) + "rotate(", null, r) - 2,
            x: xt(s, u)
        })) : u && d.push(i(d) + "rotate(" + u + r)
    }

    function f(s, u, d, l) {
        s !== u ? l.push({
            i: d.push(i(d) + "skewX(", null, r) - 2,
            x: xt(s, u)
        }) : u && d.push(i(d) + "skewX(" + u + r)
    }

    function c(s, u, d, l, h, p) {
        if (s !== d || u !== l) {
            var g = h.push(i(h) + "scale(", null, ",", null, ")");
            p.push({
                i: g - 4,
                x: xt(s, d)
            }, {
                i: g - 2,
                x: xt(u, l)
            })
        } else(d !== 1 || l !== 1) && h.push(i(h) + "scale(" + d + "," + l + ")")
    }
    return function(s, u) {
        var d = [],
            l = [];
        return s = t(s), u = t(u), a(s.translateX, s.translateY, u.translateX, u.translateY, d, l), o(s.rotate, u.rotate, d, l), f(s.skewX, u.skewX, d, l), c(s.scaleX, s.scaleY, u.scaleX, u.scaleY, d, l), s = u = null,
            function(h) {
                for (var p = -1, g = l.length, m; ++p < g;) d[(m = l[p]).i] = m.x(h);
                return d.join("")
            }
    }
}
var fb = wl(ab, "px, ", "px)", "deg)"),
    cb = wl(ob, ", ", ")", ")");

function ub(t) {
    return function(n, e) {
        var r = t((n = Io(n)).h, (e = Io(e)).h),
            i = Mt(n.s, e.s),
            a = Mt(n.l, e.l),
            o = Mt(n.opacity, e.opacity);
        return function(f) {
            return n.h = r(f), n.s = i(f), n.l = a(f), n.opacity = o(f), n + ""
        }
    }
}
const sb = ub(Ff);

function lb(t, n) {
    var e = Mt((t = Do(t)).l, (n = Do(n)).l),
        r = Mt(t.a, n.a),
        i = Mt(t.b, n.b),
        a = Mt(t.opacity, n.opacity);
    return function(o) {
        return t.l = e(o), t.a = r(o), t.b = i(o), t.opacity = a(o), t + ""
    }
}

function db(t) {
    return function(n, e) {
        var r = t((n = Lo(n)).h, (e = Lo(e)).h),
            i = Mt(n.c, e.c),
            a = Mt(n.l, e.l),
            o = Mt(n.opacity, e.opacity);
        return function(f) {
            return n.h = r(f), n.c = i(f), n.l = a(f), n.opacity = o(f), n + ""
        }
    }
}
const hb = db(Ff);

function vl(t) {
    return function n(e) {
        e = +e;

        function r(i, a) {
            var o = t((i = cn(i)).h, (a = cn(a)).h),
                f = Mt(i.s, a.s),
                c = Mt(i.l, a.l),
                s = Mt(i.opacity, a.opacity);
            return function(u) {
                return i.h = o(u), i.s = f(u), i.l = c(Math.pow(u, e)), i.opacity = s(u), i + ""
            }
        }
        return r.gamma = n, r
    }(1)
}
vl(Ff);
var Pf = vl(Mt);

function ha(t, n) {
    n === void 0 && (n = t, t = Pr);
    for (var e = 0, r = n.length - 1, i = n[0], a = new Array(r < 0 ? 0 : r); e < r;) a[e] = t(i, i = n[++e]);
    return function(o) {
        var f = Math.max(0, Math.min(r - 1, Math.floor(o *= r)));
        return a[f](o - f)
    }
}

function jt(t, n) {
    for (var e = new Array(n), r = 0; r < n; ++r) e[r] = t(r / (n - 1));
    return e
}
var Ie = 0,
    cr = 0,
    nr = 0,
    xl = 1e3,
    Oi, ur, Pi = 0,
    ae = 0,
    pa = 0,
    Mr = typeof performance == "object" && performance.now ? performance : Date,
    $l = typeof window == "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(t) {
        setTimeout(t, 17)
    };

function Uf() {
    return ae || ($l(pb), ae = Mr.now() + pa)
}

function pb() {
    ae = 0
}

function Ui() {
    this._call = this._time = this._next = null
}
Ui.prototype = Ml.prototype = {
    constructor: Ui,
    restart: function(t, n, e) {
        if (typeof t != "function") throw new TypeError("callback is not a function");
        e = (e == null ? Uf() : +e) + (n == null ? 0 : +n), !this._next && ur !== this && (ur ? ur._next = this : Oi = this, ur = this), this._call = t, this._time = e, Oo()
    },
    stop: function() {
        this._call && (this._call = null, this._time = 1 / 0, Oo())
    }
};

function Ml(t, n, e) {
    var r = new Ui;
    return r.restart(t, n, e), r
}

function gb() {
    Uf(), ++Ie;
    for (var t = Oi, n; t;)(n = ae - t._time) >= 0 && t._call.call(void 0, n), t = t._next;
    --Ie
}

function jc() {
    ae = (Pi = Mr.now()) + pa, Ie = cr = 0;
    try {
        gb()
    } finally {
        Ie = 0, bb(), ae = 0
    }
}

function mb() {
    var t = Mr.now(),
        n = t - Pi;
    n > xl && (pa -= n, Pi = t)
}

function bb() {
    for (var t, n = Oi, e, r = 1 / 0; n;) n._call ? (r > n._time && (r = n._time), t = n, n = n._next) : (e = n._next, n._next = null, n = t ? t._next = e : Oi = e);
    ur = t, Oo(r)
}

function Oo(t) {
    if (!Ie) {
        cr && (cr = clearTimeout(cr));
        var n = t - ae;
        n > 24 ? (t < 1 / 0 && (cr = setTimeout(jc, t - Mr.now() - pa)), nr && (nr = clearInterval(nr))) : (nr || (Pi = Mr.now(), nr = setInterval(mb, xl)), Ie = 1, $l(jc))
    }
}

function Zc(t, n, e) {
    var r = new Ui;
    return n = n == null ? 0 : +n, r.restart(i => {
        r.stop(), t(i + n)
    }, n, e), r
}
var yb = Gs("start", "end", "cancel", "interrupt"),
    wb = [],
    Tl = 0,
    Kc = 1,
    Po = 2,
    $i = 3,
    Qc = 4,
    Uo = 5,
    Mi = 6;

function ga(t, n, e, r, i, a) {
    var o = t.__transition;
    if (!o) t.__transition = {};
    else if (e in o) return;
    vb(t, e, {
        name: n,
        index: r,
        group: i,
        on: yb,
        tween: wb,
        time: a.time,
        delay: a.delay,
        duration: a.duration,
        ease: a.ease,
        timer: null,
        state: Tl
    })
}

function zf(t, n) {
    var e = Jt(t, n);
    if (e.state > Tl) throw new Error("too late; already scheduled");
    return e
}

function sn(t, n) {
    var e = Jt(t, n);
    if (e.state > $i) throw new Error("too late; already running");
    return e
}

function Jt(t, n) {
    var e = t.__transition;
    if (!e || !(e = e[n])) throw new Error("transition not found");
    return e
}

function vb(t, n, e) {
    var r = t.__transition,
        i;
    r[n] = e, e.timer = Ml(a, 0, e.time);

    function a(s) {
        e.state = Kc, e.timer.restart(o, e.delay, e.time), e.delay <= s && o(s - e.delay)
    }

    function o(s) {
        var u, d, l, h;
        if (e.state !== Kc) return c();
        for (u in r)
            if (h = r[u], h.name === e.name) {
                if (h.state === $i) return Zc(o);
                h.state === Qc ? (h.state = Mi, h.timer.stop(), h.on.call("interrupt", t, t.__data__, h.index, h.group), delete r[u]) : +u < n && (h.state = Mi, h.timer.stop(), h.on.call("cancel", t, t.__data__, h.index, h.group), delete r[u])
            }
        if (Zc(function() {
                e.state === $i && (e.state = Qc, e.timer.restart(f, e.delay, e.time), f(s))
            }), e.state = Po, e.on.call("start", t, t.__data__, e.index, e.group), e.state === Po) {
            for (e.state = $i, i = new Array(l = e.tween.length), u = 0, d = -1; u < l; ++u)(h = e.tween[u].value.call(t, t.__data__, e.index, e.group)) && (i[++d] = h);
            i.length = d + 1
        }
    }

    function f(s) {
        for (var u = s < e.duration ? e.ease.call(null, s / e.duration) : (e.timer.restart(c), e.state = Uo, 1), d = -1, l = i.length; ++d < l;) i[d].call(t, u);
        e.state === Uo && (e.on.call("end", t, t.__data__, e.index, e.group), c())
    }

    function c() {
        e.state = Mi, e.timer.stop(), delete r[n];
        for (var s in r) return;
        delete t.__transition
    }
}

function xb(t, n) {
    var e = t.__transition,
        r, i, a = !0,
        o;
    if (e) {
        n = n == null ? null : n + "";
        for (o in e) {
            if ((r = e[o]).name !== n) {
                a = !1;
                continue
            }
            i = r.state > Po && r.state < Uo, r.state = Mi, r.timer.stop(), r.on.call(i ? "interrupt" : "cancel", t, t.__data__, r.index, r.group), delete e[o]
        }
        a && delete t.__transition
    }
}

function $b(t) {
    return this.each(function() {
        xb(this, t)
    })
}

function Mb(t, n) {
    var e, r;
    return function() {
        var i = sn(this, t),
            a = i.tween;
        if (a !== e) {
            r = e = a;
            for (var o = 0, f = r.length; o < f; ++o)
                if (r[o].name === n) {
                    r = r.slice(), r.splice(o, 1);
                    break
                }
        }
        i.tween = r
    }
}

function Tb(t, n, e) {
    var r, i;
    if (typeof e != "function") throw new Error;
    return function() {
        var a = sn(this, t),
            o = a.tween;
        if (o !== r) {
            i = (r = o).slice();
            for (var f = {
                    name: n,
                    value: e
                }, c = 0, s = i.length; c < s; ++c)
                if (i[c].name === n) {
                    i[c] = f;
                    break
                }
            c === s && i.push(f)
        }
        a.tween = i
    }
}

function _b(t, n) {
    var e = this._id;
    if (t += "", arguments.length < 2) {
        for (var r = Jt(this.node(), e).tween, i = 0, a = r.length, o; i < a; ++i)
            if ((o = r[i]).name === t) return o.value;
        return null
    }
    return this.each((n == null ? Mb : Tb)(e, t, n))
}

function qf(t, n, e) {
    var r = t._id;
    return t.each(function() {
            var i = sn(this, r);
            (i.value || (i.value = {}))[n] = e.apply(this, arguments)
        }),
        function(i) {
            return Jt(i, r).value[n]
        }
}

function _l(t, n) {
    var e;
    return (typeof n == "number" ? xt : n instanceof re ? ie : (e = re(n)) ? (n = e, ie) : bl)(t, n)
}

function Sb(t) {
    return function() {
        this.removeAttribute(t)
    }
}

function Ab(t) {
    return function() {
        this.removeAttributeNS(t.space, t.local)
    }
}

function Cb(t, n, e) {
    var r, i = e + "",
        a;
    return function() {
        var o = this.getAttribute(t);
        return o === i ? null : o === r ? a : a = n(r = o, e)
    }
}

function Eb(t, n, e) {
    var r, i = e + "",
        a;
    return function() {
        var o = this.getAttributeNS(t.space, t.local);
        return o === i ? null : o === r ? a : a = n(r = o, e)
    }
}

function Nb(t, n, e) {
    var r, i, a;
    return function() {
        var o, f = e(this),
            c;
        return f == null ? void this.removeAttribute(t) : (o = this.getAttribute(t), c = f + "", o === c ? null : o === r && c === i ? a : (i = c, a = n(r = o, f)))
    }
}

function kb(t, n, e) {
    var r, i, a;
    return function() {
        var o, f = e(this),
            c;
        return f == null ? void this.removeAttributeNS(t.space, t.local) : (o = this.getAttributeNS(t.space, t.local), c = f + "", o === c ? null : o === r && c === i ? a : (i = c, a = n(r = o, f)))
    }
}

function Ib(t, n) {
    var e = ua(t),
        r = e === "transform" ? cb : _l;
    return this.attrTween(t, typeof n == "function" ? (e.local ? kb : Nb)(e, r, qf(this, "attr." + t, n)) : n == null ? (e.local ? Ab : Sb)(e) : (e.local ? Eb : Cb)(e, r, n))
}

function Db(t, n) {
    return function(e) {
        this.setAttribute(t, n.call(this, e))
    }
}

function Lb(t, n) {
    return function(e) {
        this.setAttributeNS(t.space, t.local, n.call(this, e))
    }
}

function Rb(t, n) {
    var e, r;

    function i() {
        var a = n.apply(this, arguments);
        return a !== r && (e = (r = a) && Lb(t, a)), e
    }
    return i._value = n, i
}

function Fb(t, n) {
    var e, r;

    function i() {
        var a = n.apply(this, arguments);
        return a !== r && (e = (r = a) && Db(t, a)), e
    }
    return i._value = n, i
}

function Ob(t, n) {
    var e = "attr." + t;
    if (arguments.length < 2) return (e = this.tween(e)) && e._value;
    if (n == null) return this.tween(e, null);
    if (typeof n != "function") throw new Error;
    var r = ua(t);
    return this.tween(e, (r.local ? Rb : Fb)(r, n))
}

function Pb(t, n) {
    return function() {
        zf(this, t).delay = +n.apply(this, arguments)
    }
}

function Ub(t, n) {
    return n = +n,
        function() {
            zf(this, t).delay = n
        }
}

function zb(t) {
    var n = this._id;
    return arguments.length ? this.each((typeof t == "function" ? Pb : Ub)(n, t)) : Jt(this.node(), n).delay
}

function qb(t, n) {
    return function() {
        sn(this, t).duration = +n.apply(this, arguments)
    }
}

function Wb(t, n) {
    return n = +n,
        function() {
            sn(this, t).duration = n
        }
}

function Hb(t) {
    var n = this._id;
    return arguments.length ? this.each((typeof t == "function" ? qb : Wb)(n, t)) : Jt(this.node(), n).duration
}

function Bb(t, n) {
    if (typeof n != "function") throw new Error;
    return function() {
        sn(this, t).ease = n
    }
}

function Yb(t) {
    var n = this._id;
    return arguments.length ? this.each(Bb(n, t)) : Jt(this.node(), n).ease
}

function Vb(t, n) {
    return function() {
        var e = n.apply(this, arguments);
        if (typeof e != "function") throw new Error;
        sn(this, t).ease = e
    }
}

function Gb(t) {
    if (typeof t != "function") throw new Error;
    return this.each(Vb(this._id, t))
}

function Xb(t) {
    typeof t != "function" && (t = js(t));
    for (var n = this._groups, e = n.length, r = new Array(e), i = 0; i < e; ++i)
        for (var a = n[i], o = a.length, f = r[i] = [], c, s = 0; s < o; ++s)(c = a[s]) && t.call(c, c.__data__, s, a) && f.push(c);
    return new Sn(r, this._parents, this._name, this._id)
}

function jb(t) {
    if (t._id !== this._id) throw new Error;
    for (var n = this._groups, e = t._groups, r = n.length, i = e.length, a = Math.min(r, i), o = new Array(r), f = 0; f < a; ++f)
        for (var c = n[f], s = e[f], u = c.length, d = o[f] = new Array(u), l, h = 0; h < u; ++h)(l = c[h] || s[h]) && (d[h] = l);
    for (; f < r; ++f) o[f] = n[f];
    return new Sn(o, this._parents, this._name, this._id)
}

function Zb(t) {
    return (t + "").trim().split(/^|\s+/).every(function(n) {
        var e = n.indexOf(".");
        return e >= 0 && (n = n.slice(0, e)), !n || n === "start"
    })
}

function Kb(t, n, e) {
    var r, i, a = Zb(n) ? zf : sn;
    return function() {
        var o = a(this, t),
            f = o.on;
        f !== r && (i = (r = f).copy()).on(n, e), o.on = i
    }
}

function Qb(t, n) {
    var e = this._id;
    return arguments.length < 2 ? Jt(this.node(), e).on.on(t) : this.each(Kb(e, t, n))
}

function Jb(t) {
    return function() {
        var n = this.parentNode;
        for (var e in this.__transition)
            if (+e !== t) return;
        n && n.removeChild(this)
    }
}

function ty() {
    return this.on("end.remove", Jb(this._id))
}

function ny(t) {
    var n = this._name,
        e = this._id;
    typeof t != "function" && (t = kf(t));
    for (var r = this._groups, i = r.length, a = new Array(i), o = 0; o < i; ++o)
        for (var f = r[o], c = f.length, s = a[o] = new Array(c), u, d, l = 0; l < c; ++l)(u = f[l]) && (d = t.call(u, u.__data__, l, f)) && ("__data__" in u && (d.__data__ = u.__data__), s[l] = d, ga(s[l], n, e, l, s, Jt(u, e)));
    return new Sn(a, this._parents, n, e)
}

function ey(t) {
    var n = this._name,
        e = this._id;
    typeof t != "function" && (t = Xs(t));
    for (var r = this._groups, i = r.length, a = [], o = [], f = 0; f < i; ++f)
        for (var c = r[f], s = c.length, u, d = 0; d < s; ++d)
            if (u = c[d]) {
                for (var l = t.call(u, u.__data__, d, c), h, p = Jt(u, e), g = 0, m = l.length; g < m; ++g)(h = l[g]) && ga(h, n, e, g, l, p);
                a.push(l), o.push(u)
            }
    return new Sn(a, o, n, e)
}
var ry = Fr.prototype.constructor;

function iy() {
    return new ry(this._groups, this._parents)
}

function ay(t, n) {
    var e, r, i;
    return function() {
        var a = Ne(this, t),
            o = (this.style.removeProperty(t), Ne(this, t));
        return a === o ? null : a === e && o === r ? i : i = n(e = a, r = o)
    }
}

function Sl(t) {
    return function() {
        this.style.removeProperty(t)
    }
}

function oy(t, n, e) {
    var r, i = e + "",
        a;
    return function() {
        var o = Ne(this, t);
        return o === i ? null : o === r ? a : a = n(r = o, e)
    }
}

function fy(t, n, e) {
    var r, i, a;
    return function() {
        var o = Ne(this, t),
            f = e(this),
            c = f + "";
        return f == null && (c = f = (this.style.removeProperty(t), Ne(this, t))), o === c ? null : o === r && c === i ? a : (i = c, a = n(r = o, f))
    }
}

function cy(t, n) {
    var e, r, i, a = "style." + n,
        o = "end." + a,
        f;
    return function() {
        var c = sn(this, t),
            s = c.on,
            u = c.value[a] == null ? f || (f = Sl(n)) : void 0;
        (s !== e || i !== u) && (r = (e = s).copy()).on(o, i = u), c.on = r
    }
}

function uy(t, n, e) {
    var r = (t += "") == "transform" ? fb : _l;
    return n == null ? this.styleTween(t, ay(t, r)).on("end.style." + t, Sl(t)) : typeof n == "function" ? this.styleTween(t, fy(t, r, qf(this, "style." + t, n))).each(cy(this._id, t)) : this.styleTween(t, oy(t, r, n), e).on("end.style." + t, null)
}

function sy(t, n, e) {
    return function(r) {
        this.style.setProperty(t, n.call(this, r), e)
    }
}

function ly(t, n, e) {
    var r, i;

    function a() {
        var o = n.apply(this, arguments);
        return o !== i && (r = (i = o) && sy(t, o, e)), r
    }
    return a._value = n, a
}

function dy(t, n, e) {
    var r = "style." + (t += "");
    if (arguments.length < 2) return (r = this.tween(r)) && r._value;
    if (n == null) return this.tween(r, null);
    if (typeof n != "function") throw new Error;
    return this.tween(r, ly(t, n, e ? ? ""))
}

function hy(t) {
    return function() {
        this.textContent = t
    }
}

function py(t) {
    return function() {
        var n = t(this);
        this.textContent = n ? ? ""
    }
}

function gy(t) {
    return this.tween("text", typeof t == "function" ? py(qf(this, "text", t)) : hy(t == null ? "" : t + ""))
}

function my(t) {
    return function(n) {
        this.textContent = t.call(this, n)
    }
}

function by(t) {
    var n, e;

    function r() {
        var i = t.apply(this, arguments);
        return i !== e && (n = (e = i) && my(i)), n
    }
    return r._value = t, r
}

function yy(t) {
    var n = "text";
    if (arguments.length < 1) return (n = this.tween(n)) && n._value;
    if (t == null) return this.tween(n, null);
    if (typeof t != "function") throw new Error;
    return this.tween(n, by(t))
}

function wy() {
    for (var t = this._name, n = this._id, e = Al(), r = this._groups, i = r.length, a = 0; a < i; ++a)
        for (var o = r[a], f = o.length, c, s = 0; s < f; ++s)
            if (c = o[s]) {
                var u = Jt(c, n);
                ga(c, t, e, s, o, {
                    time: u.time + u.delay + u.duration,
                    delay: 0,
                    duration: u.duration,
                    ease: u.ease
                })
            }
    return new Sn(r, this._parents, t, e)
}

function vy() {
    var t, n, e = this,
        r = e._id,
        i = e.size();
    return new Promise(function(a, o) {
        var f = {
                value: o
            },
            c = {
                value: function() {
                    --i === 0 && a()
                }
            };
        e.each(function() {
            var s = sn(this, r),
                u = s.on;
            u !== t && (n = (t = u).copy(), n._.cancel.push(f), n._.interrupt.push(f), n._.end.push(c)), s.on = n
        }), i === 0 && a()
    })
}
var xy = 0;

function Sn(t, n, e, r) {
    this._groups = t, this._parents = n, this._name = e, this._id = r
}

function Al() {
    return ++xy
}
var hn = Fr.prototype;
Sn.prototype = {
    constructor: Sn,
    select: ny,
    selectAll: ey,
    selectChild: hn.selectChild,
    selectChildren: hn.selectChildren,
    filter: Xb,
    merge: jb,
    selection: iy,
    transition: wy,
    call: hn.call,
    nodes: hn.nodes,
    node: hn.node,
    size: hn.size,
    empty: hn.empty,
    each: hn.each,
    on: Qb,
    attr: Ib,
    attrTween: Ob,
    style: uy,
    styleTween: dy,
    text: gy,
    textTween: yy,
    remove: ty,
    tween: _b,
    delay: zb,
    duration: Hb,
    ease: Yb,
    easeVarying: Gb,
    end: vy,
    [Symbol.iterator]: hn[Symbol.iterator]
};

function $y(t) {
    return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2
}
var My = {
    time: null,
    delay: 0,
    duration: 250,
    ease: $y
};

function Ty(t, n) {
    for (var e; !(e = t.__transition) || !(e = e[n]);)
        if (!(t = t.parentNode)) throw new Error(`transition ${n} not found`);
    return e
}

function _y(t) {
    var n, e;
    t instanceof Sn ? (n = t._id, t = t._name) : (n = Al(), (e = My).time = Uf(), t = t == null ? null : t + "");
    for (var r = this._groups, i = r.length, a = 0; a < i; ++a)
        for (var o = r[a], f = o.length, c, s = 0; s < f; ++s)(c = o[s]) && ga(c, t, n, s, o, e || Ty(c, n));
    return new Sn(r, this._parents, t, n)
}
Fr.prototype.interrupt = $b;
Fr.prototype.transition = _y;
const zo = Math.PI,
    qo = 2 * zo,
    Gn = 1e-6,
    Sy = qo - Gn;

function Cl(t) {
    this._ += t[0];
    for (let n = 1, e = t.length; n < e; ++n) this._ += arguments[n] + t[n]
}

function Ay(t) {
    let n = Math.floor(t);
    if (!(n >= 0)) throw new Error(`invalid digits: ${t}`);
    if (n > 15) return Cl;
    const e = 10 ** n;
    return function(r) {
        this._ += r[0];
        for (let i = 1, a = r.length; i < a; ++i) this._ += Math.round(arguments[i] * e) / e + r[i]
    }
}
class Cy {
    constructor(n) {
        this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = n == null ? Cl : Ay(n)
    }
    moveTo(n, e) {
        this._append `M${this._x0=this._x1=+n},${this._y0=this._y1=+e}`
    }
    closePath() {
        this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append `Z`)
    }
    lineTo(n, e) {
        this._append `L${this._x1=+n},${this._y1=+e}`
    }
    quadraticCurveTo(n, e, r, i) {
        this._append `Q${+n},${+e},${this._x1=+r},${this._y1=+i}`
    }
    bezierCurveTo(n, e, r, i, a, o) {
        this._append `C${+n},${+e},${+r},${+i},${this._x1=+a},${this._y1=+o}`
    }
    arcTo(n, e, r, i, a) {
        if (n = +n, e = +e, r = +r, i = +i, a = +a, a < 0) throw new Error(`negative radius: ${a}`);
        let o = this._x1,
            f = this._y1,
            c = r - n,
            s = i - e,
            u = o - n,
            d = f - e,
            l = u * u + d * d;
        if (this._x1 === null) this._append `M${this._x1=n},${this._y1=e}`;
        else if (l > Gn)
            if (!(Math.abs(d * c - s * u) > Gn) || !a) this._append `L${this._x1=n},${this._y1=e}`;
            else {
                let h = r - o,
                    p = i - f,
                    g = c * c + s * s,
                    m = h * h + p * p,
                    w = Math.sqrt(g),
                    y = Math.sqrt(l),
                    v = a * Math.tan((zo - Math.acos((g + l - m) / (2 * w * y))) / 2),
                    b = v / y,
                    x = v / w;
                Math.abs(b - 1) > Gn && this._append `L${n+b*u},${e+b*d}`, this._append `A${a},${a},0,0,${+(d*h>u*p)},${this._x1=n+x*c},${this._y1=e+x*s}`
            }
    }
    arc(n, e, r, i, a, o) {
        if (n = +n, e = +e, r = +r, o = !!o, r < 0) throw new Error(`negative radius: ${r}`);
        let f = r * Math.cos(i),
            c = r * Math.sin(i),
            s = n + f,
            u = e + c,
            d = 1 ^ o,
            l = o ? i - a : a - i;
        this._x1 === null ? this._append `M${s},${u}` : (Math.abs(this._x1 - s) > Gn || Math.abs(this._y1 - u) > Gn) && this._append `L${s},${u}`, r && (l < 0 && (l = l % qo + qo), l > Sy ? this._append `A${r},${r},0,1,${d},${n-f},${e-c}A${r},${r},0,1,${d},${this._x1=s},${this._y1=u}` : l > Gn && this._append `A${r},${r},0,${+(l>=zo)},${d},${this._x1=n+r*Math.cos(a)},${this._y1=e+r*Math.sin(a)}`)
    }
    rect(n, e, r, i) {
        this._append `M${this._x0=this._x1=+n},${this._y0=this._y1=+e}h${r=+r}v${+i}h${-r}Z`
    }
    toString() {
        return this._
    }
}

function Wo(t = 3) {
    return new Cy(+t)
}
var Jc = {},
    Va = {},
    Ga = 34,
    er = 10,
    Xa = 13;

function El(t) {
    return new Function("d", "return {" + t.map(function(n, e) {
        return JSON.stringify(n) + ": d[" + e + '] || ""'
    }).join(",") + "}")
}

function Ey(t, n) {
    var e = El(t);
    return function(r, i) {
        return n(e(r), i, t)
    }
}

function tu(t) {
    var n = Object.create(null),
        e = [];
    return t.forEach(function(r) {
        for (var i in r) i in n || e.push(n[i] = i)
    }), e
}

function At(t, n) {
    var e = t + "",
        r = e.length;
    return r < n ? new Array(n - r + 1).join(0) + e : e
}

function Ny(t) {
    return t < 0 ? "-" + At(-t, 6) : t > 9999 ? "+" + At(t, 6) : At(t, 4)
}

function ky(t) {
    var n = t.getUTCHours(),
        e = t.getUTCMinutes(),
        r = t.getUTCSeconds(),
        i = t.getUTCMilliseconds();
    return isNaN(t) ? "Invalid Date" : Ny(t.getUTCFullYear()) + "-" + At(t.getUTCMonth() + 1, 2) + "-" + At(t.getUTCDate(), 2) + (i ? "T" + At(n, 2) + ":" + At(e, 2) + ":" + At(r, 2) + "." + At(i, 3) + "Z" : r ? "T" + At(n, 2) + ":" + At(e, 2) + ":" + At(r, 2) + "Z" : e || n ? "T" + At(n, 2) + ":" + At(e, 2) + "Z" : "")
}

function Iy(t) {
    var n = new RegExp('["' + t + `
\r]`),
        e = t.charCodeAt(0);

    function r(d, l) {
        var h, p, g = i(d, function(m, w) {
            if (h) return h(m, w - 1);
            p = m, h = l ? Ey(m, l) : El(m)
        });
        return g.columns = p || [], g
    }

    function i(d, l) {
        var h = [],
            p = d.length,
            g = 0,
            m = 0,
            w, y = p <= 0,
            v = !1;
        d.charCodeAt(p - 1) === er && --p, d.charCodeAt(p - 1) === Xa && --p;

        function b() {
            if (y) return Va;
            if (v) return v = !1, Jc;
            var $, M = g,
                _;
            if (d.charCodeAt(M) === Ga) {
                for (; g++ < p && d.charCodeAt(g) !== Ga || d.charCodeAt(++g) === Ga;);
                return ($ = g) >= p ? y = !0 : (_ = d.charCodeAt(g++)) === er ? v = !0 : _ === Xa && (v = !0, d.charCodeAt(g) === er && ++g), d.slice(M + 1, $ - 1).replace(/""/g, '"')
            }
            for (; g < p;) {
                if ((_ = d.charCodeAt($ = g++)) === er) v = !0;
                else if (_ === Xa) v = !0, d.charCodeAt(g) === er && ++g;
                else if (_ !== e) continue;
                return d.slice(M, $)
            }
            return y = !0, d.slice(M, p)
        }
        for (;
            (w = b()) !== Va;) {
            for (var x = []; w !== Jc && w !== Va;) x.push(w), w = b();
            l && (x = l(x, m++)) == null || h.push(x)
        }
        return h
    }

    function a(d, l) {
        return d.map(function(h) {
            return l.map(function(p) {
                return u(h[p])
            }).join(t)
        })
    }

    function o(d, l) {
        return l == null && (l = tu(d)), [l.map(u).join(t)].concat(a(d, l)).join(`
`)
    }

    function f(d, l) {
        return l == null && (l = tu(d)), a(d, l).join(`
`)
    }

    function c(d) {
        return d.map(s).join(`
`)
    }

    function s(d) {
        return d.map(u).join(t)
    }

    function u(d) {
        return d == null ? "" : d instanceof Date ? ky(d) : n.test(d += "") ? '"' + d.replace(/"/g, '""') + '"' : d
    }
    return {
        parse: r,
        parseRows: i,
        format: o,
        formatBody: f,
        formatRows: c,
        formatRow: s,
        formatValue: u
    }
}
var Dy = Iy(","),
    Ly = Dy.parse;

function Ry(t) {
    if (!t.ok) throw new Error(t.status + " " + t.statusText);
    return t.text()
}

function Fy(t, n) {
    return fetch(t, n).then(Ry)
}

function Oy(t) {
    return function(n, e, r) {
        return arguments.length === 2 && typeof e == "function" && (r = e, e = void 0), Fy(n, e).then(function(i) {
            return t(i, r)
        })
    }
}
var ma = Oy(Ly);

function Py(t) {
    if (!t.ok) throw new Error(t.status + " " + t.statusText);
    if (!(t.status === 204 || t.status === 205)) return t.json()
}

function Nl(t, n) {
    return fetch(t, n).then(Py)
}

function Uy(t) {
    return Math.abs(t = Math.round(t)) >= 1e21 ? t.toLocaleString("en").replace(/,/g, "") : t.toString(10)
}

function zi(t, n) {
    if ((e = (t = n ? t.toExponential(n - 1) : t.toExponential()).indexOf("e")) < 0) return null;
    var e, r = t.slice(0, e);
    return [r.length > 1 ? r[0] + r.slice(2) : r, +t.slice(e + 1)]
}

function De(t) {
    return t = zi(Math.abs(t)), t ? t[1] : NaN
}

function zy(t, n) {
    return function(e, r) {
        for (var i = e.length, a = [], o = 0, f = t[0], c = 0; i > 0 && f > 0 && (c + f + 1 > r && (f = Math.max(1, r - c)), a.push(e.substring(i -= f, i + f)), !((c += f + 1) > r));) f = t[o = (o + 1) % t.length];
        return a.reverse().join(n)
    }
}

function qy(t) {
    return function(n) {
        return n.replace(/[0-9]/g, function(e) {
            return t[+e]
        })
    }
}
var Wy = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;

function Tr(t) {
    if (!(n = Wy.exec(t))) throw new Error("invalid format: " + t);
    var n;
    return new Wf({
        fill: n[1],
        align: n[2],
        sign: n[3],
        symbol: n[4],
        zero: n[5],
        width: n[6],
        comma: n[7],
        precision: n[8] && n[8].slice(1),
        trim: n[9],
        type: n[10]
    })
}
Tr.prototype = Wf.prototype;

function Wf(t) {
    this.fill = t.fill === void 0 ? " " : t.fill + "", this.align = t.align === void 0 ? ">" : t.align + "", this.sign = t.sign === void 0 ? "-" : t.sign + "", this.symbol = t.symbol === void 0 ? "" : t.symbol + "", this.zero = !!t.zero, this.width = t.width === void 0 ? void 0 : +t.width, this.comma = !!t.comma, this.precision = t.precision === void 0 ? void 0 : +t.precision, this.trim = !!t.trim, this.type = t.type === void 0 ? "" : t.type + ""
}
Wf.prototype.toString = function() {
    return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type
};

function Hy(t) {
    t: for (var n = t.length, e = 1, r = -1, i; e < n; ++e) switch (t[e]) {
        case ".":
            r = i = e;
            break;
        case "0":
            r === 0 && (r = e), i = e;
            break;
        default:
            if (!+t[e]) break t;
            r > 0 && (r = 0);
            break
    }
    return r > 0 ? t.slice(0, r) + t.slice(i + 1) : t
}
var kl;

function By(t, n) {
    var e = zi(t, n);
    if (!e) return t + "";
    var r = e[0],
        i = e[1],
        a = i - (kl = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1,
        o = r.length;
    return a === o ? r : a > o ? r + new Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + new Array(1 - a).join("0") + zi(t, Math.max(0, n + a - 1))[0]
}

function nu(t, n) {
    var e = zi(t, n);
    if (!e) return t + "";
    var r = e[0],
        i = e[1];
    return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0")
}
const eu = {
    "%": (t, n) => (t * 100).toFixed(n),
    b: t => Math.round(t).toString(2),
    c: t => t + "",
    d: Uy,
    e: (t, n) => t.toExponential(n),
    f: (t, n) => t.toFixed(n),
    g: (t, n) => t.toPrecision(n),
    o: t => Math.round(t).toString(8),
    p: (t, n) => nu(t * 100, n),
    r: nu,
    s: By,
    X: t => Math.round(t).toString(16).toUpperCase(),
    x: t => Math.round(t).toString(16)
};

function ru(t) {
    return t
}
var iu = Array.prototype.map,
    au = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];

function Yy(t) {
    var n = t.grouping === void 0 || t.thousands === void 0 ? ru : zy(iu.call(t.grouping, Number), t.thousands + ""),
        e = t.currency === void 0 ? "" : t.currency[0] + "",
        r = t.currency === void 0 ? "" : t.currency[1] + "",
        i = t.decimal === void 0 ? "." : t.decimal + "",
        a = t.numerals === void 0 ? ru : qy(iu.call(t.numerals, String)),
        o = t.percent === void 0 ? "%" : t.percent + "",
        f = t.minus === void 0 ? "−" : t.minus + "",
        c = t.nan === void 0 ? "NaN" : t.nan + "";

    function s(d) {
        d = Tr(d);
        var l = d.fill,
            h = d.align,
            p = d.sign,
            g = d.symbol,
            m = d.zero,
            w = d.width,
            y = d.comma,
            v = d.precision,
            b = d.trim,
            x = d.type;
        x === "n" ? (y = !0, x = "g") : eu[x] || (v === void 0 && (v = 12), b = !0, x = "g"), (m || l === "0" && h === "=") && (m = !0, l = "0", h = "=");
        var $ = g === "$" ? e : g === "#" && /[boxX]/.test(x) ? "0" + x.toLowerCase() : "",
            M = g === "$" ? r : /[%p]/.test(x) ? o : "",
            _ = eu[x],
            A = /[defgprs%]/.test(x);
        v = v === void 0 ? 6 : /[gprs]/.test(x) ? Math.max(1, Math.min(21, v)) : Math.max(0, Math.min(20, v));

        function N(T) {
            var I = $,
                F = M,
                R, S, L;
            if (x === "c") F = _(T) + F, T = "";
            else {
                T = +T;
                var D = T < 0 || 1 / T < 0;
                if (T = isNaN(T) ? c : _(Math.abs(T), v), b && (T = Hy(T)), D && +T == 0 && p !== "+" && (D = !1), I = (D ? p === "(" ? p : f : p === "-" || p === "(" ? "" : p) + I, F = (x === "s" ? au[8 + kl / 3] : "") + F + (D && p === "(" ? ")" : ""), A) {
                    for (R = -1, S = T.length; ++R < S;)
                        if (L = T.charCodeAt(R), 48 > L || L > 57) {
                            F = (L === 46 ? i + T.slice(R + 1) : T.slice(R)) + F, T = T.slice(0, R);
                            break
                        }
                }
            }
            y && !m && (T = n(T, 1 / 0));
            var H = I.length + T.length + F.length,
                k = H < w ? new Array(w - H + 1).join(l) : "";
            switch (y && m && (T = n(k + T, k.length ? w - F.length : 1 / 0), k = ""), h) {
                case "<":
                    T = I + T + F + k;
                    break;
                case "=":
                    T = I + k + T + F;
                    break;
                case "^":
                    T = k.slice(0, H = k.length >> 1) + I + T + F + k.slice(H);
                    break;
                default:
                    T = k + I + T + F;
                    break
            }
            return a(T)
        }
        return N.toString = function() {
            return d + ""
        }, N
    }

    function u(d, l) {
        var h = s((d = Tr(d), d.type = "f", d)),
            p = Math.max(-8, Math.min(8, Math.floor(De(l) / 3))) * 3,
            g = Math.pow(10, -p),
            m = au[8 + p / 3];
        return function(w) {
            return h(g * w) + m
        }
    }
    return {
        format: s,
        formatPrefix: u
    }
}
var ai, Ge, Il;
Vy({
    thousands: ",",
    grouping: [3],
    currency: ["$", ""]
});

function Vy(t) {
    return ai = Yy(t), Ge = ai.format, Il = ai.formatPrefix, ai
}

function Gy(t) {
    return Math.max(0, -De(Math.abs(t)))
}

function Xy(t, n) {
    return Math.max(0, Math.max(-8, Math.min(8, Math.floor(De(n) / 3))) * 3 - De(Math.abs(t)))
}

function jy(t, n) {
    return t = Math.abs(t), n = Math.abs(n) - t, Math.max(0, De(n) - De(t)) + 1
}
var j = 1e-6,
    Dl = 1e-12,
    Q = Math.PI,
    st = Q / 2,
    ou = Q / 4,
    Rt = Q * 2,
    _t = 180 / Q,
    ut = Q / 180,
    ot = Math.abs,
    Xe = Math.atan,
    An = Math.atan2,
    Z = Math.cos,
    Ll = Math.exp,
    qi = Math.log,
    ja = Math.pow,
    G = Math.sin,
    Ut = Math.sign || function(t) {
        return t > 0 ? 1 : t < 0 ? -1 : 0
    },
    Nt = Math.sqrt,
    Hf = Math.tan;

function Rl(t) {
    return t > 1 ? 0 : t < -1 ? Q : Math.acos(t)
}

function Ht(t) {
    return t > 1 ? st : t < -1 ? -st : Math.asin(t)
}

function zt() {}

function Wi(t, n) {
    t && cu.hasOwnProperty(t.type) && cu[t.type](t, n)
}
var fu = {
        Feature: function(t, n) {
            Wi(t.geometry, n)
        },
        FeatureCollection: function(t, n) {
            for (var e = t.features, r = -1, i = e.length; ++r < i;) Wi(e[r].geometry, n)
        }
    },
    cu = {
        Sphere: function(t, n) {
            n.sphere()
        },
        Point: function(t, n) {
            t = t.coordinates, n.point(t[0], t[1], t[2])
        },
        MultiPoint: function(t, n) {
            for (var e = t.coordinates, r = -1, i = e.length; ++r < i;) t = e[r], n.point(t[0], t[1], t[2])
        },
        LineString: function(t, n) {
            Ho(t.coordinates, n, 0)
        },
        MultiLineString: function(t, n) {
            for (var e = t.coordinates, r = -1, i = e.length; ++r < i;) Ho(e[r], n, 0)
        },
        Polygon: function(t, n) {
            uu(t.coordinates, n)
        },
        MultiPolygon: function(t, n) {
            for (var e = t.coordinates, r = -1, i = e.length; ++r < i;) uu(e[r], n)
        },
        GeometryCollection: function(t, n) {
            for (var e = t.geometries, r = -1, i = e.length; ++r < i;) Wi(e[r], n)
        }
    };

function Ho(t, n, e) {
    var r = -1,
        i = t.length - e,
        a;
    for (n.lineStart(); ++r < i;) a = t[r], n.point(a[0], a[1], a[2]);
    n.lineEnd()
}

function uu(t, n) {
    var e = -1,
        r = t.length;
    for (n.polygonStart(); ++e < r;) Ho(t[e], n, 1);
    n.polygonEnd()
}

function Xn(t, n) {
    t && fu.hasOwnProperty(t.type) ? fu[t.type](t, n) : Wi(t, n)
}

function Bo(t) {
    return [An(t[1], t[0]), Ht(t[2])]
}

function Le(t) {
    var n = t[0],
        e = t[1],
        r = Z(e);
    return [r * Z(n), r * G(n), G(e)]
}

function oi(t, n) {
    return t[0] * n[0] + t[1] * n[1] + t[2] * n[2]
}

function Hi(t, n) {
    return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]]
}

function Za(t, n) {
    t[0] += n[0], t[1] += n[1], t[2] += n[2]
}

function fi(t, n) {
    return [t[0] * n, t[1] * n, t[2] * n]
}

function Yo(t) {
    var n = Nt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
    t[0] /= n, t[1] /= n, t[2] /= n
}

function Vo(t, n) {
    function e(r, i) {
        return r = t(r, i), n(r[0], r[1])
    }
    return t.invert && n.invert && (e.invert = function(r, i) {
        return r = n.invert(r, i), r && t.invert(r[0], r[1])
    }), e
}

function Go(t, n) {
    return ot(t) > Q && (t -= Math.round(t / Rt) * Rt), [t, n]
}
Go.invert = Go;

function Fl(t, n, e) {
    return (t %= Rt) ? n || e ? Vo(lu(t), du(n, e)) : lu(t) : n || e ? du(n, e) : Go
}

function su(t) {
    return function(n, e) {
        return n += t, ot(n) > Q && (n -= Math.round(n / Rt) * Rt), [n, e]
    }
}

function lu(t) {
    var n = su(t);
    return n.invert = su(-t), n
}

function du(t, n) {
    var e = Z(t),
        r = G(t),
        i = Z(n),
        a = G(n);

    function o(f, c) {
        var s = Z(c),
            u = Z(f) * s,
            d = G(f) * s,
            l = G(c),
            h = l * e + u * r;
        return [An(d * i - h * a, u * e - l * r), Ht(h * i + d * a)]
    }
    return o.invert = function(f, c) {
        var s = Z(c),
            u = Z(f) * s,
            d = G(f) * s,
            l = G(c),
            h = l * i - d * a;
        return [An(d * i + l * a, u * e + h * r), Ht(h * e - u * r)]
    }, o
}

function Zy(t) {
    t = Fl(t[0] * ut, t[1] * ut, t.length > 2 ? t[2] * ut : 0);

    function n(e) {
        return e = t(e[0] * ut, e[1] * ut), e[0] *= _t, e[1] *= _t, e
    }
    return n.invert = function(e) {
        return e = t.invert(e[0] * ut, e[1] * ut), e[0] *= _t, e[1] *= _t, e
    }, n
}

function Ky(t, n, e, r, i, a) {
    if (e) {
        var o = Z(n),
            f = G(n),
            c = r * e;
        i == null ? (i = n + r * Rt, a = n - c / 2) : (i = hu(o, i), a = hu(o, a), (r > 0 ? i < a : i > a) && (i += r * Rt));
        for (var s, u = i; r > 0 ? u > a : u < a; u -= c) s = Bo([o, -f * Z(u), -f * G(u)]), t.point(s[0], s[1])
    }
}

function hu(t, n) {
    n = Le(n), n[0] -= t, Yo(n);
    var e = Rl(-n[1]);
    return ((-n[2] < 0 ? -e : e) + Rt - j) % Rt
}

function Ol() {
    var t = [],
        n;
    return {
        point: function(e, r, i) {
            n.push([e, r, i])
        },
        lineStart: function() {
            t.push(n = [])
        },
        lineEnd: zt,
        rejoin: function() {
            t.length > 1 && t.push(t.pop().concat(t.shift()))
        },
        result: function() {
            var e = t;
            return t = [], n = null, e
        }
    }
}

function Ti(t, n) {
    return ot(t[0] - n[0]) < j && ot(t[1] - n[1]) < j
}

function ci(t, n, e, r) {
    this.x = t, this.z = n, this.o = e, this.e = r, this.v = !1, this.n = this.p = null
}

function Pl(t, n, e, r, i) {
    var a = [],
        o = [],
        f, c;
    if (t.forEach(function(p) {
            if (!((g = p.length - 1) <= 0)) {
                var g, m = p[0],
                    w = p[g],
                    y;
                if (Ti(m, w)) {
                    if (!m[2] && !w[2]) {
                        for (i.lineStart(), f = 0; f < g; ++f) i.point((m = p[f])[0], m[1]);
                        i.lineEnd();
                        return
                    }
                    w[0] += 2 * j
                }
                a.push(y = new ci(m, p, null, !0)), o.push(y.o = new ci(m, null, y, !1)), a.push(y = new ci(w, p, null, !1)), o.push(y.o = new ci(w, null, y, !0))
            }
        }), !!a.length) {
        for (o.sort(n), pu(a), pu(o), f = 0, c = o.length; f < c; ++f) o[f].e = e = !e;
        for (var s = a[0], u, d;;) {
            for (var l = s, h = !0; l.v;)
                if ((l = l.n) === s) return;
            u = l.z, i.lineStart();
            do {
                if (l.v = l.o.v = !0, l.e) {
                    if (h)
                        for (f = 0, c = u.length; f < c; ++f) i.point((d = u[f])[0], d[1]);
                    else r(l.x, l.n.x, 1, i);
                    l = l.n
                } else {
                    if (h)
                        for (u = l.p.z, f = u.length - 1; f >= 0; --f) i.point((d = u[f])[0], d[1]);
                    else r(l.x, l.p.x, -1, i);
                    l = l.p
                }
                l = l.o, u = l.z, h = !h
            } while (!l.v);
            i.lineEnd()
        }
    }
}

function pu(t) {
    if (n = t.length) {
        for (var n, e = 0, r = t[0], i; ++e < n;) r.n = i = t[e], i.p = r, r = i;
        r.n = i = t[0], i.p = r
    }
}

function Ka(t) {
    return ot(t[0]) <= Q ? t[0] : Ut(t[0]) * ((ot(t[0]) + Q) % Rt - Q)
}

function Qy(t, n) {
    var e = Ka(n),
        r = n[1],
        i = G(r),
        a = [G(e), -Z(e), 0],
        o = 0,
        f = 0,
        c = new te;
    i === 1 ? r = st + j : i === -1 && (r = -st - j);
    for (var s = 0, u = t.length; s < u; ++s)
        if (l = (d = t[s]).length)
            for (var d, l, h = d[l - 1], p = Ka(h), g = h[1] / 2 + ou, m = G(g), w = Z(g), y = 0; y < l; ++y, p = b, m = $, w = M, h = v) {
                var v = d[y],
                    b = Ka(v),
                    x = v[1] / 2 + ou,
                    $ = G(x),
                    M = Z(x),
                    _ = b - p,
                    A = _ >= 0 ? 1 : -1,
                    N = A * _,
                    T = N > Q,
                    I = m * $;
                if (c.add(An(I * A * G(N), w * M + I * Z(N))), o += T ? _ + A * Rt : _, T ^ p >= e ^ b >= e) {
                    var F = Hi(Le(h), Le(v));
                    Yo(F);
                    var R = Hi(a, F);
                    Yo(R);
                    var S = (T ^ _ >= 0 ? -1 : 1) * Ht(R[2]);
                    (r > S || r === S && (F[0] || F[1])) && (f += T ^ _ >= 0 ? 1 : -1)
                }
            }
    return (o < -j || o < j && c < -Dl) ^ f & 1
}

function Ul(t, n, e, r) {
    return function(i) {
        var a = n(i),
            o = Ol(),
            f = n(o),
            c = !1,
            s, u, d, l = {
                point: h,
                lineStart: g,
                lineEnd: m,
                polygonStart: function() {
                    l.point = w, l.lineStart = y, l.lineEnd = v, u = [], s = []
                },
                polygonEnd: function() {
                    l.point = h, l.lineStart = g, l.lineEnd = m, u = Vs(u);
                    var b = Qy(s, r);
                    u.length ? (c || (i.polygonStart(), c = !0), Pl(u, t2, b, e, i)) : b && (c || (i.polygonStart(), c = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), c && (i.polygonEnd(), c = !1), u = s = null
                },
                sphere: function() {
                    i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd()
                }
            };

        function h(b, x) {
            t(b, x) && i.point(b, x)
        }

        function p(b, x) {
            a.point(b, x)
        }

        function g() {
            l.point = p, a.lineStart()
        }

        function m() {
            l.point = h, a.lineEnd()
        }

        function w(b, x) {
            d.push([b, x]), f.point(b, x)
        }

        function y() {
            f.lineStart(), d = []
        }

        function v() {
            w(d[0][0], d[0][1]), f.lineEnd();
            var b = f.clean(),
                x = o.result(),
                $, M = x.length,
                _, A, N;
            if (d.pop(), s.push(d), d = null, !!M) {
                if (b & 1) {
                    if (A = x[0], (_ = A.length - 1) > 0) {
                        for (c || (i.polygonStart(), c = !0), i.lineStart(), $ = 0; $ < _; ++$) i.point((N = A[$])[0], N[1]);
                        i.lineEnd()
                    }
                    return
                }
                M > 1 && b & 2 && x.push(x.pop().concat(x.shift())), u.push(x.filter(Jy))
            }
        }
        return l
    }
}

function Jy(t) {
    return t.length > 1
}

function t2(t, n) {
    return ((t = t.x)[0] < 0 ? t[1] - st - j : st - t[1]) - ((n = n.x)[0] < 0 ? n[1] - st - j : st - n[1])
}
const gu = Ul(function() {
    return !0
}, n2, r2, [-Q, -st]);

function n2(t) {
    var n = NaN,
        e = NaN,
        r = NaN,
        i;
    return {
        lineStart: function() {
            t.lineStart(), i = 1
        },
        point: function(a, o) {
            var f = a > 0 ? Q : -Q,
                c = ot(a - n);
            ot(c - Q) < j ? (t.point(n, e = (e + o) / 2 > 0 ? st : -st), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(f, e), t.point(a, e), i = 0) : r !== f && c >= Q && (ot(n - r) < j && (n -= r * j), ot(a - f) < j && (a -= f * j), e = e2(n, e, a, o), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(f, e), i = 0), t.point(n = a, e = o), r = f
        },
        lineEnd: function() {
            t.lineEnd(), n = e = NaN
        },
        clean: function() {
            return 2 - i
        }
    }
}

function e2(t, n, e, r) {
    var i, a, o = G(t - e);
    return ot(o) > j ? Xe((G(n) * (a = Z(r)) * G(e) - G(r) * (i = Z(n)) * G(t)) / (i * a * o)) : (n + r) / 2
}

function r2(t, n, e, r) {
    var i;
    if (t == null) i = e * st, r.point(-Q, i), r.point(0, i), r.point(Q, i), r.point(Q, 0), r.point(Q, -i), r.point(0, -i), r.point(-Q, -i), r.point(-Q, 0), r.point(-Q, i);
    else if (ot(t[0] - n[0]) > j) {
        var a = t[0] < n[0] ? Q : -Q;
        i = e * a / 2, r.point(-a, i), r.point(0, i), r.point(a, i)
    } else r.point(n[0], n[1])
}

function i2(t) {
    var n = Z(t),
        e = 2 * ut,
        r = n > 0,
        i = ot(n) > j;

    function a(u, d, l, h) {
        Ky(h, t, e, l, u, d)
    }

    function o(u, d) {
        return Z(u) * Z(d) > n
    }

    function f(u) {
        var d, l, h, p, g;
        return {
            lineStart: function() {
                p = h = !1, g = 1
            },
            point: function(m, w) {
                var y = [m, w],
                    v, b = o(m, w),
                    x = r ? b ? 0 : s(m, w) : b ? s(m + (m < 0 ? Q : -Q), w) : 0;
                if (!d && (p = h = b) && u.lineStart(), b !== h && (v = c(d, y), (!v || Ti(d, v) || Ti(y, v)) && (y[2] = 1)), b !== h) g = 0, b ? (u.lineStart(), v = c(y, d), u.point(v[0], v[1])) : (v = c(d, y), u.point(v[0], v[1], 2), u.lineEnd()), d = v;
                else if (i && d && r ^ b) {
                    var $;
                    !(x & l) && ($ = c(y, d, !0)) && (g = 0, r ? (u.lineStart(), u.point($[0][0], $[0][1]), u.point($[1][0], $[1][1]), u.lineEnd()) : (u.point($[1][0], $[1][1]), u.lineEnd(), u.lineStart(), u.point($[0][0], $[0][1], 3)))
                }
                b && (!d || !Ti(d, y)) && u.point(y[0], y[1]), d = y, h = b, l = x
            },
            lineEnd: function() {
                h && u.lineEnd(), d = null
            },
            clean: function() {
                return g | (p && h) << 1
            }
        }
    }

    function c(u, d, l) {
        var h = Le(u),
            p = Le(d),
            g = [1, 0, 0],
            m = Hi(h, p),
            w = oi(m, m),
            y = m[0],
            v = w - y * y;
        if (!v) return !l && u;
        var b = n * w / v,
            x = -n * y / v,
            $ = Hi(g, m),
            M = fi(g, b),
            _ = fi(m, x);
        Za(M, _);
        var A = $,
            N = oi(M, A),
            T = oi(A, A),
            I = N * N - T * (oi(M, M) - 1);
        if (!(I < 0)) {
            var F = Nt(I),
                R = fi(A, (-N - F) / T);
            if (Za(R, M), R = Bo(R), !l) return R;
            var S = u[0],
                L = d[0],
                D = u[1],
                H = d[1],
                k;
            L < S && (k = S, S = L, L = k);
            var U = L - S,
                z = ot(U - Q) < j,
                B = z || U < j;
            if (!z && H < D && (k = D, D = H, H = k), B ? z ? D + H > 0 ^ R[1] < (ot(R[0] - S) < j ? D : H) : D <= R[1] && R[1] <= H : U > Q ^ (S <= R[0] && R[0] <= L)) {
                var q = fi(A, (-N + F) / T);
                return Za(q, M), [R, Bo(q)]
            }
        }
    }

    function s(u, d) {
        var l = r ? t : Q - t,
            h = 0;
        return u < -l ? h |= 1 : u > l && (h |= 2), d < -l ? h |= 4 : d > l && (h |= 8), h
    }
    return Ul(o, f, a, r ? [0, -t] : [-Q, t - Q])
}

function a2(t, n, e, r, i, a) {
    var o = t[0],
        f = t[1],
        c = n[0],
        s = n[1],
        u = 0,
        d = 1,
        l = c - o,
        h = s - f,
        p;
    if (p = e - o, !(!l && p > 0)) {
        if (p /= l, l < 0) {
            if (p < u) return;
            p < d && (d = p)
        } else if (l > 0) {
            if (p > d) return;
            p > u && (u = p)
        }
        if (p = i - o, !(!l && p < 0)) {
            if (p /= l, l < 0) {
                if (p > d) return;
                p > u && (u = p)
            } else if (l > 0) {
                if (p < u) return;
                p < d && (d = p)
            }
            if (p = r - f, !(!h && p > 0)) {
                if (p /= h, h < 0) {
                    if (p < u) return;
                    p < d && (d = p)
                } else if (h > 0) {
                    if (p > d) return;
                    p > u && (u = p)
                }
                if (p = a - f, !(!h && p < 0)) {
                    if (p /= h, h < 0) {
                        if (p > d) return;
                        p > u && (u = p)
                    } else if (h > 0) {
                        if (p < u) return;
                        p < d && (d = p)
                    }
                    return u > 0 && (t[0] = o + u * l, t[1] = f + u * h), d < 1 && (n[0] = o + d * l, n[1] = f + d * h), !0
                }
            }
        }
    }
}
var sr = 1e9,
    ui = -sr;

function zl(t, n, e, r) {
    function i(s, u) {
        return t <= s && s <= e && n <= u && u <= r
    }

    function a(s, u, d, l) {
        var h = 0,
            p = 0;
        if (s == null || (h = o(s, d)) !== (p = o(u, d)) || c(s, u) < 0 ^ d > 0)
            do l.point(h === 0 || h === 3 ? t : e, h > 1 ? r : n); while ((h = (h + d + 4) % 4) !== p);
        else l.point(u[0], u[1])
    }

    function o(s, u) {
        return ot(s[0] - t) < j ? u > 0 ? 0 : 3 : ot(s[0] - e) < j ? u > 0 ? 2 : 1 : ot(s[1] - n) < j ? u > 0 ? 1 : 0 : u > 0 ? 3 : 2
    }

    function f(s, u) {
        return c(s.x, u.x)
    }

    function c(s, u) {
        var d = o(s, 1),
            l = o(u, 1);
        return d !== l ? d - l : d === 0 ? u[1] - s[1] : d === 1 ? s[0] - u[0] : d === 2 ? s[1] - u[1] : u[0] - s[0]
    }
    return function(s) {
        var u = s,
            d = Ol(),
            l, h, p, g, m, w, y, v, b, x, $, M = {
                point: _,
                lineStart: I,
                lineEnd: F,
                polygonStart: N,
                polygonEnd: T
            };

        function _(S, L) {
            i(S, L) && u.point(S, L)
        }

        function A() {
            for (var S = 0, L = 0, D = h.length; L < D; ++L)
                for (var H = h[L], k = 1, U = H.length, z = H[0], B, q, K = z[0], J = z[1]; k < U; ++k) B = K, q = J, z = H[k], K = z[0], J = z[1], q <= r ? J > r && (K - B) * (r - q) > (J - q) * (t - B) && ++S : J <= r && (K - B) * (r - q) < (J - q) * (t - B) && --S;
            return S
        }

        function N() {
            u = d, l = [], h = [], $ = !0
        }

        function T() {
            var S = A(),
                L = $ && S,
                D = (l = Vs(l)).length;
            (L || D) && (s.polygonStart(), L && (s.lineStart(), a(null, null, 1, s), s.lineEnd()), D && Pl(l, f, S, a, s), s.polygonEnd()), u = s, l = h = p = null
        }

        function I() {
            M.point = R, h && h.push(p = []), x = !0, b = !1, y = v = NaN
        }

        function F() {
            l && (R(g, m), w && b && d.rejoin(), l.push(d.result())), M.point = _, b && u.lineEnd()
        }

        function R(S, L) {
            var D = i(S, L);
            if (h && p.push([S, L]), x) g = S, m = L, w = D, x = !1, D && (u.lineStart(), u.point(S, L));
            else if (D && b) u.point(S, L);
            else {
                var H = [y = Math.max(ui, Math.min(sr, y)), v = Math.max(ui, Math.min(sr, v))],
                    k = [S = Math.max(ui, Math.min(sr, S)), L = Math.max(ui, Math.min(sr, L))];
                a2(H, k, t, n, e, r) ? (b || (u.lineStart(), u.point(H[0], H[1])), u.point(k[0], k[1]), D || u.lineEnd(), $ = !1) : D && (u.lineStart(), u.point(S, L), $ = !1)
            }
            y = S, v = L, b = D
        }
        return M
    }
}
const Xo = t => t;
var Qa = new te,
    jo = new te,
    ql, Wl, Zo, Ko, wn = {
        point: zt,
        lineStart: zt,
        lineEnd: zt,
        polygonStart: function() {
            wn.lineStart = o2, wn.lineEnd = c2
        },
        polygonEnd: function() {
            wn.lineStart = wn.lineEnd = wn.point = zt, Qa.add(ot(jo)), jo = new te
        },
        result: function() {
            var t = Qa / 2;
            return Qa = new te, t
        }
    };

function o2() {
    wn.point = f2
}

function f2(t, n) {
    wn.point = Hl, ql = Zo = t, Wl = Ko = n
}

function Hl(t, n) {
    jo.add(Ko * t - Zo * n), Zo = t, Ko = n
}

function c2() {
    Hl(ql, Wl)
}
var Re = 1 / 0,
    Bi = Re,
    _r = -Re,
    Yi = _r,
    Vi = {
        point: u2,
        lineStart: zt,
        lineEnd: zt,
        polygonStart: zt,
        polygonEnd: zt,
        result: function() {
            var t = [
                [Re, Bi],
                [_r, Yi]
            ];
            return _r = Yi = -(Bi = Re = 1 / 0), t
        }
    };

function u2(t, n) {
    t < Re && (Re = t), t > _r && (_r = t), n < Bi && (Bi = n), n > Yi && (Yi = n)
}
var Qo = 0,
    Jo = 0,
    lr = 0,
    Gi = 0,
    Xi = 0,
    Me = 0,
    tf = 0,
    nf = 0,
    dr = 0,
    Bl, Yl, en, rn, Pt = {
        point: oe,
        lineStart: mu,
        lineEnd: bu,
        polygonStart: function() {
            Pt.lineStart = d2, Pt.lineEnd = h2
        },
        polygonEnd: function() {
            Pt.point = oe, Pt.lineStart = mu, Pt.lineEnd = bu
        },
        result: function() {
            var t = dr ? [tf / dr, nf / dr] : Me ? [Gi / Me, Xi / Me] : lr ? [Qo / lr, Jo / lr] : [NaN, NaN];
            return Qo = Jo = lr = Gi = Xi = Me = tf = nf = dr = 0, t
        }
    };

function oe(t, n) {
    Qo += t, Jo += n, ++lr
}

function mu() {
    Pt.point = s2
}

function s2(t, n) {
    Pt.point = l2, oe(en = t, rn = n)
}

function l2(t, n) {
    var e = t - en,
        r = n - rn,
        i = Nt(e * e + r * r);
    Gi += i * (en + t) / 2, Xi += i * (rn + n) / 2, Me += i, oe(en = t, rn = n)
}

function bu() {
    Pt.point = oe
}

function d2() {
    Pt.point = p2
}

function h2() {
    Vl(Bl, Yl)
}

function p2(t, n) {
    Pt.point = Vl, oe(Bl = en = t, Yl = rn = n)
}

function Vl(t, n) {
    var e = t - en,
        r = n - rn,
        i = Nt(e * e + r * r);
    Gi += i * (en + t) / 2, Xi += i * (rn + n) / 2, Me += i, i = rn * t - en * n, tf += i * (en + t), nf += i * (rn + n), dr += i * 3, oe(en = t, rn = n)
}

function Gl(t) {
    this._context = t
}
Gl.prototype = {
    _radius: 4.5,
    pointRadius: function(t) {
        return this._radius = t, this
    },
    polygonStart: function() {
        this._line = 0
    },
    polygonEnd: function() {
        this._line = NaN
    },
    lineStart: function() {
        this._point = 0
    },
    lineEnd: function() {
        this._line === 0 && this._context.closePath(), this._point = NaN
    },
    point: function(t, n) {
        switch (this._point) {
            case 0:
                {
                    this._context.moveTo(t, n),
                    this._point = 1;
                    break
                }
            case 1:
                {
                    this._context.lineTo(t, n);
                    break
                }
            default:
                {
                    this._context.moveTo(t + this._radius, n),
                    this._context.arc(t, n, this._radius, 0, Rt);
                    break
                }
        }
    },
    result: zt
};
var ef = new te,
    Ja, Xl, jl, hr, pr, Sr = {
        point: zt,
        lineStart: function() {
            Sr.point = g2
        },
        lineEnd: function() {
            Ja && Zl(Xl, jl), Sr.point = zt
        },
        polygonStart: function() {
            Ja = !0
        },
        polygonEnd: function() {
            Ja = null
        },
        result: function() {
            var t = +ef;
            return ef = new te, t
        }
    };

function g2(t, n) {
    Sr.point = Zl, Xl = hr = t, jl = pr = n
}

function Zl(t, n) {
    hr -= t, pr -= n, ef.add(Nt(hr * hr + pr * pr)), hr = t, pr = n
}
let yu, ji, wu, vu;
class xu {
    constructor(n) {
        this._append = n == null ? Kl : m2(n), this._radius = 4.5, this._ = ""
    }
    pointRadius(n) {
        return this._radius = +n, this
    }
    polygonStart() {
        this._line = 0
    }
    polygonEnd() {
        this._line = NaN
    }
    lineStart() {
        this._point = 0
    }
    lineEnd() {
        this._line === 0 && (this._ += "Z"), this._point = NaN
    }
    point(n, e) {
        switch (this._point) {
            case 0:
                {
                    this._append `M${n},${e}`,
                    this._point = 1;
                    break
                }
            case 1:
                {
                    this._append `L${n},${e}`;
                    break
                }
            default:
                {
                    if (this._append `M${n},${e}`, this._radius !== wu || this._append !== ji) {
                        const r = this._radius,
                            i = this._;
                        this._ = "", this._append `m0,${r}a${r},${r} 0 1,1 0,${-2*r}a${r},${r} 0 1,1 0,${2*r}z`, wu = r, ji = this._append, vu = this._, this._ = i
                    }
                    this._ += vu;
                    break
                }
        }
    }
    result() {
        const n = this._;
        return this._ = "", n.length ? n : null
    }
}

function Kl(t) {
    let n = 1;
    this._ += t[0];
    for (const e = t.length; n < e; ++n) this._ += arguments[n] + t[n]
}

function m2(t) {
    const n = Math.floor(t);
    if (!(n >= 0)) throw new RangeError(`invalid digits: ${t}`);
    if (n > 15) return Kl;
    if (n !== yu) {
        const e = 10 ** n;
        yu = n, ji = function(i) {
            let a = 1;
            this._ += i[0];
            for (const o = i.length; a < o; ++a) this._ += Math.round(arguments[a] * e) / e + i[a]
        }
    }
    return ji
}

function Bf(t, n) {
    let e = 3,
        r = 4.5,
        i, a;

    function o(f) {
        return f && (typeof r == "function" && a.pointRadius(+r.apply(this, arguments)), Xn(f, i(a))), a.result()
    }
    return o.area = function(f) {
        return Xn(f, i(wn)), wn.result()
    }, o.measure = function(f) {
        return Xn(f, i(Sr)), Sr.result()
    }, o.bounds = function(f) {
        return Xn(f, i(Vi)), Vi.result()
    }, o.centroid = function(f) {
        return Xn(f, i(Pt)), Pt.result()
    }, o.projection = function(f) {
        return arguments.length ? (i = f == null ? (t = null, Xo) : (t = f).stream, o) : t
    }, o.context = function(f) {
        return arguments.length ? (a = f == null ? (n = null, new xu(e)) : new Gl(n = f), typeof r != "function" && a.pointRadius(r), o) : n
    }, o.pointRadius = function(f) {
        return arguments.length ? (r = typeof f == "function" ? f : (a.pointRadius(+f), +f), o) : r
    }, o.digits = function(f) {
        if (!arguments.length) return e;
        if (f == null) e = null;
        else {
            const c = Math.floor(f);
            if (!(c >= 0)) throw new RangeError(`invalid digits: ${f}`);
            e = c
        }
        return n === null && (a = new xu(e)), o
    }, o.projection(t).digits(e).context(n)
}

function Zi(t) {
    return {
        stream: ba(t)
    }
}

function ba(t) {
    return function(n) {
        var e = new rf;
        for (var r in t) e[r] = t[r];
        return e.stream = n, e
    }
}

function rf() {}
rf.prototype = {
    constructor: rf,
    point: function(t, n) {
        this.stream.point(t, n)
    },
    sphere: function() {
        this.stream.sphere()
    },
    lineStart: function() {
        this.stream.lineStart()
    },
    lineEnd: function() {
        this.stream.lineEnd()
    },
    polygonStart: function() {
        this.stream.polygonStart()
    },
    polygonEnd: function() {
        this.stream.polygonEnd()
    }
};

function Yf(t, n, e) {
    var r = t.clipExtent && t.clipExtent();
    return t.scale(150).translate([0, 0]), r != null && t.clipExtent(null), Xn(e, t.stream(Vi)), n(Vi.result()), r != null && t.clipExtent(r), t
}

function Vf(t, n, e) {
    return Yf(t, function(r) {
        var i = n[1][0] - n[0][0],
            a = n[1][1] - n[0][1],
            o = Math.min(i / (r[1][0] - r[0][0]), a / (r[1][1] - r[0][1])),
            f = +n[0][0] + (i - o * (r[1][0] + r[0][0])) / 2,
            c = +n[0][1] + (a - o * (r[1][1] + r[0][1])) / 2;
        t.scale(150 * o).translate([f, c])
    }, e)
}

function Ql(t, n, e) {
    return Vf(t, [
        [0, 0], n
    ], e)
}

function Jl(t, n, e) {
    return Yf(t, function(r) {
        var i = +n,
            a = i / (r[1][0] - r[0][0]),
            o = (i - a * (r[1][0] + r[0][0])) / 2,
            f = -a * r[0][1];
        t.scale(150 * a).translate([o, f])
    }, e)
}

function td(t, n, e) {
    return Yf(t, function(r) {
        var i = +n,
            a = i / (r[1][1] - r[0][1]),
            o = -a * r[0][0],
            f = (i - a * (r[1][1] + r[0][1])) / 2;
        t.scale(150 * a).translate([o, f])
    }, e)
}
var $u = 16,
    b2 = Z(30 * ut);

function Mu(t, n) {
    return +n ? w2(t, n) : y2(t)
}

function y2(t) {
    return ba({
        point: function(n, e) {
            n = t(n, e), this.stream.point(n[0], n[1])
        }
    })
}

function w2(t, n) {
    function e(r, i, a, o, f, c, s, u, d, l, h, p, g, m) {
        var w = s - r,
            y = u - i,
            v = w * w + y * y;
        if (v > 4 * n && g--) {
            var b = o + l,
                x = f + h,
                $ = c + p,
                M = Nt(b * b + x * x + $ * $),
                _ = Ht($ /= M),
                A = ot(ot($) - 1) < j || ot(a - d) < j ? (a + d) / 2 : An(x, b),
                N = t(A, _),
                T = N[0],
                I = N[1],
                F = T - r,
                R = I - i,
                S = y * F - w * R;
            (S * S / v > n || ot((w * F + y * R) / v - .5) > .3 || o * l + f * h + c * p < b2) && (e(r, i, a, o, f, c, T, I, A, b /= M, x /= M, $, g, m), m.point(T, I), e(T, I, A, b, x, $, s, u, d, l, h, p, g, m))
        }
    }
    return function(r) {
        var i, a, o, f, c, s, u, d, l, h, p, g, m = {
            point: w,
            lineStart: y,
            lineEnd: b,
            polygonStart: function() {
                r.polygonStart(), m.lineStart = x
            },
            polygonEnd: function() {
                r.polygonEnd(), m.lineStart = y
            }
        };

        function w(_, A) {
            _ = t(_, A), r.point(_[0], _[1])
        }

        function y() {
            d = NaN, m.point = v, r.lineStart()
        }

        function v(_, A) {
            var N = Le([_, A]),
                T = t(_, A);
            e(d, l, u, h, p, g, d = T[0], l = T[1], u = _, h = N[0], p = N[1], g = N[2], $u, r), r.point(d, l)
        }

        function b() {
            m.point = w, r.lineEnd()
        }

        function x() {
            y(), m.point = $, m.lineEnd = M
        }

        function $(_, A) {
            v(i = _, A), a = d, o = l, f = h, c = p, s = g, m.point = v
        }

        function M() {
            e(d, l, u, h, p, g, a, o, i, f, c, s, $u, r), m.lineEnd = b, b()
        }
        return m
    }
}
var v2 = ba({
    point: function(t, n) {
        this.stream.point(t * ut, n * ut)
    }
});

function x2(t) {
    return ba({
        point: function(n, e) {
            var r = t(n, e);
            return this.stream.point(r[0], r[1])
        }
    })
}

function $2(t, n, e, r, i) {
    function a(o, f) {
        return o *= r, f *= i, [n + t * o, e - t * f]
    }
    return a.invert = function(o, f) {
        return [(o - n) / t * r, (e - f) / t * i]
    }, a
}

function Tu(t, n, e, r, i, a) {
    if (!a) return $2(t, n, e, r, i);
    var o = Z(a),
        f = G(a),
        c = o * t,
        s = f * t,
        u = o / t,
        d = f / t,
        l = (f * e - o * n) / t,
        h = (f * n + o * e) / t;

    function p(g, m) {
        return g *= r, m *= i, [c * g - s * m + n, e - s * g - c * m]
    }
    return p.invert = function(g, m) {
        return [r * (u * g - d * m + l), i * (h - d * g - u * m)]
    }, p
}

function Hn(t) {
    return nd(function() {
        return t
    })()
}

function nd(t) {
    var n, e = 150,
        r = 480,
        i = 250,
        a = 0,
        o = 0,
        f = 0,
        c = 0,
        s = 0,
        u, d = 0,
        l = 1,
        h = 1,
        p = null,
        g = gu,
        m = null,
        w, y, v, b = Xo,
        x = .5,
        $, M, _, A, N;

    function T(S) {
        return _(S[0] * ut, S[1] * ut)
    }

    function I(S) {
        return S = _.invert(S[0], S[1]), S && [S[0] * _t, S[1] * _t]
    }
    T.stream = function(S) {
        return A && N === S ? A : A = v2(x2(u)(g($(b(N = S)))))
    }, T.preclip = function(S) {
        return arguments.length ? (g = S, p = void 0, R()) : g
    }, T.postclip = function(S) {
        return arguments.length ? (b = S, m = w = y = v = null, R()) : b
    }, T.clipAngle = function(S) {
        return arguments.length ? (g = +S ? i2(p = S * ut) : (p = null, gu), R()) : p * _t
    }, T.clipExtent = function(S) {
        return arguments.length ? (b = S == null ? (m = w = y = v = null, Xo) : zl(m = +S[0][0], w = +S[0][1], y = +S[1][0], v = +S[1][1]), R()) : m == null ? null : [
            [m, w],
            [y, v]
        ]
    }, T.scale = function(S) {
        return arguments.length ? (e = +S, F()) : e
    }, T.translate = function(S) {
        return arguments.length ? (r = +S[0], i = +S[1], F()) : [r, i]
    }, T.center = function(S) {
        return arguments.length ? (a = S[0] % 360 * ut, o = S[1] % 360 * ut, F()) : [a * _t, o * _t]
    }, T.rotate = function(S) {
        return arguments.length ? (f = S[0] % 360 * ut, c = S[1] % 360 * ut, s = S.length > 2 ? S[2] % 360 * ut : 0, F()) : [f * _t, c * _t, s * _t]
    }, T.angle = function(S) {
        return arguments.length ? (d = S % 360 * ut, F()) : d * _t
    }, T.reflectX = function(S) {
        return arguments.length ? (l = S ? -1 : 1, F()) : l < 0
    }, T.reflectY = function(S) {
        return arguments.length ? (h = S ? -1 : 1, F()) : h < 0
    }, T.precision = function(S) {
        return arguments.length ? ($ = Mu(M, x = S * S), R()) : Nt(x)
    }, T.fitExtent = function(S, L) {
        return Vf(T, S, L)
    }, T.fitSize = function(S, L) {
        return Ql(T, S, L)
    }, T.fitWidth = function(S, L) {
        return Jl(T, S, L)
    }, T.fitHeight = function(S, L) {
        return td(T, S, L)
    };

    function F() {
        var S = Tu(e, 0, 0, l, h, d).apply(null, n(a, o)),
            L = Tu(e, r - S[0], i - S[1], l, h, d);
        return u = Fl(f, c, s), M = Vo(n, L), _ = Vo(u, M), $ = Mu(M, x), R()
    }

    function R() {
        return A = N = null, T
    }
    return function() {
        return n = t.apply(this, arguments), T.invert = n.invert && I, F()
    }
}

function Gf(t) {
    var n = 0,
        e = Q / 3,
        r = nd(t),
        i = r(n, e);
    return i.parallels = function(a) {
        return arguments.length ? r(n = a[0] * ut, e = a[1] * ut) : [n * _t, e * _t]
    }, i
}

function M2(t) {
    var n = Z(t);

    function e(r, i) {
        return [r * n, G(i) / n]
    }
    return e.invert = function(r, i) {
        return [r / n, Ht(i * n)]
    }, e
}

function T2(t, n) {
    var e = G(t),
        r = (e + G(n)) / 2;
    if (ot(r) < j) return M2(t);
    var i = 1 + e * (2 * r - e),
        a = Nt(i) / r;

    function o(f, c) {
        var s = Nt(i - 2 * r * G(c)) / r;
        return [s * G(f *= r), a - s * Z(f)]
    }
    return o.invert = function(f, c) {
        var s = a - c,
            u = An(f, ot(s)) * Ut(s);
        return s * r < 0 && (u -= Q * Ut(f) * Ut(s)), [u / r, Ht((i - (f * f + s * s) * r * r) / (2 * r))]
    }, o
}

function Ki() {
    return Gf(T2).scale(155.424).center([0, 33.6442])
}

function ed() {
    return Ki().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-.6, 38.7])
}

function _2(t) {
    var n = t.length;
    return {
        point: function(e, r) {
            for (var i = -1; ++i < n;) t[i].point(e, r)
        },
        sphere: function() {
            for (var e = -1; ++e < n;) t[e].sphere()
        },
        lineStart: function() {
            for (var e = -1; ++e < n;) t[e].lineStart()
        },
        lineEnd: function() {
            for (var e = -1; ++e < n;) t[e].lineEnd()
        },
        polygonStart: function() {
            for (var e = -1; ++e < n;) t[e].polygonStart()
        },
        polygonEnd: function() {
            for (var e = -1; ++e < n;) t[e].polygonEnd()
        }
    }
}

function S2() {
    var t, n, e = ed(),
        r, i = Ki().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]),
        a, o = Ki().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]),
        f, c, s = {
            point: function(l, h) {
                c = [l, h]
            }
        };

    function u(l) {
        var h = l[0],
            p = l[1];
        return c = null, r.point(h, p), c || (a.point(h, p), c) || (f.point(h, p), c)
    }
    u.invert = function(l) {
        var h = e.scale(),
            p = e.translate(),
            g = (l[0] - p[0]) / h,
            m = (l[1] - p[1]) / h;
        return (m >= .12 && m < .234 && g >= -.425 && g < -.214 ? i : m >= .166 && m < .234 && g >= -.214 && g < -.115 ? o : e).invert(l)
    }, u.stream = function(l) {
        return t && n === l ? t : t = _2([e.stream(n = l), i.stream(l), o.stream(l)])
    }, u.precision = function(l) {
        return arguments.length ? (e.precision(l), i.precision(l), o.precision(l), d()) : e.precision()
    }, u.scale = function(l) {
        return arguments.length ? (e.scale(l), i.scale(l * .35), o.scale(l), u.translate(e.translate())) : e.scale()
    }, u.translate = function(l) {
        if (!arguments.length) return e.translate();
        var h = e.scale(),
            p = +l[0],
            g = +l[1];
        return r = e.translate(l).clipExtent([
            [p - .455 * h, g - .238 * h],
            [p + .455 * h, g + .238 * h]
        ]).stream(s), a = i.translate([p - .307 * h, g + .201 * h]).clipExtent([
            [p - .425 * h + j, g + .12 * h + j],
            [p - .214 * h - j, g + .234 * h - j]
        ]).stream(s), f = o.translate([p - .205 * h, g + .212 * h]).clipExtent([
            [p - .214 * h + j, g + .166 * h + j],
            [p - .115 * h - j, g + .234 * h - j]
        ]).stream(s), d()
    }, u.fitExtent = function(l, h) {
        return Vf(u, l, h)
    }, u.fitSize = function(l, h) {
        return Ql(u, l, h)
    }, u.fitWidth = function(l, h) {
        return Jl(u, l, h)
    }, u.fitHeight = function(l, h) {
        return td(u, l, h)
    };

    function d() {
        return t = n = null, u
    }
    return u.scale(1070)
}

function rd(t) {
    return function(n, e) {
        var r = Z(n),
            i = Z(e),
            a = t(r * i);
        return a === 1 / 0 ? [2, 0] : [a * i * G(n), a * G(e)]
    }
}

function Ur(t) {
    return function(n, e) {
        var r = Nt(n * n + e * e),
            i = t(r),
            a = G(i),
            o = Z(i);
        return [An(n * a, r * o), Ht(r && e * a / r)]
    }
}
var id = rd(function(t) {
    return Nt(2 / (1 + t))
});
id.invert = Ur(function(t) {
    return 2 * Ht(t / 2)
});

function A2() {
    return Hn(id).scale(124.75).clipAngle(180 - .001)
}
var ad = rd(function(t) {
    return (t = Rl(t)) && t / G(t)
});
ad.invert = Ur(function(t) {
    return t
});

function C2() {
    return Hn(ad).scale(79.4188).clipAngle(180 - .001)
}

function ya(t, n) {
    return [t, qi(Hf((st + n) / 2))]
}
ya.invert = function(t, n) {
    return [t, 2 * Xe(Ll(n)) - st]
};

function od() {
    return fd(ya).scale(961 / Rt)
}

function fd(t) {
    var n = Hn(t),
        e = n.center,
        r = n.scale,
        i = n.translate,
        a = n.clipExtent,
        o = null,
        f, c, s;
    n.scale = function(d) {
        return arguments.length ? (r(d), u()) : r()
    }, n.translate = function(d) {
        return arguments.length ? (i(d), u()) : i()
    }, n.center = function(d) {
        return arguments.length ? (e(d), u()) : e()
    }, n.clipExtent = function(d) {
        return arguments.length ? (d == null ? o = f = c = s = null : (o = +d[0][0], f = +d[0][1], c = +d[1][0], s = +d[1][1]), u()) : o == null ? null : [
            [o, f],
            [c, s]
        ]
    };

    function u() {
        var d = Q * r(),
            l = n(Zy(n.rotate()).invert([0, 0]));
        return a(o == null ? [
            [l[0] - d, l[1] - d],
            [l[0] + d, l[1] + d]
        ] : t === ya ? [
            [Math.max(l[0] - d, o), f],
            [Math.min(l[0] + d, c), s]
        ] : [
            [o, Math.max(l[1] - d, f)],
            [c, Math.min(l[1] + d, s)]
        ])
    }
    return u()
}

function si(t) {
    return Hf((st + t) / 2)
}

function E2(t, n) {
    var e = Z(t),
        r = t === n ? G(t) : qi(e / Z(n)) / qi(si(n) / si(t)),
        i = e * ja(si(t), r) / r;
    if (!r) return ya;

    function a(o, f) {
        i > 0 ? f < -st + j && (f = -st + j) : f > st - j && (f = st - j);
        var c = i / ja(si(f), r);
        return [c * G(r * o), i - c * Z(r * o)]
    }
    return a.invert = function(o, f) {
        var c = i - f,
            s = Ut(r) * Nt(o * o + c * c),
            u = An(o, ot(c)) * Ut(c);
        return c * r < 0 && (u -= Q * Ut(o) * Ut(c)), [u / r, 2 * Xe(ja(i / s, 1 / r)) - st]
    }, a
}

function N2() {
    return Gf(E2).scale(109.5).parallels([30, 30])
}

function Qi(t, n) {
    return [t, n]
}
Qi.invert = Qi;

function k2() {
    return Hn(Qi).scale(152.63)
}

function I2(t, n) {
    var e = Z(t),
        r = t === n ? G(t) : (e - Z(n)) / (n - t),
        i = e / r + t;
    if (ot(r) < j) return Qi;

    function a(o, f) {
        var c = i - f,
            s = r * o;
        return [c * G(s), i - c * Z(s)]
    }
    return a.invert = function(o, f) {
        var c = i - f,
            s = An(o, ot(c)) * Ut(c);
        return c * r < 0 && (s -= Q * Ut(o) * Ut(c)), [s / r, i - Ut(r) * Nt(o * o + c * c)]
    }, a
}

function D2() {
    return Gf(I2).scale(131.154).center([0, 13.9389])
}
var br = 1.340264,
    yr = -.081106,
    wr = 893e-6,
    vr = .003796,
    Ji = Nt(3) / 2,
    L2 = 12;

function cd(t, n) {
    var e = Ht(Ji * G(n)),
        r = e * e,
        i = r * r * r;
    return [t * Z(e) / (Ji * (br + 3 * yr * r + i * (7 * wr + 9 * vr * r))), e * (br + yr * r + i * (wr + vr * r))]
}
cd.invert = function(t, n) {
    for (var e = n, r = e * e, i = r * r * r, a = 0, o, f, c; a < L2 && (f = e * (br + yr * r + i * (wr + vr * r)) - n, c = br + 3 * yr * r + i * (7 * wr + 9 * vr * r), e -= o = f / c, r = e * e, i = r * r * r, !(ot(o) < Dl)); ++a);
    return [Ji * t * (br + 3 * yr * r + i * (7 * wr + 9 * vr * r)) / Z(e), Ht(G(e) / Ji)]
};

function R2() {
    return Hn(cd).scale(177.158)
}

function ud(t, n) {
    var e = Z(n),
        r = Z(t) * e;
    return [e * G(t) / r, G(n) / r]
}
ud.invert = Ur(Xe);

function F2() {
    return Hn(ud).scale(144.049).clipAngle(60)
}

function sd(t, n) {
    return [Z(n) * G(t), G(n)]
}
sd.invert = Ur(Ht);

function O2() {
    return Hn(sd).scale(249.5).clipAngle(90 + j)
}

function ld(t, n) {
    var e = Z(n),
        r = 1 + Z(t) * e;
    return [e * G(t) / r, G(n) / r]
}
ld.invert = Ur(function(t) {
    return 2 * Xe(t)
});

function P2() {
    return Hn(ld).scale(250).clipAngle(142)
}

function dd(t, n) {
    return [qi(Hf((st + n) / 2)), -t]
}
dd.invert = function(t, n) {
    return [-n, 2 * Xe(Ll(t)) - st]
};

function U2() {
    var t = fd(dd),
        n = t.center,
        e = t.rotate;
    return t.center = function(r) {
        return arguments.length ? n([-r[1], r[0]]) : (r = n(), [r[1], -r[0]])
    }, t.rotate = function(r) {
        return arguments.length ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90])
    }, e([0, 0, 90]).scale(159.155)
}

function ln(t, n) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            this.range(t);
            break;
        default:
            this.range(n).domain(t);
            break
    }
    return this
}

function wa(t, n) {
    switch (arguments.length) {
        case 0:
            break;
        case 1:
            {
                typeof t == "function" ? this.interpolator(t) : this.range(t);
                break
            }
        default:
            {
                this.domain(t),
                typeof n == "function" ? this.interpolator(n) : this.range(n);
                break
            }
    }
    return this
}
const af = Symbol("implicit");

function Xf() {
    var t = new ne,
        n = [],
        e = [],
        r = af;

    function i(a) {
        let o = t.get(a);
        if (o === void 0) {
            if (r !== af) return r;
            t.set(a, o = n.push(a) - 1)
        }
        return e[o % e.length]
    }
    return i.domain = function(a) {
        if (!arguments.length) return n.slice();
        n = [], t = new ne;
        for (const o of a) t.has(o) || t.set(o, n.push(o) - 1);
        return i
    }, i.range = function(a) {
        return arguments.length ? (e = Array.from(a), i) : e.slice()
    }, i.unknown = function(a) {
        return arguments.length ? (r = a, i) : r
    }, i.copy = function() {
        return Xf(n, e).unknown(r)
    }, ln.apply(i, arguments), i
}

function va() {
    var t = Xf().unknown(void 0),
        n = t.domain,
        e = t.range,
        r = 0,
        i = 1,
        a, o, f = !1,
        c = 0,
        s = 0,
        u = .5;
    delete t.unknown;

    function d() {
        var l = n().length,
            h = i < r,
            p = h ? i : r,
            g = h ? r : i;
        a = (g - p) / Math.max(1, l - c + s * 2), f && (a = Math.floor(a)), p += (g - p - a * (l - c)) * u, o = a * (1 - c), f && (p = Math.round(p), o = Math.round(o));
        var m = No(l).map(function(w) {
            return p + a * w
        });
        return e(h ? m.reverse() : m)
    }
    return t.domain = function(l) {
        return arguments.length ? (n(l), d()) : n()
    }, t.range = function(l) {
        return arguments.length ? ([r, i] = l, r = +r, i = +i, d()) : [r, i]
    }, t.rangeRound = function(l) {
        return [r, i] = l, r = +r, i = +i, f = !0, d()
    }, t.bandwidth = function() {
        return o
    }, t.step = function() {
        return a
    }, t.round = function(l) {
        return arguments.length ? (f = !!l, d()) : f
    }, t.padding = function(l) {
        return arguments.length ? (c = Math.min(1, s = +l), d()) : c
    }, t.paddingInner = function(l) {
        return arguments.length ? (c = Math.min(1, l), d()) : c
    }, t.paddingOuter = function(l) {
        return arguments.length ? (s = +l, d()) : s
    }, t.align = function(l) {
        return arguments.length ? (u = Math.max(0, Math.min(1, l)), d()) : u
    }, t.copy = function() {
        return va(n(), [r, i]).round(f).paddingInner(c).paddingOuter(s).align(u)
    }, ln.apply(d(), arguments)
}

function hd(t) {
    var n = t.copy;
    return t.padding = t.paddingOuter, delete t.paddingInner, delete t.paddingOuter, t.copy = function() {
        return hd(n())
    }, t
}

function z2() {
    return hd(va.apply(null, arguments).paddingInner(1))
}

function q2(t) {
    return function() {
        return t
    }
}

function of (t) {
    return +t
}
var _u = [0, 1];

function qt(t) {
    return t
}

function ff(t, n) {
    return (n -= t = +t) ? function(e) {
        return (e - t) / n
    } : q2(isNaN(n) ? NaN : .5)
}

function W2(t, n) {
    var e;
    return t > n && (e = t, t = n, n = e),
        function(r) {
            return Math.max(t, Math.min(n, r))
        }
}

function H2(t, n, e) {
    var r = t[0],
        i = t[1],
        a = n[0],
        o = n[1];
    return i < r ? (r = ff(i, r), a = e(o, a)) : (r = ff(r, i), a = e(a, o)),
        function(f) {
            return a(r(f))
        }
}

function B2(t, n, e) {
    var r = Math.min(t.length, n.length) - 1,
        i = new Array(r),
        a = new Array(r),
        o = -1;
    for (t[r] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++o < r;) i[o] = ff(t[o], t[o + 1]), a[o] = e(n[o], n[o + 1]);
    return function(f) {
        var c = Cf(t, f, 1, r) - 1;
        return a[c](i[c](f))
    }
}

function zr(t, n) {
    return n.domain(t.domain()).range(t.range()).interpolate(t.interpolate()).clamp(t.clamp()).unknown(t.unknown())
}

function xa() {
    var t = _u,
        n = _u,
        e = Pr,
        r, i, a, o = qt,
        f, c, s;

    function u() {
        var l = Math.min(t.length, n.length);
        return o !== qt && (o = W2(t[0], t[l - 1])), f = l > 2 ? B2 : H2, c = s = null, d
    }

    function d(l) {
        return l == null || isNaN(l = +l) ? a : (c || (c = f(t.map(r), n, e)))(r(o(l)))
    }
    return d.invert = function(l) {
            return o(i((s || (s = f(n, t.map(r), xt)))(l)))
        }, d.domain = function(l) {
            return arguments.length ? (t = Array.from(l, of ), u()) : t.slice()
        }, d.range = function(l) {
            return arguments.length ? (n = Array.from(l), u()) : n.slice()
        }, d.rangeRound = function(l) {
            return n = Array.from(l), e = Of, u()
        }, d.clamp = function(l) {
            return arguments.length ? (o = l ? !0 : qt, u()) : o !== qt
        }, d.interpolate = function(l) {
            return arguments.length ? (e = l, u()) : e
        }, d.unknown = function(l) {
            return arguments.length ? (a = l, d) : a
        },
        function(l, h) {
            return r = l, i = h, u()
        }
}

function pd() {
    return xa()(qt, qt)
}

function Y2(t, n, e, r) {
    var i = Co(t, n, e),
        a;
    switch (r = Tr(r ? ? ",f"), r.type) {
        case "s":
            {
                var o = Math.max(Math.abs(t), Math.abs(n));
                return r.precision == null && !isNaN(a = Xy(i, o)) && (r.precision = a),
                Il(r, o)
            }
        case "":
        case "e":
        case "g":
        case "p":
        case "r":
            {
                r.precision == null && !isNaN(a = jy(i, Math.max(Math.abs(t), Math.abs(n)))) && (r.precision = a - (r.type === "e"));
                break
            }
        case "f":
        case "%":
            {
                r.precision == null && !isNaN(a = Gy(i)) && (r.precision = a - (r.type === "%") * 2);
                break
            }
    }
    return Ge(r)
}

function qr(t) {
    var n = t.domain;
    return t.ticks = function(e) {
        var r = n();
        return ki(r[0], r[r.length - 1], e ? ? 10)
    }, t.tickFormat = function(e, r) {
        var i = n();
        return Y2(i[0], i[i.length - 1], e ? ? 10, r)
    }, t.nice = function(e) {
        e == null && (e = 10);
        var r = n(),
            i = 0,
            a = r.length - 1,
            o = r[i],
            f = r[a],
            c, s, u = 10;
        for (f < o && (s = o, o = f, f = s, s = i, i = a, a = s); u-- > 0;) {
            if (s = Ao(o, f, e), s === c) return r[i] = o, r[a] = f, n(r);
            if (s > 0) o = Math.floor(o / s) * s, f = Math.ceil(f / s) * s;
            else if (s < 0) o = Math.ceil(o * s) / s, f = Math.floor(f * s) / s;
            else break;
            c = s
        }
        return t
    }, t
}

function jf() {
    var t = pd();
    return t.copy = function() {
        return zr(t, jf())
    }, ln.apply(t, arguments), qr(t)
}

function gd(t) {
    var n;

    function e(r) {
        return r == null || isNaN(r = +r) ? n : r
    }
    return e.invert = e, e.domain = e.range = function(r) {
        return arguments.length ? (t = Array.from(r, of ), e) : t.slice()
    }, e.unknown = function(r) {
        return arguments.length ? (n = r, e) : n
    }, e.copy = function() {
        return gd(t).unknown(n)
    }, t = arguments.length ? Array.from(t, of ) : [0, 1], qr(e)
}

function md(t, n) {
    t = t.slice();
    var e = 0,
        r = t.length - 1,
        i = t[e],
        a = t[r],
        o;
    return a < i && (o = e, e = r, r = o, o = i, i = a, a = o), t[e] = n.floor(i), t[r] = n.ceil(a), t
}

function Su(t) {
    return Math.log(t)
}

function Au(t) {
    return Math.exp(t)
}

function V2(t) {
    return -Math.log(-t)
}

function G2(t) {
    return -Math.exp(-t)
}

function X2(t) {
    return isFinite(t) ? +("1e" + t) : t < 0 ? 0 : t
}

function j2(t) {
    return t === 10 ? X2 : t === Math.E ? Math.exp : n => Math.pow(t, n)
}

function Z2(t) {
    return t === Math.E ? Math.log : t === 10 && Math.log10 || t === 2 && Math.log2 || (t = Math.log(t), n => Math.log(n) / t)
}

function Cu(t) {
    return (n, e) => -t(-n, e)
}

function bd(t) {
    const n = t(Su, Au),
        e = n.domain;
    let r = 10,
        i, a;

    function o() {
        return i = Z2(r), a = j2(r), e()[0] < 0 ? (i = Cu(i), a = Cu(a), t(V2, G2)) : t(Su, Au), n
    }
    return n.base = function(f) {
        return arguments.length ? (r = +f, o()) : r
    }, n.domain = function(f) {
        return arguments.length ? (e(f), o()) : e()
    }, n.ticks = f => {
        const c = e();
        let s = c[0],
            u = c[c.length - 1];
        const d = u < s;
        d && ([s, u] = [u, s]);
        let l = i(s),
            h = i(u),
            p, g;
        const m = f == null ? 10 : +f;
        let w = [];
        if (!(r % 1) && h - l < m) {
            if (l = Math.floor(l), h = Math.ceil(h), s > 0) {
                for (; l <= h; ++l)
                    for (p = 1; p < r; ++p)
                        if (g = l < 0 ? p / a(-l) : p * a(l), !(g < s)) {
                            if (g > u) break;
                            w.push(g)
                        }
            } else
                for (; l <= h; ++l)
                    for (p = r - 1; p >= 1; --p)
                        if (g = l > 0 ? p / a(-l) : p * a(l), !(g < s)) {
                            if (g > u) break;
                            w.push(g)
                        }
            w.length * 2 < m && (w = ki(s, u, m))
        } else w = ki(l, h, Math.min(h - l, m)).map(a);
        return d ? w.reverse() : w
    }, n.tickFormat = (f, c) => {
        if (f == null && (f = 10), c == null && (c = r === 10 ? "s" : ","), typeof c != "function" && (!(r % 1) && (c = Tr(c)).precision == null && (c.trim = !0), c = Ge(c)), f === 1 / 0) return c;
        const s = Math.max(1, r * f / n.ticks().length);
        return u => {
            let d = u / a(Math.round(i(u)));
            return d * r < r - .5 && (d *= r), d <= s ? c(u) : ""
        }
    }, n.nice = () => e(md(e(), {
        floor: f => a(Math.floor(i(f))),
        ceil: f => a(Math.ceil(i(f)))
    })), n
}

function yd() {
    const t = bd(xa()).domain([1, 10]);
    return t.copy = () => zr(t, yd()).base(t.base()), ln.apply(t, arguments), t
}

function Eu(t) {
    return function(n) {
        return Math.sign(n) * Math.log1p(Math.abs(n / t))
    }
}

function Nu(t) {
    return function(n) {
        return Math.sign(n) * Math.expm1(Math.abs(n)) * t
    }
}

function wd(t) {
    var n = 1,
        e = t(Eu(n), Nu(n));
    return e.constant = function(r) {
        return arguments.length ? t(Eu(n = +r), Nu(n)) : n
    }, qr(e)
}

function vd() {
    var t = wd(xa());
    return t.copy = function() {
        return zr(t, vd()).constant(t.constant())
    }, ln.apply(t, arguments)
}

function ku(t) {
    return function(n) {
        return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t)
    }
}

function K2(t) {
    return t < 0 ? -Math.sqrt(-t) : Math.sqrt(t)
}

function Q2(t) {
    return t < 0 ? -t * t : t * t
}

function xd(t) {
    var n = t(qt, qt),
        e = 1;

    function r() {
        return e === 1 ? t(qt, qt) : e === .5 ? t(K2, Q2) : t(ku(e), ku(1 / e))
    }
    return n.exponent = function(i) {
        return arguments.length ? (e = +i, r()) : e
    }, qr(n)
}

function $d() {
    var t = xd(xa());
    return t.copy = function() {
        return zr(t, $d()).exponent(t.exponent())
    }, ln.apply(t, arguments), t
}

function Md() {
    var t = [],
        n = [],
        e = [],
        r;

    function i() {
        var o = 0,
            f = Math.max(1, n.length);
        for (e = new Array(f - 1); ++o < f;) e[o - 1] = Op(t, o / f);
        return a
    }

    function a(o) {
        return o == null || isNaN(o = +o) ? r : n[Cf(e, o)]
    }
    return a.invertExtent = function(o) {
        var f = n.indexOf(o);
        return f < 0 ? [NaN, NaN] : [f > 0 ? e[f - 1] : t[0], f < e.length ? e[f] : t[t.length - 1]]
    }, a.domain = function(o) {
        if (!arguments.length) return t.slice();
        t = [];
        for (let f of o) f != null && !isNaN(f = +f) && t.push(f);
        return t.sort(Et), i()
    }, a.range = function(o) {
        return arguments.length ? (n = Array.from(o), i()) : n.slice()
    }, a.unknown = function(o) {
        return arguments.length ? (r = o, a) : r
    }, a.quantiles = function() {
        return e.slice()
    }, a.copy = function() {
        return Md().domain(t).range(n).unknown(r)
    }, ln.apply(a, arguments)
}

function Td() {
    var t = [.5],
        n = [0, 1],
        e, r = 1;

    function i(a) {
        return a != null && a <= a ? n[Cf(t, a, 0, r)] : e
    }
    return i.domain = function(a) {
        return arguments.length ? (t = Array.from(a), r = Math.min(t.length, n.length - 1), i) : t.slice()
    }, i.range = function(a) {
        return arguments.length ? (n = Array.from(a), r = Math.min(t.length, n.length - 1), i) : n.slice()
    }, i.invertExtent = function(a) {
        var o = n.indexOf(a);
        return [t[o - 1], t[o]]
    }, i.unknown = function(a) {
        return arguments.length ? (e = a, i) : e
    }, i.copy = function() {
        return Td().domain(t).range(n).unknown(e)
    }, ln.apply(i, arguments)
}
const to = new Date,
    no = new Date;

function pt(t, n, e, r) {
    function i(a) {
        return t(a = arguments.length === 0 ? new Date : new Date(+a)), a
    }
    return i.floor = a => (t(a = new Date(+a)), a), i.ceil = a => (t(a = new Date(a - 1)), n(a, 1), t(a), a), i.round = a => {
        const o = i(a),
            f = i.ceil(a);
        return a - o < f - a ? o : f
    }, i.offset = (a, o) => (n(a = new Date(+a), o == null ? 1 : Math.floor(o)), a), i.range = (a, o, f) => {
        const c = [];
        if (a = i.ceil(a), f = f == null ? 1 : Math.floor(f), !(a < o) || !(f > 0)) return c;
        let s;
        do c.push(s = new Date(+a)), n(a, f), t(a); while (s < a && a < o);
        return c
    }, i.filter = a => pt(o => {
        if (o >= o)
            for (; t(o), !a(o);) o.setTime(o - 1)
    }, (o, f) => {
        if (o >= o)
            if (f < 0)
                for (; ++f <= 0;)
                    for (; n(o, -1), !a(o););
            else
                for (; --f >= 0;)
                    for (; n(o, 1), !a(o););
    }), e && (i.count = (a, o) => (to.setTime(+a), no.setTime(+o), t(to), t(no), Math.floor(e(to, no))), i.every = a => (a = Math.floor(a), !isFinite(a) || !(a > 0) ? null : a > 1 ? i.filter(r ? o => r(o) % a === 0 : o => i.count(0, o) % a === 0) : i)), i
}
const ta = pt(() => {}, (t, n) => {
    t.setTime(+t + n)
}, (t, n) => n - t);
ta.every = t => (t = Math.floor(t), !isFinite(t) || !(t > 0) ? null : t > 1 ? pt(n => {
    n.setTime(Math.floor(n / t) * t)
}, (n, e) => {
    n.setTime(+n + e * t)
}, (n, e) => (e - n) / t) : ta);
ta.range;
const xn = 1e3,
    Wt = xn * 60,
    $n = Wt * 60,
    Cn = $n * 24,
    Zf = Cn * 7,
    Iu = Cn * 30,
    eo = Cn * 365,
    Gt = pt(t => {
        t.setTime(t - t.getMilliseconds())
    }, (t, n) => {
        t.setTime(+t + n * xn)
    }, (t, n) => (n - t) / xn, t => t.getUTCSeconds());
Gt.range;
const Wr = pt(t => {
    t.setTime(t - t.getMilliseconds() - t.getSeconds() * xn)
}, (t, n) => {
    t.setTime(+t + n * Wt)
}, (t, n) => (n - t) / Wt, t => t.getMinutes());
Wr.range;
const Hr = pt(t => {
    t.setUTCSeconds(0, 0)
}, (t, n) => {
    t.setTime(+t + n * Wt)
}, (t, n) => (n - t) / Wt, t => t.getUTCMinutes());
Hr.range;
const Br = pt(t => {
    t.setTime(t - t.getMilliseconds() - t.getSeconds() * xn - t.getMinutes() * Wt)
}, (t, n) => {
    t.setTime(+t + n * $n)
}, (t, n) => (n - t) / $n, t => t.getHours());
Br.range;
const Yr = pt(t => {
    t.setUTCMinutes(0, 0, 0)
}, (t, n) => {
    t.setTime(+t + n * $n)
}, (t, n) => (n - t) / $n, t => t.getUTCHours());
Yr.range;
const se = pt(t => t.setHours(0, 0, 0, 0), (t, n) => t.setDate(t.getDate() + n), (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * Wt) / Cn, t => t.getDate() - 1);
se.range;
const $a = pt(t => {
    t.setUTCHours(0, 0, 0, 0)
}, (t, n) => {
    t.setUTCDate(t.getUTCDate() + n)
}, (t, n) => (n - t) / Cn, t => t.getUTCDate() - 1);
$a.range;
const Ma = pt(t => {
    t.setUTCHours(0, 0, 0, 0)
}, (t, n) => {
    t.setUTCDate(t.getUTCDate() + n)
}, (t, n) => (n - t) / Cn, t => Math.floor(t / Cn));
Ma.range;

function le(t) {
    return pt(n => {
        n.setDate(n.getDate() - (n.getDay() + 7 - t) % 7), n.setHours(0, 0, 0, 0)
    }, (n, e) => {
        n.setDate(n.getDate() + e * 7)
    }, (n, e) => (e - n - (e.getTimezoneOffset() - n.getTimezoneOffset()) * Wt) / Zf)
}
const Fe = le(0),
    Ar = le(1),
    _d = le(2),
    Sd = le(3),
    fe = le(4),
    Ad = le(5),
    Cd = le(6);
Fe.range;
Ar.range;
_d.range;
Sd.range;
fe.range;
Ad.range;
Cd.range;

function de(t) {
    return pt(n => {
        n.setUTCDate(n.getUTCDate() - (n.getUTCDay() + 7 - t) % 7), n.setUTCHours(0, 0, 0, 0)
    }, (n, e) => {
        n.setUTCDate(n.getUTCDate() + e * 7)
    }, (n, e) => (e - n) / Zf)
}
const Oe = de(0),
    Cr = de(1),
    Ed = de(2),
    Nd = de(3),
    ce = de(4),
    kd = de(5),
    Id = de(6);
Oe.range;
Cr.range;
Ed.range;
Nd.range;
ce.range;
kd.range;
Id.range;
const Vr = pt(t => {
    t.setDate(1), t.setHours(0, 0, 0, 0)
}, (t, n) => {
    t.setMonth(t.getMonth() + n)
}, (t, n) => n.getMonth() - t.getMonth() + (n.getFullYear() - t.getFullYear()) * 12, t => t.getMonth());
Vr.range;
const Gr = pt(t => {
    t.setUTCDate(1), t.setUTCHours(0, 0, 0, 0)
}, (t, n) => {
    t.setUTCMonth(t.getUTCMonth() + n)
}, (t, n) => n.getUTCMonth() - t.getUTCMonth() + (n.getUTCFullYear() - t.getUTCFullYear()) * 12, t => t.getUTCMonth());
Gr.range;
const Zt = pt(t => {
    t.setMonth(0, 1), t.setHours(0, 0, 0, 0)
}, (t, n) => {
    t.setFullYear(t.getFullYear() + n)
}, (t, n) => n.getFullYear() - t.getFullYear(), t => t.getFullYear());
Zt.every = t => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : pt(n => {
    n.setFullYear(Math.floor(n.getFullYear() / t) * t), n.setMonth(0, 1), n.setHours(0, 0, 0, 0)
}, (n, e) => {
    n.setFullYear(n.getFullYear() + e * t)
});
Zt.range;
const Kt = pt(t => {
    t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0)
}, (t, n) => {
    t.setUTCFullYear(t.getUTCFullYear() + n)
}, (t, n) => n.getUTCFullYear() - t.getUTCFullYear(), t => t.getUTCFullYear());
Kt.every = t => !isFinite(t = Math.floor(t)) || !(t > 0) ? null : pt(n => {
    n.setUTCFullYear(Math.floor(n.getUTCFullYear() / t) * t), n.setUTCMonth(0, 1), n.setUTCHours(0, 0, 0, 0)
}, (n, e) => {
    n.setUTCFullYear(n.getUTCFullYear() + e * t)
});
Kt.range;

function Dd(t, n, e, r, i, a) {
    const o = [
        [Gt, 1, xn],
        [Gt, 5, 5 * xn],
        [Gt, 15, 15 * xn],
        [Gt, 30, 30 * xn],
        [a, 1, Wt],
        [a, 5, 5 * Wt],
        [a, 15, 15 * Wt],
        [a, 30, 30 * Wt],
        [i, 1, $n],
        [i, 3, 3 * $n],
        [i, 6, 6 * $n],
        [i, 12, 12 * $n],
        [r, 1, Cn],
        [r, 2, 2 * Cn],
        [e, 1, Zf],
        [n, 1, Iu],
        [n, 3, 3 * Iu],
        [t, 1, eo]
    ];

    function f(s, u, d) {
        const l = u < s;
        l && ([s, u] = [u, s]);
        const h = d && typeof d.range == "function" ? d : c(s, u, d),
            p = h ? h.range(s, +u + 1) : [];
        return l ? p.reverse() : p
    }

    function c(s, u, d) {
        const l = Math.abs(u - s) / d,
            h = fa(([, , m]) => m).right(o, l);
        if (h === o.length) return t.every(Co(s / eo, u / eo, d));
        if (h === 0) return ta.every(Math.max(Co(s, u, d), 1));
        const [p, g] = o[l / o[h - 1][2] < o[h][2] / l ? h - 1 : h];
        return p.every(g)
    }
    return [f, c]
}
const [J2, t6] = Dd(Kt, Gr, Oe, Ma, Yr, Hr), [n6, e6] = Dd(Zt, Vr, Fe, se, Br, Wr);

function ro(t) {
    if (0 <= t.y && t.y < 100) {
        var n = new Date(-1, t.m, t.d, t.H, t.M, t.S, t.L);
        return n.setFullYear(t.y), n
    }
    return new Date(t.y, t.m, t.d, t.H, t.M, t.S, t.L)
}

function io(t) {
    if (0 <= t.y && t.y < 100) {
        var n = new Date(Date.UTC(-1, t.m, t.d, t.H, t.M, t.S, t.L));
        return n.setUTCFullYear(t.y), n
    }
    return new Date(Date.UTC(t.y, t.m, t.d, t.H, t.M, t.S, t.L))
}

function rr(t, n, e) {
    return {
        y: t,
        m: n,
        d: e,
        H: 0,
        M: 0,
        S: 0,
        L: 0
    }
}

function r6(t) {
    var n = t.dateTime,
        e = t.date,
        r = t.time,
        i = t.periods,
        a = t.days,
        o = t.shortDays,
        f = t.months,
        c = t.shortMonths,
        s = ir(i),
        u = ar(i),
        d = ir(a),
        l = ar(a),
        h = ir(o),
        p = ar(o),
        g = ir(f),
        m = ar(f),
        w = ir(c),
        y = ar(c),
        v = {
            a: D,
            A: H,
            b: k,
            B: U,
            c: null,
            d: Pu,
            e: Pu,
            f: S6,
            g: F6,
            G: P6,
            H: M6,
            I: T6,
            j: _6,
            L: Ld,
            m: A6,
            M: C6,
            p: z,
            q: B,
            Q: qu,
            s: Wu,
            S: E6,
            u: N6,
            U: k6,
            V: I6,
            w: D6,
            W: L6,
            x: null,
            X: null,
            y: R6,
            Y: O6,
            Z: U6,
            "%": zu
        },
        b = {
            a: q,
            A: K,
            b: J,
            B: tt,
            c: null,
            d: Uu,
            e: Uu,
            f: H6,
            g: J6,
            G: n8,
            H: z6,
            I: q6,
            j: W6,
            L: Fd,
            m: B6,
            M: Y6,
            p: P,
            q: nt,
            Q: qu,
            s: Wu,
            S: V6,
            u: G6,
            U: X6,
            V: j6,
            w: Z6,
            W: K6,
            x: null,
            X: null,
            y: Q6,
            Y: t8,
            Z: e8,
            "%": zu
        },
        x = {
            a: N,
            A: T,
            b: I,
            B: F,
            c: R,
            d: Fu,
            e: Fu,
            f: w6,
            g: Ru,
            G: Lu,
            H: Ou,
            I: Ou,
            j: g6,
            L: y6,
            m: p6,
            M: m6,
            p: A,
            q: h6,
            Q: x6,
            s: $6,
            S: b6,
            u: c6,
            U: u6,
            V: s6,
            w: f6,
            W: l6,
            x: S,
            X: L,
            y: Ru,
            Y: Lu,
            Z: d6,
            "%": v6
        };
    v.x = $(e, v), v.X = $(r, v), v.c = $(n, v), b.x = $(e, b), b.X = $(r, b), b.c = $(n, b);

    function $(E, O) {
        return function(W) {
            var C = [],
                rt = -1,
                Y = 0,
                ft = E.length,
                at, dt, In;
            for (W instanceof Date || (W = new Date(+W)); ++rt < ft;) E.charCodeAt(rt) === 37 && (C.push(E.slice(Y, rt)), (dt = Du[at = E.charAt(++rt)]) != null ? at = E.charAt(++rt) : dt = at === "e" ? " " : "0", (In = O[at]) && (at = In(W, dt)), C.push(at), Y = rt + 1);
            return C.push(E.slice(Y, rt)), C.join("")
        }
    }

    function M(E, O) {
        return function(W) {
            var C = rr(1900, void 0, 1),
                rt = _(C, E, W += "", 0),
                Y, ft;
            if (rt != W.length) return null;
            if ("Q" in C) return new Date(C.Q);
            if ("s" in C) return new Date(C.s * 1e3 + ("L" in C ? C.L : 0));
            if (O && !("Z" in C) && (C.Z = 0), "p" in C && (C.H = C.H % 12 + C.p * 12), C.m === void 0 && (C.m = "q" in C ? C.q : 0), "V" in C) {
                if (C.V < 1 || C.V > 53) return null;
                "w" in C || (C.w = 1), "Z" in C ? (Y = io(rr(C.y, 0, 1)), ft = Y.getUTCDay(), Y = ft > 4 || ft === 0 ? Cr.ceil(Y) : Cr(Y), Y = $a.offset(Y, (C.V - 1) * 7), C.y = Y.getUTCFullYear(), C.m = Y.getUTCMonth(), C.d = Y.getUTCDate() + (C.w + 6) % 7) : (Y = ro(rr(C.y, 0, 1)), ft = Y.getDay(), Y = ft > 4 || ft === 0 ? Ar.ceil(Y) : Ar(Y), Y = se.offset(Y, (C.V - 1) * 7), C.y = Y.getFullYear(), C.m = Y.getMonth(), C.d = Y.getDate() + (C.w + 6) % 7)
            } else("W" in C || "U" in C) && ("w" in C || (C.w = "u" in C ? C.u % 7 : "W" in C ? 1 : 0), ft = "Z" in C ? io(rr(C.y, 0, 1)).getUTCDay() : ro(rr(C.y, 0, 1)).getDay(), C.m = 0, C.d = "W" in C ? (C.w + 6) % 7 + C.W * 7 - (ft + 5) % 7 : C.w + C.U * 7 - (ft + 6) % 7);
            return "Z" in C ? (C.H += C.Z / 100 | 0, C.M += C.Z % 100, io(C)) : ro(C)
        }
    }

    function _(E, O, W, C) {
        for (var rt = 0, Y = O.length, ft = W.length, at, dt; rt < Y;) {
            if (C >= ft) return -1;
            if (at = O.charCodeAt(rt++), at === 37) {
                if (at = O.charAt(rt++), dt = x[at in Du ? O.charAt(rt++) : at], !dt || (C = dt(E, W, C)) < 0) return -1
            } else if (at != W.charCodeAt(C++)) return -1
        }
        return C
    }

    function A(E, O, W) {
        var C = s.exec(O.slice(W));
        return C ? (E.p = u.get(C[0].toLowerCase()), W + C[0].length) : -1
    }

    function N(E, O, W) {
        var C = h.exec(O.slice(W));
        return C ? (E.w = p.get(C[0].toLowerCase()), W + C[0].length) : -1
    }

    function T(E, O, W) {
        var C = d.exec(O.slice(W));
        return C ? (E.w = l.get(C[0].toLowerCase()), W + C[0].length) : -1
    }

    function I(E, O, W) {
        var C = w.exec(O.slice(W));
        return C ? (E.m = y.get(C[0].toLowerCase()), W + C[0].length) : -1
    }

    function F(E, O, W) {
        var C = g.exec(O.slice(W));
        return C ? (E.m = m.get(C[0].toLowerCase()), W + C[0].length) : -1
    }

    function R(E, O, W) {
        return _(E, n, O, W)
    }

    function S(E, O, W) {
        return _(E, e, O, W)
    }

    function L(E, O, W) {
        return _(E, r, O, W)
    }

    function D(E) {
        return o[E.getDay()]
    }

    function H(E) {
        return a[E.getDay()]
    }

    function k(E) {
        return c[E.getMonth()]
    }

    function U(E) {
        return f[E.getMonth()]
    }

    function z(E) {
        return i[+(E.getHours() >= 12)]
    }

    function B(E) {
        return 1 + ~~(E.getMonth() / 3)
    }

    function q(E) {
        return o[E.getUTCDay()]
    }

    function K(E) {
        return a[E.getUTCDay()]
    }

    function J(E) {
        return c[E.getUTCMonth()]
    }

    function tt(E) {
        return f[E.getUTCMonth()]
    }

    function P(E) {
        return i[+(E.getUTCHours() >= 12)]
    }

    function nt(E) {
        return 1 + ~~(E.getUTCMonth() / 3)
    }
    return {
        format: function(E) {
            var O = $(E += "", v);
            return O.toString = function() {
                return E
            }, O
        },
        parse: function(E) {
            var O = M(E += "", !1);
            return O.toString = function() {
                return E
            }, O
        },
        utcFormat: function(E) {
            var O = $(E += "", b);
            return O.toString = function() {
                return E
            }, O
        },
        utcParse: function(E) {
            var O = M(E += "", !0);
            return O.toString = function() {
                return E
            }, O
        }
    }
}
var Du = {
        "-": "",
        _: " ",
        0: "0"
    },
    wt = /^\s*\d+/,
    i6 = /^%/,
    a6 = /[\\^$*+?|[\]().{}]/g;

function et(t, n, e) {
    var r = t < 0 ? "-" : "",
        i = (r ? -t : t) + "",
        a = i.length;
    return r + (a < e ? new Array(e - a + 1).join(n) + i : i)
}

function o6(t) {
    return t.replace(a6, "\\$&")
}

function ir(t) {
    return new RegExp("^(?:" + t.map(o6).join("|") + ")", "i")
}

function ar(t) {
    return new Map(t.map((n, e) => [n.toLowerCase(), e]))
}

function f6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 1));
    return r ? (t.w = +r[0], e + r[0].length) : -1
}

function c6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 1));
    return r ? (t.u = +r[0], e + r[0].length) : -1
}

function u6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.U = +r[0], e + r[0].length) : -1
}

function s6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.V = +r[0], e + r[0].length) : -1
}

function l6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.W = +r[0], e + r[0].length) : -1
}

function Lu(t, n, e) {
    var r = wt.exec(n.slice(e, e + 4));
    return r ? (t.y = +r[0], e + r[0].length) : -1
}

function Ru(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), e + r[0].length) : -1
}

function d6(t, n, e) {
    var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(n.slice(e, e + 6));
    return r ? (t.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), e + r[0].length) : -1
}

function h6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 1));
    return r ? (t.q = r[0] * 3 - 3, e + r[0].length) : -1
}

function p6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.m = r[0] - 1, e + r[0].length) : -1
}

function Fu(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.d = +r[0], e + r[0].length) : -1
}

function g6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 3));
    return r ? (t.m = 0, t.d = +r[0], e + r[0].length) : -1
}

function Ou(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.H = +r[0], e + r[0].length) : -1
}

function m6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.M = +r[0], e + r[0].length) : -1
}

function b6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 2));
    return r ? (t.S = +r[0], e + r[0].length) : -1
}

function y6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 3));
    return r ? (t.L = +r[0], e + r[0].length) : -1
}

function w6(t, n, e) {
    var r = wt.exec(n.slice(e, e + 6));
    return r ? (t.L = Math.floor(r[0] / 1e3), e + r[0].length) : -1
}

function v6(t, n, e) {
    var r = i6.exec(n.slice(e, e + 1));
    return r ? e + r[0].length : -1
}

function x6(t, n, e) {
    var r = wt.exec(n.slice(e));
    return r ? (t.Q = +r[0], e + r[0].length) : -1
}

function $6(t, n, e) {
    var r = wt.exec(n.slice(e));
    return r ? (t.s = +r[0], e + r[0].length) : -1
}

function Pu(t, n) {
    return et(t.getDate(), n, 2)
}

function M6(t, n) {
    return et(t.getHours(), n, 2)
}

function T6(t, n) {
    return et(t.getHours() % 12 || 12, n, 2)
}

function _6(t, n) {
    return et(1 + se.count(Zt(t), t), n, 3)
}

function Ld(t, n) {
    return et(t.getMilliseconds(), n, 3)
}

function S6(t, n) {
    return Ld(t, n) + "000"
}

function A6(t, n) {
    return et(t.getMonth() + 1, n, 2)
}

function C6(t, n) {
    return et(t.getMinutes(), n, 2)
}

function E6(t, n) {
    return et(t.getSeconds(), n, 2)
}

function N6(t) {
    var n = t.getDay();
    return n === 0 ? 7 : n
}

function k6(t, n) {
    return et(Fe.count(Zt(t) - 1, t), n, 2)
}

function Rd(t) {
    var n = t.getDay();
    return n >= 4 || n === 0 ? fe(t) : fe.ceil(t)
}

function I6(t, n) {
    return t = Rd(t), et(fe.count(Zt(t), t) + (Zt(t).getDay() === 4), n, 2)
}

function D6(t) {
    return t.getDay()
}

function L6(t, n) {
    return et(Ar.count(Zt(t) - 1, t), n, 2)
}

function R6(t, n) {
    return et(t.getFullYear() % 100, n, 2)
}

function F6(t, n) {
    return t = Rd(t), et(t.getFullYear() % 100, n, 2)
}

function O6(t, n) {
    return et(t.getFullYear() % 1e4, n, 4)
}

function P6(t, n) {
    var e = t.getDay();
    return t = e >= 4 || e === 0 ? fe(t) : fe.ceil(t), et(t.getFullYear() % 1e4, n, 4)
}

function U6(t) {
    var n = t.getTimezoneOffset();
    return (n > 0 ? "-" : (n *= -1, "+")) + et(n / 60 | 0, "0", 2) + et(n % 60, "0", 2)
}

function Uu(t, n) {
    return et(t.getUTCDate(), n, 2)
}

function z6(t, n) {
    return et(t.getUTCHours(), n, 2)
}

function q6(t, n) {
    return et(t.getUTCHours() % 12 || 12, n, 2)
}

function W6(t, n) {
    return et(1 + $a.count(Kt(t), t), n, 3)
}

function Fd(t, n) {
    return et(t.getUTCMilliseconds(), n, 3)
}

function H6(t, n) {
    return Fd(t, n) + "000"
}

function B6(t, n) {
    return et(t.getUTCMonth() + 1, n, 2)
}

function Y6(t, n) {
    return et(t.getUTCMinutes(), n, 2)
}

function V6(t, n) {
    return et(t.getUTCSeconds(), n, 2)
}

function G6(t) {
    var n = t.getUTCDay();
    return n === 0 ? 7 : n
}

function X6(t, n) {
    return et(Oe.count(Kt(t) - 1, t), n, 2)
}

function Od(t) {
    var n = t.getUTCDay();
    return n >= 4 || n === 0 ? ce(t) : ce.ceil(t)
}

function j6(t, n) {
    return t = Od(t), et(ce.count(Kt(t), t) + (Kt(t).getUTCDay() === 4), n, 2)
}

function Z6(t) {
    return t.getUTCDay()
}

function K6(t, n) {
    return et(Cr.count(Kt(t) - 1, t), n, 2)
}

function Q6(t, n) {
    return et(t.getUTCFullYear() % 100, n, 2)
}

function J6(t, n) {
    return t = Od(t), et(t.getUTCFullYear() % 100, n, 2)
}

function t8(t, n) {
    return et(t.getUTCFullYear() % 1e4, n, 4)
}

function n8(t, n) {
    var e = t.getUTCDay();
    return t = e >= 4 || e === 0 ? ce(t) : ce.ceil(t), et(t.getUTCFullYear() % 1e4, n, 4)
}

function e8() {
    return "+0000"
}

function zu() {
    return "%"
}

function qu(t) {
    return +t
}

function Wu(t) {
    return Math.floor(+t / 1e3)
}
var we, Kf, Xr;
r8({
    dateTime: "%x, %X",
    date: "%-m/%-d/%Y",
    time: "%-I:%M:%S %p",
    periods: ["AM", "PM"],
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});

function r8(t) {
    return we = r6(t), Kf = we.format, we.parse, Xr = we.utcFormat, we.utcParse, we
}

function i8(t) {
    return new Date(t)
}

function a8(t) {
    return t instanceof Date ? +t : +new Date(+t)
}

function Qf(t, n, e, r, i, a, o, f, c, s) {
    var u = pd(),
        d = u.invert,
        l = u.domain,
        h = s(".%L"),
        p = s(":%S"),
        g = s("%I:%M"),
        m = s("%I %p"),
        w = s("%a %d"),
        y = s("%b %d"),
        v = s("%B"),
        b = s("%Y");

    function x($) {
        return (c($) < $ ? h : f($) < $ ? p : o($) < $ ? g : a($) < $ ? m : r($) < $ ? i($) < $ ? w : y : e($) < $ ? v : b)($)
    }
    return u.invert = function($) {
        return new Date(d($))
    }, u.domain = function($) {
        return arguments.length ? l(Array.from($, a8)) : l().map(i8)
    }, u.ticks = function($) {
        var M = l();
        return t(M[0], M[M.length - 1], $ ? ? 10)
    }, u.tickFormat = function($, M) {
        return M == null ? x : s(M)
    }, u.nice = function($) {
        var M = l();
        return (!$ || typeof $.range != "function") && ($ = n(M[0], M[M.length - 1], $ ? ? 10)), $ ? l(md(M, $)) : u
    }, u.copy = function() {
        return zr(u, Qf(t, n, e, r, i, a, o, f, c, s))
    }, u
}

function o8() {
    return ln.apply(Qf(n6, e6, Zt, Vr, Fe, se, Br, Wr, Gt, Kf).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments)
}

function f8() {
    return ln.apply(Qf(J2, t6, Kt, Gr, Oe, $a, Yr, Hr, Gt, Xr).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments)
}

function Ta(t, n) {
    return n.domain(t.domain()).interpolator(t.interpolator()).clamp(t.clamp()).unknown(t.unknown())
}

function _a() {
    var t = 0,
        n = .5,
        e = 1,
        r = 1,
        i, a, o, f, c, s = qt,
        u, d = !1,
        l;

    function h(g) {
        return isNaN(g = +g) ? l : (g = .5 + ((g = +u(g)) - a) * (r * g < r * a ? f : c), s(d ? Math.max(0, Math.min(1, g)) : g))
    }
    h.domain = function(g) {
        return arguments.length ? ([t, n, e] = g, i = u(t = +t), a = u(n = +n), o = u(e = +e), f = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, h) : [t, n, e]
    }, h.clamp = function(g) {
        return arguments.length ? (d = !!g, h) : d
    }, h.interpolator = function(g) {
        return arguments.length ? (s = g, h) : s
    };

    function p(g) {
        return function(m) {
            var w, y, v;
            return arguments.length ? ([w, y, v] = m, s = ha(g, [w, y, v]), h) : [s(0), s(.5), s(1)]
        }
    }
    return h.range = p(Pr), h.rangeRound = p(Of), h.unknown = function(g) {
            return arguments.length ? (l = g, h) : l
        },
        function(g) {
            return u = g, i = g(t), a = g(n), o = g(e), f = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, h
        }
}

function Pd() {
    var t = qr(_a()(qt));
    return t.copy = function() {
        return Ta(t, Pd())
    }, wa.apply(t, arguments)
}

function Ud() {
    var t = bd(_a()).domain([.1, 1, 10]);
    return t.copy = function() {
        return Ta(t, Ud()).base(t.base())
    }, wa.apply(t, arguments)
}

function zd() {
    var t = wd(_a());
    return t.copy = function() {
        return Ta(t, zd()).constant(t.constant())
    }, wa.apply(t, arguments)
}

function qd() {
    var t = xd(_a());
    return t.copy = function() {
        return Ta(t, qd()).exponent(t.exponent())
    }, wa.apply(t, arguments)
}

function X(t) {
    for (var n = t.length / 6 | 0, e = new Array(n), r = 0; r < n;) e[r] = "#" + t.slice(r * 6, ++r * 6);
    return e
}
const c8 = X("1f77b4ff7f0e2ca02cd627289467bd8c564be377c27f7f7fbcbd2217becf"),
    u8 = X("7fc97fbeaed4fdc086ffff99386cb0f0027fbf5b17666666"),
    s8 = X("1b9e77d95f027570b3e7298a66a61ee6ab02a6761d666666"),
    l8 = X("4269d0efb118ff725c6cc5b03ca951ff8ab7a463f297bbf59c6b4e9498a0"),
    d8 = X("a6cee31f78b4b2df8a33a02cfb9a99e31a1cfdbf6fff7f00cab2d66a3d9affff99b15928"),
    h8 = X("fbb4aeb3cde3ccebc5decbe4fed9a6ffffcce5d8bdfddaecf2f2f2"),
    p8 = X("b3e2cdfdcdaccbd5e8f4cae4e6f5c9fff2aef1e2cccccccc"),
    g8 = X("e41a1c377eb84daf4a984ea3ff7f00ffff33a65628f781bf999999"),
    m8 = X("66c2a5fc8d628da0cbe78ac3a6d854ffd92fe5c494b3b3b3"),
    b8 = X("8dd3c7ffffb3bebadafb807280b1d3fdb462b3de69fccde5d9d9d9bc80bdccebc5ffed6f"),
    y8 = X("4e79a7f28e2ce1575976b7b259a14fedc949af7aa1ff9da79c755fbab0ab"),
    ct = t => Km(t[t.length - 1]);
var Wd = new Array(3).concat("d8b365f5f5f55ab4ac", "a6611adfc27d80cdc1018571", "a6611adfc27df5f5f580cdc1018571", "8c510ad8b365f6e8c3c7eae55ab4ac01665e", "8c510ad8b365f6e8c3f5f5f5c7eae55ab4ac01665e", "8c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e", "8c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e", "5430058c510abf812ddfc27df6e8c3c7eae580cdc135978f01665e003c30", "5430058c510abf812ddfc27df6e8c3f5f5f5c7eae580cdc135978f01665e003c30").map(X);
const Hd = ct(Wd);
var Bd = new Array(3).concat("af8dc3f7f7f77fbf7b", "7b3294c2a5cfa6dba0008837", "7b3294c2a5cff7f7f7a6dba0008837", "762a83af8dc3e7d4e8d9f0d37fbf7b1b7837", "762a83af8dc3e7d4e8f7f7f7d9f0d37fbf7b1b7837", "762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b7837", "762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b7837", "40004b762a839970abc2a5cfe7d4e8d9f0d3a6dba05aae611b783700441b", "40004b762a839970abc2a5cfe7d4e8f7f7f7d9f0d3a6dba05aae611b783700441b").map(X);
const Yd = ct(Bd);
var Vd = new Array(3).concat("e9a3c9f7f7f7a1d76a", "d01c8bf1b6dab8e1864dac26", "d01c8bf1b6daf7f7f7b8e1864dac26", "c51b7de9a3c9fde0efe6f5d0a1d76a4d9221", "c51b7de9a3c9fde0eff7f7f7e6f5d0a1d76a4d9221", "c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221", "c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221", "8e0152c51b7dde77aef1b6dafde0efe6f5d0b8e1867fbc414d9221276419", "8e0152c51b7dde77aef1b6dafde0eff7f7f7e6f5d0b8e1867fbc414d9221276419").map(X);
const Gd = ct(Vd);
var Xd = new Array(3).concat("998ec3f7f7f7f1a340", "5e3c99b2abd2fdb863e66101", "5e3c99b2abd2f7f7f7fdb863e66101", "542788998ec3d8daebfee0b6f1a340b35806", "542788998ec3d8daebf7f7f7fee0b6f1a340b35806", "5427888073acb2abd2d8daebfee0b6fdb863e08214b35806", "5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b35806", "2d004b5427888073acb2abd2d8daebfee0b6fdb863e08214b358067f3b08", "2d004b5427888073acb2abd2d8daebf7f7f7fee0b6fdb863e08214b358067f3b08").map(X);
const jd = ct(Xd);
var cf = new Array(3).concat("ef8a62f7f7f767a9cf", "ca0020f4a58292c5de0571b0", "ca0020f4a582f7f7f792c5de0571b0", "b2182bef8a62fddbc7d1e5f067a9cf2166ac", "b2182bef8a62fddbc7f7f7f7d1e5f067a9cf2166ac", "b2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac", "b2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac", "67001fb2182bd6604df4a582fddbc7d1e5f092c5de4393c32166ac053061", "67001fb2182bd6604df4a582fddbc7f7f7f7d1e5f092c5de4393c32166ac053061").map(X);
const na = ct(cf);
var Zd = new Array(3).concat("ef8a62ffffff999999", "ca0020f4a582bababa404040", "ca0020f4a582ffffffbababa404040", "b2182bef8a62fddbc7e0e0e09999994d4d4d", "b2182bef8a62fddbc7ffffffe0e0e09999994d4d4d", "b2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d", "b2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d", "67001fb2182bd6604df4a582fddbc7e0e0e0bababa8787874d4d4d1a1a1a", "67001fb2182bd6604df4a582fddbc7ffffffe0e0e0bababa8787874d4d4d1a1a1a").map(X);
const Kd = ct(Zd);
var uf = new Array(3).concat("fc8d59ffffbf91bfdb", "d7191cfdae61abd9e92c7bb6", "d7191cfdae61ffffbfabd9e92c7bb6", "d73027fc8d59fee090e0f3f891bfdb4575b4", "d73027fc8d59fee090ffffbfe0f3f891bfdb4575b4", "d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4", "d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4", "a50026d73027f46d43fdae61fee090e0f3f8abd9e974add14575b4313695", "a50026d73027f46d43fdae61fee090ffffbfe0f3f8abd9e974add14575b4313695").map(X);
const ea = ct(uf);
var Qd = new Array(3).concat("fc8d59ffffbf91cf60", "d7191cfdae61a6d96a1a9641", "d7191cfdae61ffffbfa6d96a1a9641", "d73027fc8d59fee08bd9ef8b91cf601a9850", "d73027fc8d59fee08bffffbfd9ef8b91cf601a9850", "d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850", "d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850", "a50026d73027f46d43fdae61fee08bd9ef8ba6d96a66bd631a9850006837", "a50026d73027f46d43fdae61fee08bffffbfd9ef8ba6d96a66bd631a9850006837").map(X);
const Jd = ct(Qd);
var t0 = new Array(3).concat("fc8d59ffffbf99d594", "d7191cfdae61abdda42b83ba", "d7191cfdae61ffffbfabdda42b83ba", "d53e4ffc8d59fee08be6f59899d5943288bd", "d53e4ffc8d59fee08bffffbfe6f59899d5943288bd", "d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd", "d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd", "9e0142d53e4ff46d43fdae61fee08be6f598abdda466c2a53288bd5e4fa2", "9e0142d53e4ff46d43fdae61fee08bffffbfe6f598abdda466c2a53288bd5e4fa2").map(X);
const n0 = ct(t0);
var e0 = new Array(3).concat("e5f5f999d8c92ca25f", "edf8fbb2e2e266c2a4238b45", "edf8fbb2e2e266c2a42ca25f006d2c", "edf8fbccece699d8c966c2a42ca25f006d2c", "edf8fbccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45005824", "f7fcfde5f5f9ccece699d8c966c2a441ae76238b45006d2c00441b").map(X);
const r0 = ct(e0);
var i0 = new Array(3).concat("e0ecf49ebcda8856a7", "edf8fbb3cde38c96c688419d", "edf8fbb3cde38c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68856a7810f7c", "edf8fbbfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d6e016b", "f7fcfde0ecf4bfd3e69ebcda8c96c68c6bb188419d810f7c4d004b").map(X);
const a0 = ct(i0);
var o0 = new Array(3).concat("e0f3dba8ddb543a2ca", "f0f9e8bae4bc7bccc42b8cbe", "f0f9e8bae4bc7bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc443a2ca0868ac", "f0f9e8ccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe08589e", "f7fcf0e0f3dbccebc5a8ddb57bccc44eb3d32b8cbe0868ac084081").map(X);
const f0 = ct(o0);
var c0 = new Array(3).concat("fee8c8fdbb84e34a33", "fef0d9fdcc8afc8d59d7301f", "fef0d9fdcc8afc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59e34a33b30000", "fef0d9fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301f990000", "fff7ecfee8c8fdd49efdbb84fc8d59ef6548d7301fb300007f0000").map(X);
const u0 = ct(c0);
var s0 = new Array(3).concat("ece2f0a6bddb1c9099", "f6eff7bdc9e167a9cf02818a", "f6eff7bdc9e167a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf1c9099016c59", "f6eff7d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016450", "fff7fbece2f0d0d1e6a6bddb67a9cf3690c002818a016c59014636").map(X);
const l0 = ct(s0);
var d0 = new Array(3).concat("ece7f2a6bddb2b8cbe", "f1eef6bdc9e174a9cf0570b0", "f1eef6bdc9e174a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf2b8cbe045a8d", "f1eef6d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0034e7b", "fff7fbece7f2d0d1e6a6bddb74a9cf3690c00570b0045a8d023858").map(X);
const h0 = ct(d0);
var p0 = new Array(3).concat("e7e1efc994c7dd1c77", "f1eef6d7b5d8df65b0ce1256", "f1eef6d7b5d8df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0dd1c77980043", "f1eef6d4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125691003f", "f7f4f9e7e1efd4b9dac994c7df65b0e7298ace125698004367001f").map(X);
const g0 = ct(p0);
var m0 = new Array(3).concat("fde0ddfa9fb5c51b8a", "feebe2fbb4b9f768a1ae017e", "feebe2fbb4b9f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1c51b8a7a0177", "feebe2fcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a0177", "fff7f3fde0ddfcc5c0fa9fb5f768a1dd3497ae017e7a017749006a").map(X);
const b0 = ct(m0);
var y0 = new Array(3).concat("edf8b17fcdbb2c7fb8", "ffffcca1dab441b6c4225ea8", "ffffcca1dab441b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c42c7fb8253494", "ffffccc7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea80c2c84", "ffffd9edf8b1c7e9b47fcdbb41b6c41d91c0225ea8253494081d58").map(X);
const w0 = ct(y0);
var v0 = new Array(3).concat("f7fcb9addd8e31a354", "ffffccc2e69978c679238443", "ffffccc2e69978c67931a354006837", "ffffccd9f0a3addd8e78c67931a354006837", "ffffccd9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443005a32", "ffffe5f7fcb9d9f0a3addd8e78c67941ab5d238443006837004529").map(X);
const x0 = ct(v0);
var $0 = new Array(3).concat("fff7bcfec44fd95f0e", "ffffd4fed98efe9929cc4c02", "ffffd4fed98efe9929d95f0e993404", "ffffd4fee391fec44ffe9929d95f0e993404", "ffffd4fee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c028c2d04", "ffffe5fff7bcfee391fec44ffe9929ec7014cc4c02993404662506").map(X);
const M0 = ct($0);
var T0 = new Array(3).concat("ffeda0feb24cf03b20", "ffffb2fecc5cfd8d3ce31a1c", "ffffb2fecc5cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cf03b20bd0026", "ffffb2fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cb10026", "ffffccffeda0fed976feb24cfd8d3cfc4e2ae31a1cbd0026800026").map(X);
const _0 = ct(T0);
var S0 = new Array(3).concat("deebf79ecae13182bd", "eff3ffbdd7e76baed62171b5", "eff3ffbdd7e76baed63182bd08519c", "eff3ffc6dbef9ecae16baed63182bd08519c", "eff3ffc6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b5084594", "f7fbffdeebf7c6dbef9ecae16baed64292c62171b508519c08306b").map(X);
const A0 = ct(S0);
var C0 = new Array(3).concat("e5f5e0a1d99b31a354", "edf8e9bae4b374c476238b45", "edf8e9bae4b374c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47631a354006d2c", "edf8e9c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45005a32", "f7fcf5e5f5e0c7e9c0a1d99b74c47641ab5d238b45006d2c00441b").map(X);
const E0 = ct(C0);
var N0 = new Array(3).concat("f0f0f0bdbdbd636363", "f7f7f7cccccc969696525252", "f7f7f7cccccc969696636363252525", "f7f7f7d9d9d9bdbdbd969696636363252525", "f7f7f7d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525", "fffffff0f0f0d9d9d9bdbdbd969696737373525252252525000000").map(X);
const k0 = ct(N0);
var I0 = new Array(3).concat("efedf5bcbddc756bb1", "f2f0f7cbc9e29e9ac86a51a3", "f2f0f7cbc9e29e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8756bb154278f", "f2f0f7dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a34a1486", "fcfbfdefedf5dadaebbcbddc9e9ac8807dba6a51a354278f3f007d").map(X);
const D0 = ct(I0);
var L0 = new Array(3).concat("fee0d2fc9272de2d26", "fee5d9fcae91fb6a4acb181d", "fee5d9fcae91fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4ade2d26a50f15", "fee5d9fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181d99000d", "fff5f0fee0d2fcbba1fc9272fb6a4aef3b2ccb181da50f1567000d").map(X);
const R0 = ct(L0);
var F0 = new Array(3).concat("fee6cefdae6be6550d", "feeddefdbe85fd8d3cd94701", "feeddefdbe85fd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3ce6550da63603", "feeddefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d948018c2d04", "fff5ebfee6cefdd0a2fdae6bfd8d3cf16913d94801a636037f2704").map(X);
const O0 = ct(F0);

function P0(t) {
    return t = Math.max(0, Math.min(1, t)), "rgb(" + Math.max(0, Math.min(255, Math.round(-4.54 - t * (35.34 - t * (2381.73 - t * (6402.7 - t * (7024.72 - t * 2710.57))))))) + ", " + Math.max(0, Math.min(255, Math.round(32.49 + t * (170.73 + t * (52.82 - t * (131.46 - t * (176.58 - t * 67.37))))))) + ", " + Math.max(0, Math.min(255, Math.round(81.24 + t * (442.36 - t * (2482.43 - t * (6167.24 - t * (6614.94 - t * 2475.67))))))) + ")"
}
const U0 = Pf(cn(300, .5, 0), cn(-240, .5, 1));
var z0 = Pf(cn(-100, .75, .35), cn(80, 1.5, .8)),
    q0 = Pf(cn(260, .75, .35), cn(80, 1.5, .8)),
    li = cn();

function W0(t) {
    (t < 0 || t > 1) && (t -= Math.floor(t));
    var n = Math.abs(t - .5);
    return li.h = 360 * t - 100, li.s = 1.5 - 1.5 * n, li.l = .8 - .9 * n, li + ""
}
var di = Un(),
    w8 = Math.PI / 3,
    v8 = Math.PI * 2 / 3;

function H0(t) {
    var n;
    return t = (.5 - t) * Math.PI, di.r = 255 * (n = Math.sin(t)) * n, di.g = 255 * (n = Math.sin(t + w8)) * n, di.b = 255 * (n = Math.sin(t + v8)) * n, di + ""
}

function B0(t) {
    return t = Math.max(0, Math.min(1, t)), "rgb(" + Math.max(0, Math.min(255, Math.round(34.61 + t * (1172.33 - t * (10793.56 - t * (33300.12 - t * (38394.49 - t * 14825.05))))))) + ", " + Math.max(0, Math.min(255, Math.round(23.31 + t * (557.33 + t * (1225.33 - t * (3574.96 - t * (1073.77 + t * 707.56))))))) + ", " + Math.max(0, Math.min(255, Math.round(27.2 + t * (3211.1 - t * (15327.97 - t * (27814 - t * (22569.18 - t * 6838.66))))))) + ")"
}

function Sa(t) {
    var n = t.length;
    return function(e) {
        return t[Math.max(0, Math.min(n - 1, Math.floor(e * n)))]
    }
}
const Y0 = Sa(X("44015444025645045745055946075a46085c460a5d460b5e470d60470e6147106347116447136548146748166848176948186a481a6c481b6d481c6e481d6f481f70482071482173482374482475482576482677482878482979472a7a472c7a472d7b472e7c472f7d46307e46327e46337f463480453581453781453882443983443a83443b84433d84433e85423f854240864241864142874144874045884046883f47883f48893e49893e4a893e4c8a3d4d8a3d4e8a3c4f8a3c508b3b518b3b528b3a538b3a548c39558c39568c38588c38598c375a8c375b8d365c8d365d8d355e8d355f8d34608d34618d33628d33638d32648e32658e31668e31678e31688e30698e306a8e2f6b8e2f6c8e2e6d8e2e6e8e2e6f8e2d708e2d718e2c718e2c728e2c738e2b748e2b758e2a768e2a778e2a788e29798e297a8e297b8e287c8e287d8e277e8e277f8e27808e26818e26828e26828e25838e25848e25858e24868e24878e23888e23898e238a8d228b8d228c8d228d8d218e8d218f8d21908d21918c20928c20928c20938c1f948c1f958b1f968b1f978b1f988b1f998a1f9a8a1e9b8a1e9c891e9d891f9e891f9f881fa0881fa1881fa1871fa28720a38620a48621a58521a68522a78522a88423a98324aa8325ab8225ac8226ad8127ad8128ae8029af7f2ab07f2cb17e2db27d2eb37c2fb47c31b57b32b67a34b67935b77937b87838b9773aba763bbb753dbc743fbc7340bd7242be7144bf7046c06f48c16e4ac16d4cc26c4ec36b50c46a52c56954c56856c66758c7655ac8645cc8635ec96260ca6063cb5f65cb5e67cc5c69cd5b6ccd5a6ece5870cf5773d05675d05477d1537ad1517cd2507fd34e81d34d84d44b86d54989d5488bd6468ed64590d74393d74195d84098d83e9bd93c9dd93ba0da39a2da37a5db36a8db34aadc32addc30b0dd2fb2dd2db5de2bb8de29bade28bddf26c0df25c2df23c5e021c8e020cae11fcde11dd0e11cd2e21bd5e21ad8e219dae319dde318dfe318e2e418e5e419e7e419eae51aece51befe51cf1e51df4e61ef6e620f8e621fbe723fde725"));
var V0 = Sa(X("00000401000501010601010802010902020b02020d03030f03031204041405041606051806051a07061c08071e0907200a08220b09240c09260d0a290e0b2b100b2d110c2f120d31130d34140e36150e38160f3b180f3d19103f1a10421c10441d11471e114920114b21114e22115024125325125527125829115a2a115c2c115f2d11612f116331116533106734106936106b38106c390f6e3b0f703d0f713f0f72400f74420f75440f764510774710784910784a10794c117a4e117b4f127b51127c52137c54137d56147d57157e59157e5a167e5c167f5d177f5f187f601880621980641a80651a80671b80681c816a1c816b1d816d1d816e1e81701f81721f817320817521817621817822817922827b23827c23827e24828025828125818326818426818627818827818928818b29818c29818e2a81902a81912b81932b80942c80962c80982d80992d809b2e7f9c2e7f9e2f7fa02f7fa1307ea3307ea5317ea6317da8327daa337dab337cad347cae347bb0357bb2357bb3367ab5367ab73779b83779ba3878bc3978bd3977bf3a77c03a76c23b75c43c75c53c74c73d73c83e73ca3e72cc3f71cd4071cf4070d0416fd2426fd3436ed5446dd6456cd8456cd9466bdb476adc4869de4968df4a68e04c67e24d66e34e65e44f64e55064e75263e85362e95462ea5661eb5760ec5860ed5a5fee5b5eef5d5ef05f5ef1605df2625df2645cf3655cf4675cf4695cf56b5cf66c5cf66e5cf7705cf7725cf8745cf8765cf9785df9795df97b5dfa7d5efa7f5efa815ffb835ffb8560fb8761fc8961fc8a62fc8c63fc8e64fc9065fd9266fd9467fd9668fd9869fd9a6afd9b6bfe9d6cfe9f6dfea16efea36ffea571fea772fea973feaa74feac76feae77feb078feb27afeb47bfeb67cfeb77efeb97ffebb81febd82febf84fec185fec287fec488fec68afec88cfeca8dfecc8ffecd90fecf92fed194fed395fed597fed799fed89afdda9cfddc9efddea0fde0a1fde2a3fde3a5fde5a7fde7a9fde9aafdebacfcecaefceeb0fcf0b2fcf2b4fcf4b6fcf6b8fcf7b9fcf9bbfcfbbdfcfdbf")),
    G0 = Sa(X("00000401000501010601010802010a02020c02020e03021004031204031405041706041907051b08051d09061f0a07220b07240c08260d08290e092b10092d110a30120a32140b34150b37160b39180c3c190c3e1b0c411c0c431e0c451f0c48210c4a230c4c240c4f260c51280b53290b552b0b572d0b592f0a5b310a5c320a5e340a5f3609613809623909633b09643d09653e0966400a67420a68440a68450a69470b6a490b6a4a0c6b4c0c6b4d0d6c4f0d6c510e6c520e6d540f6d550f6d57106e59106e5a116e5c126e5d126e5f136e61136e62146e64156e65156e67166e69166e6a176e6c186e6d186e6f196e71196e721a6e741a6e751b6e771c6d781c6d7a1d6d7c1d6d7d1e6d7f1e6c801f6c82206c84206b85216b87216b88226a8a226a8c23698d23698f24699025689225689326679526679727669827669a28659b29649d29649f2a63a02a63a22b62a32c61a52c60a62d60a82e5fa92e5eab2f5ead305dae305cb0315bb1325ab3325ab43359b63458b73557b93556ba3655bc3754bd3853bf3952c03a51c13a50c33b4fc43c4ec63d4dc73e4cc83f4bca404acb4149cc4248ce4347cf4446d04545d24644d34743d44842d54a41d74b3fd84c3ed94d3dda4e3cdb503bdd513ade5238df5337e05536e15635e25734e35933e45a31e55c30e65d2fe75e2ee8602de9612bea632aeb6429eb6628ec6726ed6925ee6a24ef6c23ef6e21f06f20f1711ff1731df2741cf3761bf37819f47918f57b17f57d15f67e14f68013f78212f78410f8850ff8870ef8890cf98b0bf98c0af98e09fa9008fa9207fa9407fb9606fb9706fb9906fb9b06fb9d07fc9f07fca108fca309fca50afca60cfca80dfcaa0ffcac11fcae12fcb014fcb216fcb418fbb61afbb81dfbba1ffbbc21fbbe23fac026fac228fac42afac62df9c72ff9c932f9cb35f8cd37f8cf3af7d13df7d340f6d543f6d746f5d949f5db4cf4dd4ff4df53f4e156f3e35af3e55df2e661f2e865f2ea69f1ec6df1ed71f1ef75f1f179f2f27df2f482f3f586f3f68af4f88ef5f992f6fa96f8fb9af9fc9dfafda1fcffa4")),
    X0 = Sa(X("0d088710078813078916078a19068c1b068d1d068e20068f2206902406912605912805922a05932c05942e05952f059631059733059735049837049938049a3a049a3c049b3e049c3f049c41049d43039e44039e46039f48039f4903a04b03a14c02a14e02a25002a25102a35302a35502a45601a45801a45901a55b01a55c01a65e01a66001a66100a76300a76400a76600a76700a86900a86a00a86c00a86e00a86f00a87100a87201a87401a87501a87701a87801a87a02a87b02a87d03a87e03a88004a88104a78305a78405a78606a68707a68808a68a09a58b0aa58d0ba58e0ca48f0da4910ea3920fa39410a29511a19613a19814a099159f9a169f9c179e9d189d9e199da01a9ca11b9ba21d9aa31e9aa51f99a62098a72197a82296aa2395ab2494ac2694ad2793ae2892b02991b12a90b22b8fb32c8eb42e8db52f8cb6308bb7318ab83289ba3388bb3488bc3587bd3786be3885bf3984c03a83c13b82c23c81c33d80c43e7fc5407ec6417dc7427cc8437bc9447aca457acb4679cc4778cc4977cd4a76ce4b75cf4c74d04d73d14e72d24f71d35171d45270d5536fd5546ed6556dd7566cd8576bd9586ada5a6ada5b69db5c68dc5d67dd5e66de5f65de6164df6263e06363e16462e26561e26660e3685fe4695ee56a5de56b5de66c5ce76e5be76f5ae87059e97158e97257ea7457eb7556eb7655ec7754ed7953ed7a52ee7b51ef7c51ef7e50f07f4ff0804ef1814df1834cf2844bf3854bf3874af48849f48948f58b47f58c46f68d45f68f44f79044f79143f79342f89441f89540f9973ff9983ef99a3efa9b3dfa9c3cfa9e3bfb9f3afba139fba238fca338fca537fca636fca835fca934fdab33fdac33fdae32fdaf31fdb130fdb22ffdb42ffdb52efeb72dfeb82cfeba2cfebb2bfebd2afebe2afec029fdc229fdc328fdc527fdc627fdc827fdca26fdcb26fccd25fcce25fcd025fcd225fbd324fbd524fbd724fad824fada24f9dc24f9dd25f8df25f8e125f7e225f7e425f6e626f6e826f5e926f5eb27f4ed27f3ee27f3f027f2f227f1f426f1f525f0f724f0f921"));
const k4 = Math.abs,
    I4 = Math.atan2,
    j0 = Math.cos,
    D4 = Math.max,
    Jf = Math.min,
    ra = Math.sin,
    gt = Math.sqrt,
    L4 = 1e-12,
    Pe = Math.PI,
    Hu = Pe / 2,
    Aa = 2 * Pe;

function R4(t) {
    return t > 1 ? 0 : t < -1 ? Pe : Math.acos(t)
}

function F4(t) {
    return t >= 1 ? Hu : t <= -1 ? -Hu : Math.asin(t)
}
const x8 = gt(3),
    Z0 = {
        draw(t, n) {
            const e = gt(n + Jf(n / 28, .75)) * .59436,
                r = e / 2,
                i = r * x8;
            t.moveTo(0, e), t.lineTo(0, -e), t.moveTo(-i, -r), t.lineTo(i, r), t.moveTo(-i, r), t.lineTo(i, -r)
        }
    },
    tc = {
        draw(t, n) {
            const e = gt(n / Pe);
            t.moveTo(e, 0), t.arc(0, 0, e, 0, Aa)
        }
    },
    K0 = {
        draw(t, n) {
            const e = gt(n / 5) / 2;
            t.moveTo(-3 * e, -e), t.lineTo(-e, -e), t.lineTo(-e, -3 * e), t.lineTo(e, -3 * e), t.lineTo(e, -e), t.lineTo(3 * e, -e), t.lineTo(3 * e, e), t.lineTo(e, e), t.lineTo(e, 3 * e), t.lineTo(-e, 3 * e), t.lineTo(-e, e), t.lineTo(-3 * e, e), t.closePath()
        }
    },
    Q0 = gt(1 / 3),
    $8 = Q0 * 2,
    J0 = {
        draw(t, n) {
            const e = gt(n / $8),
                r = e * Q0;
            t.moveTo(0, -e), t.lineTo(r, 0), t.lineTo(0, e), t.lineTo(-r, 0), t.closePath()
        }
    },
    th = {
        draw(t, n) {
            const e = gt(n) * .62625;
            t.moveTo(0, -e), t.lineTo(e, 0), t.lineTo(0, e), t.lineTo(-e, 0), t.closePath()
        }
    },
    nh = {
        draw(t, n) {
            const e = gt(n - Jf(n / 7, 2)) * .87559;
            t.moveTo(-e, 0), t.lineTo(e, 0), t.moveTo(0, e), t.lineTo(0, -e)
        }
    },
    eh = {
        draw(t, n) {
            const e = gt(n),
                r = -e / 2;
            t.rect(r, r, e, e)
        }
    },
    rh = {
        draw(t, n) {
            const e = gt(n) * .4431;
            t.moveTo(e, e), t.lineTo(e, -e), t.lineTo(-e, -e), t.lineTo(-e, e), t.closePath()
        }
    },
    M8 = .8908130915292852,
    ih = ra(Pe / 10) / ra(7 * Pe / 10),
    T8 = ra(Aa / 10) * ih,
    _8 = -j0(Aa / 10) * ih,
    ah = {
        draw(t, n) {
            const e = gt(n * M8),
                r = T8 * e,
                i = _8 * e;
            t.moveTo(0, -e), t.lineTo(r, i);
            for (let a = 1; a < 5; ++a) {
                const o = Aa * a / 5,
                    f = j0(o),
                    c = ra(o);
                t.lineTo(c * e, -f * e), t.lineTo(f * r - c * i, c * r + f * i)
            }
            t.closePath()
        }
    },
    ao = gt(3),
    oh = {
        draw(t, n) {
            const e = -gt(n / (ao * 3));
            t.moveTo(0, e * 2), t.lineTo(-ao * e, -e), t.lineTo(ao * e, -e), t.closePath()
        }
    },
    S8 = gt(3),
    fh = {
        draw(t, n) {
            const e = gt(n) * .6824,
                r = e / 2,
                i = e * S8 / 2;
            t.moveTo(0, -e), t.lineTo(i, r), t.lineTo(-i, r), t.closePath()
        }
    },
    Ft = -.5,
    Ot = gt(3) / 2,
    sf = 1 / gt(12),
    A8 = (sf / 2 + 1) * 3,
    ch = {
        draw(t, n) {
            const e = gt(n / A8),
                r = e / 2,
                i = e * sf,
                a = r,
                o = e * sf + e,
                f = -a,
                c = o;
            t.moveTo(r, i), t.lineTo(a, o), t.lineTo(f, c), t.lineTo(Ft * r - Ot * i, Ot * r + Ft * i), t.lineTo(Ft * a - Ot * o, Ot * a + Ft * o), t.lineTo(Ft * f - Ot * c, Ot * f + Ft * c), t.lineTo(Ft * r + Ot * i, Ft * i - Ot * r), t.lineTo(Ft * a + Ot * o, Ft * o - Ot * a), t.lineTo(Ft * f + Ot * c, Ft * c - Ot * f), t.closePath()
        }
    },
    uh = {
        draw(t, n) {
            const e = gt(n - Jf(n / 6, 1.7)) * .6189;
            t.moveTo(-e, -e), t.lineTo(e, e), t.moveTo(-e, e), t.lineTo(e, -e)
        }
    },
    C8 = [tc, K0, J0, eh, ah, oh, ch],
    E8 = [tc, nh, uh, fh, Z0, rh, th];

function gr(t, n, e) {
    this.k = t, this.x = n, this.y = e
}
gr.prototype = {
    constructor: gr,
    scale: function(t) {
        return t === 1 ? this : new gr(this.k * t, this.x, this.y)
    },
    translate: function(t, n) {
        return t === 0 & n === 0 ? this : new gr(this.k, this.x + this.k * t, this.y + this.k * n)
    },
    apply: function(t) {
        return [t[0] * this.k + this.x, t[1] * this.k + this.y]
    },
    applyX: function(t) {
        return t * this.k + this.x
    },
    applyY: function(t) {
        return t * this.k + this.y
    },
    invert: function(t) {
        return [(t[0] - this.x) / this.k, (t[1] - this.y) / this.k]
    },
    invertX: function(t) {
        return (t - this.x) / this.k
    },
    invertY: function(t) {
        return (t - this.y) / this.k
    },
    rescaleX: function(t) {
        return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t))
    },
    rescaleY: function(t) {
        return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t))
    },
    toString: function() {
        return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")"
    }
};
gr.prototype;

function zn(t) {
    return t != null && !Number.isNaN(t)
}

function Qt(t, n) {
    return +zn(n) - +zn(t) || Et(t, n)
}

function ia(t, n) {
    return +zn(n) - +zn(t) || Lr(t, n)
}

function nc(t) {
    return t != null && `${t}` != ""
}

function sh(t) {
    return isFinite(t) ? t : NaN
}

function ec(t) {
    return t > 0 && isFinite(t) ? t : NaN
}

function lh(t) {
    return t < 0 && isFinite(t) ? t : NaN
}

function N8(t, n) {
    if (t instanceof Date || (t = new Date(+t)), isNaN(t)) return typeof n == "function" ? n(t) : n;
    const e = t.getUTCHours(),
        r = t.getUTCMinutes(),
        i = t.getUTCSeconds(),
        a = t.getUTCMilliseconds();
    return `${k8(t.getUTCFullYear())}-${yn(t.getUTCMonth()+1,2)}-${yn(t.getUTCDate(),2)}${e||r||i||a?`T${yn(e,2)}:${yn(r,2)}${i||a?`:${yn(i,2)}${a?`.${yn(a,3)}`:""}`:""}Z`:""}`
}

function k8(t) {
    return t < 0 ? `-${yn(-t,6)}` : t > 9999 ? `+${yn(t,6)}` : yn(t, 4)
}

function yn(t, n) {
    return `${t}`.padStart(n, "0")
}
const I8 = /^(?:[-+]\d{2})?\d{4}(?:-\d{2}(?:-\d{2})?)?(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d{3})?)?(?:Z|[-+]\d{2}:?\d{2})?)?$/;

function dh(t, n) {
    return I8.test(t += "") ? new Date(t) : typeof n == "function" ? n(t) : n
}

function Ue(t) {
    if (t == null) return;
    const n = t[0],
        e = t[t.length - 1];
    return Lr(n, e)
}
const Te = 1e3,
    Ln = Te * 60,
    Rn = Ln * 60,
    un = Rn * 24,
    nn = un * 7,
    Jn = un * 30,
    Dn = un * 365,
    oo = [
        ["millisecond", 1],
        ["2 milliseconds", 2],
        ["5 milliseconds", 5],
        ["10 milliseconds", 10],
        ["20 milliseconds", 20],
        ["50 milliseconds", 50],
        ["100 milliseconds", 100],
        ["200 milliseconds", 200],
        ["500 milliseconds", 500],
        ["second", Te],
        ["5 seconds", 5 * Te],
        ["15 seconds", 15 * Te],
        ["30 seconds", 30 * Te],
        ["minute", Ln],
        ["5 minutes", 5 * Ln],
        ["15 minutes", 15 * Ln],
        ["30 minutes", 30 * Ln],
        ["hour", Rn],
        ["3 hours", 3 * Rn],
        ["6 hours", 6 * Rn],
        ["12 hours", 12 * Rn],
        ["day", un],
        ["2 days", 2 * un],
        ["week", nn],
        ["2 weeks", 2 * nn],
        ["month", Jn],
        ["3 months", 3 * Jn],
        ["6 months", 6 * Jn],
        ["year", Dn],
        ["2 years", 2 * Dn],
        ["5 years", 5 * Dn],
        ["10 years", 10 * Dn],
        ["20 years", 20 * Dn],
        ["50 years", 50 * Dn],
        ["100 years", 100 * Dn]
    ],
    rc = new Map([
        ["second", Te],
        ["minute", Ln],
        ["hour", Rn],
        ["day", un],
        ["monday", nn],
        ["tuesday", nn],
        ["wednesday", nn],
        ["thursday", nn],
        ["friday", nn],
        ["saturday", nn],
        ["sunday", nn],
        ["week", nn],
        ["month", Jn],
        ["year", Dn]
    ]),
    hh = new Map([
        ["second", Gt],
        ["minute", Wr],
        ["hour", Br],
        ["day", se],
        ["monday", Ar],
        ["tuesday", _d],
        ["wednesday", Sd],
        ["thursday", fe],
        ["friday", Ad],
        ["saturday", Cd],
        ["sunday", Fe],
        ["week", Fe],
        ["month", Vr],
        ["year", Zt]
    ]),
    ic = new Map([
        ["second", Gt],
        ["minute", Hr],
        ["hour", Yr],
        ["day", Ma],
        ["monday", Cr],
        ["tuesday", Ed],
        ["wednesday", Nd],
        ["thursday", ce],
        ["friday", kd],
        ["saturday", Id],
        ["sunday", Oe],
        ["week", Oe],
        ["month", Gr],
        ["year", Kt]
    ]),
    jr = Symbol("intervalDuration"),
    Ca = Symbol("intervalType");
for (const [t, n] of hh) n[jr] = rc.get(t), n[Ca] = "time";
for (const [t, n] of ic) n[jr] = rc.get(t), n[Ca] = "utc";
const mr = [
        ["year", Kt, "utc"],
        ["month", Gr, "utc"],
        ["day", Ma, "utc", 6 * Jn],
        ["hour", Yr, "utc", 3 * un],
        ["minute", Hr, "utc", 6 * Rn],
        ["second", Gt, "utc", 30 * Ln]
    ],
    _i = [
        ["year", Zt, "time"],
        ["month", Vr, "time"],
        ["day", se, "time", 6 * Jn],
        ["hour", Br, "time", 3 * un],
        ["minute", Wr, "time", 6 * Rn],
        ["second", Gt, "time", 30 * Ln]
    ],
    D8 = [mr[0], _i[0], mr[1], _i[1], mr[2], _i[2], ...mr.slice(3)];

function ph(t) {
    let n = `${t}`.toLowerCase();
    n.endsWith("s") && (n = n.slice(0, -1));
    let e = 1;
    const r = /^(?:(\d+)\s+)/.exec(n);
    switch (r && (n = n.slice(r[0].length), e = +r[1]), n) {
        case "quarter":
            n = "month", e *= 3;
            break;
        case "half":
            n = "month", e *= 6;
            break
    }
    let i = ic.get(n);
    if (!i) throw new Error(`unknown interval: ${t}`);
    if (e > 1 && !i.every) throw new Error(`non-periodic interval: ${n}`);
    return [n, e]
}

function gh(t) {
    return bh(ph(t), "time")
}

function mh(t) {
    return bh(ph(t), "utc")
}

function bh([t, n], e) {
    let r = (e === "time" ? hh : ic).get(t);
    return n > 1 && (r = r.every(n), r[jr] = rc.get(t) * n, r[Ca] = e), r
}

function Bu(t, n) {
    if (!(n > 1)) return;
    const e = t[jr];
    if (!oo.some(([, i]) => i === e) || e % un === 0 && un < e && e < Jn) return;
    const [r] = oo[fa(([, i]) => Math.log(i)).center(oo, Math.log(e * n))];
    return (t[Ca] === "time" ? gh : mh)(r)
}

function Yu(t, n, e) {
    const r = n === "time" ? Kf : Xr;
    if (e == null) return r(t === "year" ? "%Y" : t === "month" ? "%Y-%m" : t === "day" ? "%Y-%m-%d" : t === "hour" || t === "minute" ? "%Y-%m-%dT%H:%M" : t === "second" ? "%Y-%m-%dT%H:%M:%S" : "%Y-%m-%dT%H:%M:%S.%L");
    const i = L8(e);
    switch (t) {
        case "millisecond":
            return ve(r(".%L"), r(":%M:%S"), i);
        case "second":
            return ve(r(":%S"), r("%-I:%M"), i);
        case "minute":
            return ve(r("%-I:%M"), r("%p"), i);
        case "hour":
            return ve(r("%-I %p"), r("%b %-d"), i);
        case "day":
            return ve(r("%-d"), r("%b"), i);
        case "month":
            return ve(r("%b"), r("%Y"), i);
        case "year":
            return r("%Y")
    }
    throw new Error("unable to format time ticks")
}

function L8(t) {
    return t === "left" || t === "right" ? (n, e) => `
${n}
${e}` : t === "top" ? (n, e) => `${e}
${n}` : (n, e) => `${n}
${e}`
}

function R8(t) {
    return t === "time" ? _i : t === "utc" ? mr : D8
}

function F8(t, n, e) {
    const r = Xt(zp(n, (i, a) => Math.abs(a - i)));
    if (r < 1e3) return Yu("millisecond", "utc", e);
    for (const [i, a, o, f] of R8(t)) {
        if (r > f || i === "hour" && !r) break;
        if (n.every(c => a.floor(c) >= c)) return Yu(i, o, e)
    }
}

function ve(t, n, e) {
    return (r, i, a) => {
        const o = t(r, i),
            f = n(r, i),
            c = i - Ue(a);
        return i !== c && a[c] !== void 0 && f === n(a[c], c) ? o : e(o, f)
    }
}
const ac = Object.getPrototypeOf(Uint8Array),
    O8 = Object.prototype.toString;

function he(t) {
    return t instanceof Array || t instanceof ac
}

function yh(t) {
    return t instanceof ac && !P8(t)
}

function wh(t) {
    return t ? .prototype instanceof ac && !U8(t)
}

function P8(t) {
    return t instanceof BigInt64Array || t instanceof BigUint64Array
}

function U8(t) {
    return t === BigInt64Array || t === BigUint64Array
}
const vh = Symbol("reindex");

function bt(t, n, e) {
    const r = typeof n;
    return r === "string" ? Lh(t) ? oc(t.getChild(n), e) : Vu(t, xh(n), e) : r === "function" ? Vu(t, n, e) : r === "number" || n instanceof Date || r === "boolean" ? ht(t, Mn(n), e) : typeof n ? .transform == "function" ? lf(n.transform(t), e) : z8(lf(n, e), t ? .[vh])
}

function z8(t, n) {
    return t != null && n ? cc(t, n) : t
}

function Vu(t, n, e) {
    return ht(t, wh(e) ? (r, i) => fc(n(r, i)) : n, e)
}

function lf(t, n) {
    return n === void 0 ? pe(t) : Rh(t) ? oc(t, n) : t instanceof n ? t : n.from(t, wh(n) && !yh(t) ? fc : void 0)
}

function oc(t, n) {
    return t == null ? t : (n === void 0 || n === Array) && uw(t.type) ? Th(Gu(t)) : lf(Gu(t), n)
}

function Gu(t) {
    return t.nullCount ? t.toJSON() : t.toArray()
}
const Si = [null],
    xh = t => n => {
        const e = n[t];
        return e === void 0 && n.type === "Feature" ? n.properties ? .[t] : e
    },
    $h = {
        transform: Nn
    },
    kt = {
        transform: t => t
    },
    q8 = () => 1,
    W8 = () => !0,
    $t = t => t == null ? t : `${t}`,
    Tt = t => t == null ? t : +t,
    Mh = t => t ? t[0] : void 0,
    df = t => t ? t[1] : void 0,
    Mn = t => () => t;

function H8(t) {
    const n = +`${t}`.slice(1) / 100;
    return (e, r) => Ii(e, n, r)
}

function Xu(t) {
    return yh(t) ? t : ht(t, fc, Float64Array)
}

function fc(t) {
    return t == null ? NaN : Number(t)
}

function Th(t) {
    return ht(t, B8)
}

function B8(t) {
    return t instanceof Date && !isNaN(t) ? t : typeof t == "string" ? dh(t) : t == null || isNaN(t = Number(t)) ? void 0 : new Date(t)
}

function En(t, n) {
    return t === void 0 && (t = n), t === null ? [void 0, "none"] : ka(t) ? [void 0, t] : [t, void 0]
}

function It(t, n) {
    return t === void 0 && (t = n), t === null || typeof t == "number" ? [void 0, t] : [t, void 0]
}

function _h(t, n, e) {
    if (t != null) return tn(t, n, e)
}

function tn(t, n, e) {
    const r = `${t}`.toLowerCase();
    if (!e.includes(r)) throw new Error(`invalid ${n}: ${t}`);
    return r
}

function ze(t) {
    return Lh(t) ? t : pe(t)
}

function pe(t) {
    if (t == null || he(t)) return t;
    if (Rh(t)) return oc(t);
    if (Sh(t)) switch (t.type) {
        case "FeatureCollection":
            return t.features;
        case "GeometryCollection":
            return t.geometries;
        default:
            return [t]
    }
    return Array.from(t)
}

function Sh(t) {
    switch (t ? .type) {
        case "FeatureCollection":
        case "GeometryCollection":
        case "Feature":
        case "LineString":
        case "MultiLineString":
        case "MultiPoint":
        case "MultiPolygon":
        case "Point":
        case "Polygon":
        case "Sphere":
            return !0;
        default:
            return !1
    }
}

function ht(t, n, e = Array) {
    return t == null ? t : t instanceof e ? t.map(n) : e.from(t, n)
}

function Er(t, n = Array) {
    return t instanceof n ? t.slice() : n.from(t)
}

function Y8({
    x: t,
    x1: n,
    x2: e
}) {
    return t !== void 0 || n !== void 0 || e !== void 0
}

function Ah({
    y: t,
    y1: n,
    y2: e
}) {
    return t !== void 0 || n !== void 0 || e !== void 0
}

function V8(t) {
    return Y8(t) || Ah(t) || t.interval !== void 0
}

function Bn(t) {
    return t ? .toString === O8
}

function hf(t) {
    return Bn(t) && (t.type !== void 0 || t.domain !== void 0)
}

function Ea(t) {
    return Bn(t) && typeof t.transform != "function"
}

function qe(t) {
    return Ea(t) && t.value === void 0 && t.channel === void 0
}

function G8(t, n, e, r = kt) {
    return n === void 0 && e === void 0 ? (n = 0, e = t === void 0 ? r : t) : n === void 0 ? n = t === void 0 ? 0 : t : e === void 0 && (e = t === void 0 ? 0 : t), [n, e]
}

function Ch(t, n) {
    return t === void 0 && n === void 0 ? [Mh, df] : [t, n]
}

function X8({
    z: t,
    fill: n,
    stroke: e
} = {}) {
    return t === void 0 && ([t] = En(n)), t === void 0 && ([t] = En(e)), t
}

function Nr(t) {
    return he(t) ? t.length : t ? .numRows
}

function Nn(t) {
    const n = Nr(t),
        e = new Uint32Array(n);
    for (let r = 0; r < n; ++r) e[r] = r;
    return e
}

function cc(t, n) {
    return he(t) ? ht(n, e => t[e], t.constructor) : ht(n, e => t.at(e))
}

function j8(t, n, e) {
    return t.subarray ? t.subarray(n, e) : t.slice(n, e)
}

function Tn(t) {
    return t !== null && typeof t == "object" ? t.valueOf() : t
}

function Z8(t, n) {
    if (n[t] !== void 0) return n[t];
    switch (t) {
        case "x1":
        case "x2":
            t = "x";
            break;
        case "y1":
        case "y2":
            t = "y";
            break
    }
    return n[t]
}

function aa(t) {
    let n;
    return [{
        transform: () => n,
        label: je(t)
    }, e => n = e]
}

function $e(t) {
    return t == null ? [t] : aa(t)
}

function je(t, n) {
    return typeof t == "string" ? t : t && t.label !== void 0 ? t.label : n
}

function K8(t, n) {
    return {
        transform(e) {
            const r = t.transform(e),
                i = n.transform(e);
            return Bt(r) || Bt(i) ? ht(r, (a, o) => new Date((+r[o] + +i[o]) / 2)) : ht(r, (a, o) => (+r[o] + +i[o]) / 2, Float64Array)
        },
        label: t.label
    }
}

function pf(t, n) {
    const e = Eh(n ? .interval, n ? .type);
    return e ? ht(t, e) : t
}

function Eh(t, n) {
    const e = uc(t, n);
    return e && (r => zn(r) ? e.floor(r) : r)
}

function uc(t, n) {
    if (t != null) {
        if (typeof t == "number") return Q8(t);
        if (typeof t == "string") return (n === "time" ? gh : mh)(t);
        if (typeof t.floor != "function") throw new Error("invalid interval; missing floor method");
        if (typeof t.offset != "function") throw new Error("invalid interval; missing offset method");
        return t
    }
}

function Q8(t) {
    t = +t, 0 < t && t < 1 && Number.isInteger(1 / t) && (t = -1 / t);
    const n = Math.abs(t);
    return t < 0 ? {
        floor: e => Math.floor(e * n) / n,
        offset: (e, r = 1) => (e * n + Math.floor(r)) / n,
        range: (e, r) => No(Math.ceil(e * n), r * n).map(i => i / n)
    } : {
        floor: e => Math.floor(e / n) * n,
        offset: (e, r = 1) => e + n * Math.floor(r),
        range: (e, r) => No(Math.ceil(e / n), r / n).map(i => i * n)
    }
}

function Zr(t, n) {
    if (t = uc(t, n), t && typeof t.range != "function") throw new Error("invalid interval: missing range method");
    return t
}

function J8(t, n) {
    if (t = Zr(t, n), t && typeof t.ceil != "function") throw new Error("invalid interval: missing ceil method");
    return t
}

function O4(t) {
    return Nh(t) && typeof t ? .floor == "function" && t.floor() instanceof Date
}

function Nh(t) {
    return typeof t ? .range == "function"
}

function Na(t) {
    return t === void 0 || Ea(t) ? t : {
        value: t
    }
}

function tw(t) {
    return t == null ? null : {
        transform: n => bt(n, t, Float64Array),
        label: je(t)
    }
}

function ge(t) {
    return t && typeof t[Symbol.iterator] == "function"
}

function kh(t) {
    for (const n of t)
        if (n != null) return typeof n != "object" || n instanceof Date
}

function ju(t) {
    for (const n of t) {
        if (n == null) continue;
        const e = typeof n;
        return e === "string" || e === "boolean"
    }
}

function Bt(t) {
    for (const n of t)
        if (n != null) return n instanceof Date
}

function nw(t) {
    for (const n of t)
        if (n != null) return typeof n == "string" && isNaN(n) && dh(n)
}

function ew(t) {
    for (const n of t)
        if (n != null) {
            if (typeof n != "string") return !1;
            if (n.trim()) return !isNaN(n)
        }
}

function rw(t) {
    for (const n of t)
        if (n != null) return typeof n == "number"
}

function fo(t, n) {
    let e;
    for (const r of t)
        if (r != null) {
            if (!n(r)) return !1;
            e = !0
        }
    return e
}
const iw = new Set("none,currentcolor,transparent,aliceblue,antiquewhite,aqua,aquamarine,azure,beige,bisque,black,blanchedalmond,blue,blueviolet,brown,burlywood,cadetblue,chartreuse,chocolate,coral,cornflowerblue,cornsilk,crimson,cyan,darkblue,darkcyan,darkgoldenrod,darkgray,darkgreen,darkgrey,darkkhaki,darkmagenta,darkolivegreen,darkorange,darkorchid,darkred,darksalmon,darkseagreen,darkslateblue,darkslategray,darkslategrey,darkturquoise,darkviolet,deeppink,deepskyblue,dimgray,dimgrey,dodgerblue,firebrick,floralwhite,forestgreen,fuchsia,gainsboro,ghostwhite,gold,goldenrod,gray,green,greenyellow,grey,honeydew,hotpink,indianred,indigo,ivory,khaki,lavender,lavenderblush,lawngreen,lemonchiffon,lightblue,lightcoral,lightcyan,lightgoldenrodyellow,lightgray,lightgreen,lightgrey,lightpink,lightsalmon,lightseagreen,lightskyblue,lightslategray,lightslategrey,lightsteelblue,lightyellow,lime,limegreen,linen,magenta,maroon,mediumaquamarine,mediumblue,mediumorchid,mediumpurple,mediumseagreen,mediumslateblue,mediumspringgreen,mediumturquoise,mediumvioletred,midnightblue,mintcream,mistyrose,moccasin,navajowhite,navy,oldlace,olive,olivedrab,orange,orangered,orchid,palegoldenrod,palegreen,paleturquoise,palevioletred,papayawhip,peachpuff,peru,pink,plum,powderblue,purple,rebeccapurple,red,rosybrown,royalblue,saddlebrown,salmon,sandybrown,seagreen,seashell,sienna,silver,skyblue,slateblue,slategray,slategrey,snow,springgreen,steelblue,tan,teal,thistle,tomato,turquoise,violet,wheat,white,whitesmoke,yellow".split(","));

function ka(t) {
    return typeof t != "string" ? !1 : (t = t.toLowerCase().trim(), /^#[0-9a-f]{3,8}$/.test(t) || /^(?:url|var|rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix)\(.*\)$/.test(t) || iw.has(t))
}

function aw(t) {
    return typeof t == "number" && (0 <= t && t <= 1 || isNaN(t))
}

function Ct(t) {
    return t == null || kr(t)
}

function kr(t) {
    return /^\s*none\s*$/i.test(t)
}

function ow(t) {
    return /^\s*round\s*$/i.test(t)
}

function gf(t, n) {
    return _h(t, n, ["middle", "top-left", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left"])
}

function sc(t = "middle") {
    return gf(t, "frameAnchor")
}

function fw(t = {}, ...n) {
    let e = t;
    for (const r of n)
        for (const i in r)
            if (e[i] === void 0) {
                const a = r[i];
                e === t ? e = { ...e,
                    [i]: a
                } : e[i] = a
            }
    return e
}

function cw(t) {
    console.warn("named iterables are deprecated; please use an object instead");
    const n = new Set;
    return Object.fromEntries(Array.from(t, e => {
        const {
            name: r
        } = e;
        if (r == null) throw new Error("missing name");
        const i = `${r}`;
        if (i === "__proto__") throw new Error(`illegal name: ${i}`);
        if (n.has(i)) throw new Error(`duplicate name: ${i}`);
        return n.add(i), [r, e]
    }))
}

function Ih(t) {
    return ge(t) ? cw(t) : t
}

function Dh(t) {
    return t === !0 ? t = "frame" : t === !1 ? t = null : !Sh(t) && t != null && (t = tn(t, "clip", ["frame", "sphere"]), t === "sphere" && (t = {
        type: "Sphere"
    })), t
}

function Lh(t) {
    return t && typeof t.getChild == "function" && typeof t.toArray == "function" && t.schema && Array.isArray(t.schema.fields)
}

function Rh(t) {
    return t && typeof t.toArray == "function" && t.type
}

function uw(t) {
    return t && (t.typeId === 8 || t.typeId === 10) && t.unit === 1
}
const an = Symbol("position"),
    kn = Symbol("color"),
    Kr = Symbol("radius"),
    Qr = Symbol("length"),
    Jr = Symbol("opacity"),
    Ia = Symbol("symbol"),
    Fh = Symbol("projection"),
    lt = new Map([
        ["x", an],
        ["y", an],
        ["fx", an],
        ["fy", an],
        ["r", Kr],
        ["color", kn],
        ["opacity", Jr],
        ["symbol", Ia],
        ["length", Qr],
        ["projection", Fh]
    ]);

function sw(t) {
    return t === an || t === Fh
}

function lw(t) {
    return t === an || t === Kr || t === Qr || t === Jr
}
const dw = Math.sqrt(3),
    hw = 2 / dw,
    pw = {
        draw(t, n) {
            const e = Math.sqrt(n / Math.PI),
                r = e * hw,
                i = r / 2;
            t.moveTo(0, r), t.lineTo(e, i), t.lineTo(e, -i), t.lineTo(0, -r), t.lineTo(-e, -i), t.lineTo(-e, i), t.closePath()
        }
    },
    lc = new Map([
        ["asterisk", Z0],
        ["circle", tc],
        ["cross", K0],
        ["diamond", J0],
        ["diamond2", th],
        ["hexagon", pw],
        ["plus", nh],
        ["square", eh],
        ["square2", rh],
        ["star", ah],
        ["times", uh],
        ["triangle", oh],
        ["triangle2", fh],
        ["wye", ch]
    ]);

function dc(t) {
    return t && typeof t.draw == "function"
}

function gw(t) {
    return dc(t) ? !0 : typeof t != "string" ? !1 : lc.has(t.toLowerCase())
}

function hc(t) {
    if (t == null || dc(t)) return t;
    const n = lc.get(`${t}`.toLowerCase());
    if (n) return n;
    throw new Error(`invalid symbol: ${t}`)
}

function P4(t) {
    if (t == null || dc(t)) return [void 0, t];
    if (typeof t == "string") {
        const n = lc.get(`${t}`.toLowerCase());
        if (n) return [void 0, n]
    }
    return [t, void 0]
}

function Da({
    filter: t,
    sort: n,
    reverse: e,
    transform: r,
    initializer: i,
    ...a
} = {}, o) {
    if (r === void 0 && (t != null && (r = Oh(t)), n != null && !qe(n) && (r = co(r, pc(n))), e && (r = co(r, Ph))), o != null && i != null) throw new Error("transforms cannot be applied after initializers");
    return { ...a,
        ...(n === null || qe(n)) && {
            sort: n
        },
        transform: co(r, o)
    }
}

function We({
    filter: t,
    sort: n,
    reverse: e,
    initializer: r,
    ...i
} = {}, a) {
    return r === void 0 && (t != null && (r = Oh(t)), n != null && !qe(n) && (r = uo(r, pc(n))), e && (r = uo(r, Ph))), { ...i,
        ...(n === null || qe(n)) && {
            sort: n
        },
        initializer: uo(r, a)
    }
}

function co(t, n) {
    return t == null ? n === null ? void 0 : n : n == null ? t === null ? void 0 : t : function(e, r, i) {
        return {
            data: e,
            facets: r
        } = t.call(this, e, r, i), n.call(this, ze(e), r, i)
    }
}

function uo(t, n) {
    return t == null ? n === null ? void 0 : n : n == null ? t === null ? void 0 : t : function(e, r, i, ...a) {
        let o, f, c, s, u, d;
        return {
            data: f = e,
            facets: c = r,
            channels: o
        } = t.call(this, e, r, i, ...a), {
            data: u = f,
            facets: d = c,
            channels: s
        } = n.call(this, f, c, { ...i,
            ...o
        }, ...a), {
            data: u,
            facets: d,
            channels: { ...o,
                ...s
            }
        }
    }
}

function mw(t, n) {
    return (t.initializer != null ? We : Da)(t, n)
}

function Oh(t) {
    return (n, e) => {
        const r = bt(n, t);
        return {
            data: n,
            facets: e.map(i => i.filter(a => r[a]))
        }
    }
}

function Ph(t, n) {
    return {
        data: t,
        facets: n.map(e => e.slice().reverse())
    }
}

function U4(t, {
    sort: n,
    ...e
} = {}) {
    return { ...(Ea(t) && t.channel !== void 0 ? We : mw)(e, pc(t)),
        sort: qe(n) ? n : null
    }
}

function pc(t) {
    return (typeof t == "function" && t.length !== 1 ? bw : yw)(t)
}

function bw(t) {
    return (n, e) => {
        const r = he(n) ? (i, a) => t(n[i], n[a]) : (i, a) => t(n.get(i), n.get(a));
        return {
            data: n,
            facets: e.map(i => i.slice().sort(r))
        }
    }
}

function yw(t) {
    let n, e;
    ({
        channel: n,
        value: t,
        order: e
    } = { ...Na(t)
    });
    const r = n ? .startsWith("-");
    if (r && (n = n.slice(1)), e === void 0 && (e = r ? ia : Qt), typeof e != "function") switch (`${e}`.toLowerCase()) {
        case "ascending":
            e = Qt;
            break;
        case "descending":
            e = ia;
            break;
        default:
            throw new Error(`invalid order: ${e}`)
    }
    return (i, a, o) => {
        let f;
        if (n === void 0) f = bt(i, t);
        else {
            if (o === void 0) throw new Error("channel sort requires an initializer");
            if (f = o[n], !f) return {};
            f = f.value
        }
        const c = (s, u) => e(f[s], f[u]);
        return {
            data: i,
            facets: a.map(s => s.slice().sort(c))
        }
    }
}

function z4(t = {
    y: "count"
}, n = {}) {
    const {
        x: e = kt
    } = n;
    if (e == null) throw new Error("missing channel: x");
    return ww(e, null, t, n)
}

function ww(t, n, {
    data: e = Bh,
    filter: r,
    sort: i,
    reverse: a,
    ...o
} = {}, f = {}) {
    o = Mw(o, f), e = Hh(e, kt), i = i == null ? void 0 : qh("sort", i, f), r = r == null ? void 0 : Wh("filter", r, f);
    const [c, s] = $e(t), [u, d] = $e(n), {
        z: l,
        fill: h,
        stroke: p,
        x1: g,
        x2: m,
        y1: w,
        y2: y,
        ...v
    } = f, [b, x] = $e(l), [$] = En(h), [M] = En(p), [_, A] = $e($), [N, T] = $e(M);
    return { ..."z" in f && {
            z: b || l
        },
        ..."fill" in f && {
            fill: _ || h
        },
        ..."stroke" in f && {
            stroke: N || p
        },
        ...Da(v, (I, F, R) => {
            const S = pf(bt(I, t), R ? .x),
                L = pf(bt(I, n), R ? .y),
                D = bt(I, l),
                H = bt(I, $),
                k = bt(I, M),
                U = _w(o, {
                    z: D,
                    fill: H,
                    stroke: k
                }),
                z = [],
                B = [],
                q = S && s([]),
                K = L && d([]),
                J = D && x([]),
                tt = H && A([]),
                P = k && T([]);
            let nt = 0;
            for (const E of o) E.initialize(I);
            i && i.initialize(I), r && r.initialize(I);
            for (const E of F) {
                const O = [];
                for (const W of o) W.scope("facet", E);
                i && i.scope("facet", E), r && r.scope("facet", E);
                for (const [W, C] of so(E, U))
                    for (const [rt, Y] of so(C, L))
                        for (const [ft, at] of so(Y, S)) {
                            const dt = {
                                data: I
                            };
                            if (S && (dt.x = ft), L && (dt.y = rt), U && (dt.z = W), !(r && !r.reduce(at, dt))) {
                                O.push(nt++), B.push(e.reduceIndex(at, I, dt)), S && q.push(ft), L && K.push(rt), D && J.push(U === D ? W : D[at[0]]), H && tt.push(U === H ? W : H[at[0]]), k && P.push(U === k ? W : k[at[0]]);
                                for (const In of o) In.reduce(at, dt);
                                i && i.reduce(at, dt)
                            }
                        }
                z.push(O)
            }
            return Sw(z, i, a), {
                data: B,
                facets: z
            }
        }),
        ...!Zu(o, "x") && (c ? {
            x: c
        } : {
            x1: g,
            x2: m
        }),
        ...!Zu(o, "y") && (u ? {
            y: u
        } : {
            y1: w,
            y2: y
        }),
        ...Object.fromEntries(o.map(({
            name: I,
            output: F
        }) => [I, F]))
    }
}

function Zu(t, ...n) {
    for (const {
            name: e
        } of t)
        if (n.includes(e)) return !0;
    return !1
}

function vw(t, n, e = Uh) {
    const r = Object.entries(t);
    return n.title != null && t.title === void 0 && r.push(["title", Ew]), n.href != null && t.href === void 0 && r.push(["href", Yh]), r.filter(([, i]) => i !== void 0).map(([i, a]) => a === null ? xw(i) : e(i, a, n))
}

function Uh(t, n, e, r = zh) {
    let i;
    Bn(n) && "reduce" in n && (i = n.scale, n = n.reduce);
    const a = r(t, n, e),
        [o, f] = aa(a.label);
    let c;
    return {
        name: t,
        output: i === void 0 ? o : {
            value: o,
            scale: i
        },
        initialize(s) {
            a.initialize(s), c = f([])
        },
        scope(s, u) {
            a.scope(s, u)
        },
        reduce(s, u) {
            c.push(a.reduce(s, u))
        }
    }
}

function xw(t) {
    return {
        name: t,
        initialize() {},
        scope() {},
        reduce() {}
    }
}

function zh(t, n, e, r = gc) {
    const i = Z8(t, e),
        a = r(n, i);
    let o, f;
    return {
        label: je(a === mf ? null : i, a.label),
        initialize(c) {
            o = i === void 0 ? c : bt(c, i), a.scope === "data" && (f = a.reduceIndex(Nn(c), o))
        },
        scope(c, s) {
            a.scope === c && (f = a.reduceIndex(s, o))
        },
        reduce(c, s) {
            return a.scope == null ? a.reduceIndex(c, o, s) : a.reduceIndex(c, o, f, s)
        }
    }
}

function so(t, n) {
    return n ? Rr(t, e => n[e]) : [
        [, t]
    ]
}

function gc(t, n, e = $w) {
    if (t == null) return e(t);
    if (typeof t.reduceIndex == "function") return t;
    if (typeof t.reduce == "function" && Bn(t)) return Aw(t);
    if (typeof t == "function") return Cw(t);
    if (/^p\d{2}$/i.test(t)) return bn(H8(t));
    switch (`${t}`.toLowerCase()) {
        case "first":
            return Yh;
        case "last":
            return Nw;
        case "identity":
            return Bh;
        case "count":
            return mf;
        case "distinct":
            return kw;
        case "sum":
            return n == null ? mf : Iw;
        case "proportion":
            return Qu(n, "data");
        case "proportion-facet":
            return Qu(n, "facet");
        case "deviation":
            return bn(Ep);
        case "min":
            return bn(_n);
        case "min-index":
            return bn(Fp);
        case "max":
            return bn(Xt);
        case "max-index":
            return bn(Rp);
        case "mean":
            return Ku(Ys);
        case "median":
            return Ku(Eo);
        case "variance":
            return bn(Ps);
        case "mode":
            return bn(Up)
    }
    return e(t)
}

function $w(t) {
    throw new Error(`invalid reduce: ${t}`)
}

function Mw(t, n) {
    return vw(t, n, qh)
}

function qh(t, n, e) {
    return Uh(t, n, e, Wh)
}

function Wh(t, n, e) {
    return zh(t, n, e, Hh)
}

function Hh(t, n) {
    return gc(t, n, Tw)
}

function Tw(t) {
    switch (`${t}`.toLowerCase()) {
        case "x":
            return Dw;
        case "y":
            return Lw;
        case "z":
            return Rw
    }
    throw new Error(`invalid group reduce: ${t}`)
}

function _w(t, n) {
    for (const e in n) {
        const r = n[e];
        if (r !== void 0 && !t.some(i => i.name === e)) return r
    }
}

function Sw(t, n, e) {
    if (n) {
        const r = n.output.transform(),
            i = (a, o) => Qt(r[a], r[o]);
        t.forEach(a => a.sort(i))
    }
    e && t.forEach(r => r.reverse())
}

function Aw(t) {
    return console.warn("deprecated reduce interface; implement reduceIndex instead."), { ...t,
        reduceIndex: t.reduce.bind(t)
    }
}

function Cw(t) {
    return {
        reduceIndex(n, e, r) {
            return t(cc(e, n), r)
        }
    }
}

function bn(t) {
    return {
        reduceIndex(n, e) {
            return t(n, r => e[r])
        }
    }
}

function Ku(t) {
    return {
        reduceIndex(n, e) {
            const r = t(n, i => e[i]);
            return Bt(e) ? new Date(r) : r
        }
    }
}
const Bh = {
        reduceIndex(t, n) {
            return cc(n, t)
        }
    },
    Yh = {
        reduceIndex(t, n) {
            return n[t[0]]
        }
    },
    Ew = {
        reduceIndex(t, n) {
            const r = Ci(_e(t, a => a.length, a => n[a]), df),
                i = r.slice(-5).reverse();
            if (i.length < r.length) {
                const a = r.slice(0, -4);
                i[4] = [`… ${a.length.toLocaleString("en-US")} more`, Pn(a, df)]
            }
            return i.map(([a, o]) => `${a} (${o.toLocaleString("en-US")})`).join(`
`)
        }
    },
    Nw = {
        reduceIndex(t, n) {
            return n[t[t.length - 1]]
        }
    },
    mf = {
        label: "Frequency",
        reduceIndex(t) {
            return t.length
        }
    },
    kw = {
        label: "Distinct",
        reduceIndex(t, n) {
            const e = new ca;
            for (const r of t) e.add(n[r]);
            return e.size
        }
    },
    Iw = bn(Pn);

function Qu(t, n) {
    return t == null ? {
        scope: n,
        label: "Frequency",
        reduceIndex: (e, r, i = 1) => e.length / i
    } : {
        scope: n,
        reduceIndex: (e, r, i = 1) => Pn(e, a => r[a]) / i
    }
}
const Dw = {
        reduceIndex(t, n, {
            x: e
        }) {
            return e
        }
    },
    Lw = {
        reduceIndex(t, n, {
            y: e
        }) {
            return e
        }
    },
    Rw = {
        reduceIndex(t, n, {
            z: e
        }) {
            return e
        }
    };

function Ir(t, {
    scale: n,
    type: e,
    value: r,
    filter: i,
    hint: a,
    label: o = je(r)
}, f) {
    return a === void 0 && typeof r ? .transform == "function" && (a = r.hint), Vh(f, {
        scale: n,
        type: e,
        value: bt(t, r),
        label: o,
        filter: i,
        hint: a
    })
}

function Fw(t, n) {
    return Object.fromEntries(Object.entries(t).map(([e, r]) => [e, Ir(n, r, e)]))
}

function Ow(t, n) {
    const e = Object.fromEntries(Object.entries(t).map(([r, {
        scale: i,
        value: a
    }]) => {
        const o = i == null ? null : n[i];
        return [r, o == null ? a : ht(a, o)]
    }));
    return e.channels = t, e
}

function Vh(t, n) {
    const {
        scale: e,
        value: r
    } = n;
    if (e === !0 || e === "auto") switch (t) {
            case "fill":
            case "stroke":
            case "color":
                n.scale = e !== !0 && fo(r, ka) ? null : "color", n.defaultScale = "color";
                break;
            case "fillOpacity":
            case "strokeOpacity":
            case "opacity":
                n.scale = e !== !0 && fo(r, aw) ? null : "opacity", n.defaultScale = "opacity";
                break;
            case "symbol":
                e !== !0 && fo(r, gw) ? (n.scale = null, n.value = ht(r, hc)) : n.scale = "symbol", n.defaultScale = "symbol";
                break;
            default:
                n.scale = lt.has(t) ? t : null;
                break
        } else if (e === !1) n.scale = null;
        else if (e != null && !lt.has(e)) throw new Error(`unknown scale: ${e}`);
    return n
}

function Pw(t, n, e, r, i) {
    const {
        order: a,
        reverse: o,
        reduce: f = !0,
        limit: c
    } = i;
    for (const s in i) {
        if (!lt.has(s)) continue;
        let {
            value: u,
            order: d = a,
            reverse: l = o,
            reduce: h = f,
            limit: p = c
        } = Na(i[s]);
        const g = u ? .startsWith("-");
        if (g && (u = u.slice(1)), d = d === void 0 ? g !== (u === "width" || u === "height") ? Xh : Gh : qw(d), h == null || h === !1) continue;
        const m = s === "fx" || s === "fy" ? zw(n, r[s]) : Uw(e, s);
        if (!m) throw new Error(`missing channel for scale: ${s}`);
        const w = m.value,
            [y = 0, v = 1 / 0] = ge(p) ? p : p < 0 ? [p] : [0, p];
        if (u == null) m.domain = () => {
            let b = Array.from(new ca(w));
            return l && (b = b.reverse()), (y !== 0 || v !== 1 / 0) && (b = b.slice(y, v)), b
        };
        else {
            const b = u === "data" ? t : u === "height" ? Ju(e, "y1", "y2") : u === "width" ? Ju(e, "x1", "x2") : bf(e, u, u === "y" ? "y2" : u === "x" ? "x2" : void 0),
                x = gc(h === !0 ? "max" : h, b);
            m.domain = () => {
                let $ = Np(Nn(w), M => x.reduceIndex(M, b), M => w[M]);
                return d && $.sort(d), l && $.reverse(), (y !== 0 || v !== 1 / 0) && ($ = $.slice(y, v)), $.map(Mh)
            }
        }
    }
}

function Uw(t, n) {
    for (const e in t) {
        const r = t[e];
        if (r.scale === n) return r
    }
}

function zw(t, n) {
    const e = t.original;
    if (e === t) return n;
    const r = n.value,
        i = n.value = [];
    for (let a = 0; a < e.length; ++a) {
        const o = r[e[a][0]];
        for (const f of t[a]) i[f] = o
    }
    return n
}

function Ju(t, n, e) {
    const r = bf(t, n),
        i = bf(t, e);
    return ht(i, (a, o) => Math.abs(a - r[o]), Float64Array)
}

function bf(t, n, e) {
    let r = t[n];
    if (!r && e !== void 0 && (r = t[e]), r) return r.value;
    throw new Error(`missing channel: ${n}`)
}

function qw(t) {
    if (t == null || typeof t == "function") return t;
    switch (`${t}`.toLowerCase()) {
        case "ascending":
            return Gh;
        case "descending":
            return Xh
    }
    throw new Error(`invalid order: ${t}`)
}

function Gh([t, n], [e, r]) {
    return Qt(n, r) || Qt(t, e)
}

function Xh([t, n], [e, r]) {
    return ia(n, r) || Qt(t, e)
}

function ts(t, n) {
    let e = t[n];
    if (e) {
        for (; e.source;) e = e.source;
        return e.source === null ? null : e
    }
}
const jh = new Map([
    ["accent", u8],
    ["category10", c8],
    ["dark2", s8],
    ["observable10", l8],
    ["paired", d8],
    ["pastel1", h8],
    ["pastel2", p8],
    ["set1", g8],
    ["set2", m8],
    ["set3", b8],
    ["tableau10", y8]
]);

function Ww(t) {
    return t != null && jh.has(`${t}`.toLowerCase())
}
const ns = new Map([...jh, ["brbg", pn(Wd, Hd)],
    ["prgn", pn(Bd, Yd)],
    ["piyg", pn(Vd, Gd)],
    ["puor", pn(Xd, jd)],
    ["rdbu", pn(cf, na)],
    ["rdgy", pn(Zd, Kd)],
    ["rdylbu", pn(uf, ea)],
    ["rdylgn", pn(Qd, Jd)],
    ["spectral", pn(t0, n0)],
    ["burd", es(cf, na)],
    ["buylrd", es(uf, ea)],
    ["blues", mt(S0, A0)],
    ["greens", mt(C0, E0)],
    ["greys", mt(N0, k0)],
    ["oranges", mt(F0, O0)],
    ["purples", mt(I0, D0)],
    ["reds", mt(L0, R0)],
    ["turbo", gn(B0)],
    ["viridis", gn(Y0)],
    ["magma", gn(V0)],
    ["inferno", gn(G0)],
    ["plasma", gn(X0)],
    ["cividis", gn(P0)],
    ["cubehelix", gn(U0)],
    ["warm", gn(z0)],
    ["cool", gn(q0)],
    ["bugn", mt(e0, r0)],
    ["bupu", mt(i0, a0)],
    ["gnbu", mt(o0, f0)],
    ["orrd", mt(c0, u0)],
    ["pubu", mt(d0, h0)],
    ["pubugn", mt(s0, l0)],
    ["purd", mt(p0, g0)],
    ["rdpu", mt(m0, b0)],
    ["ylgn", mt(v0, x0)],
    ["ylgnbu", mt(y0, w0)],
    ["ylorbr", mt($0, M0)],
    ["ylorrd", mt(T0, _0)],
    ["rainbow", rs(W0)],
    ["sinebow", rs(H0)]
]);

function mt(t, n) {
    return ({
        length: e
    }) => e === 1 ? [t[3][1]] : e === 2 ? [t[3][1], t[3][2]] : (e = Math.max(3, Math.floor(e)), e > 9 ? jt(n, e) : t[e])
}

function pn(t, n) {
    return ({
        length: e
    }) => e === 2 ? [t[3][0], t[3][2]] : (e = Math.max(3, Math.floor(e)), e > 11 ? jt(n, e) : t[e])
}

function es(t, n) {
    return ({
        length: e
    }) => e === 2 ? [t[3][2], t[3][0]] : (e = Math.max(3, Math.floor(e)), e > 11 ? jt(r => n(1 - r), e) : t[e].slice().reverse())
}

function gn(t) {
    return ({
        length: n
    }) => jt(t, Math.max(2, Math.floor(n)))
}

function rs(t) {
    return ({
        length: n
    }) => jt(t, Math.floor(n) + 1).slice(0, -1)
}

function Zh(t) {
    const n = `${t}`.toLowerCase();
    if (!ns.has(n)) throw new Error(`unknown ordinal scheme: ${n}`);
    return ns.get(n)
}

function La(t, n) {
    const e = Zh(t),
        r = typeof e == "function" ? e({
            length: n
        }) : e;
    return r.length !== n ? r.slice(0, n) : r
}

function Hw(t, n = "greys") {
    const e = new Set,
        [r, i] = La(n, 2);
    for (const a of t)
        if (a != null)
            if (a === !0) e.add(i);
            else if (a === !1) e.add(r);
    else return;
    return [...e]
}
const is = new Map([
    ["brbg", Hd],
    ["prgn", Yd],
    ["piyg", Gd],
    ["puor", jd],
    ["rdbu", na],
    ["rdgy", Kd],
    ["rdylbu", ea],
    ["rdylgn", Jd],
    ["spectral", n0],
    ["burd", t => na(1 - t)],
    ["buylrd", t => ea(1 - t)],
    ["blues", A0],
    ["greens", E0],
    ["greys", k0],
    ["purples", D0],
    ["reds", R0],
    ["oranges", O0],
    ["turbo", B0],
    ["viridis", Y0],
    ["magma", V0],
    ["inferno", G0],
    ["plasma", X0],
    ["cividis", P0],
    ["cubehelix", U0],
    ["warm", z0],
    ["cool", q0],
    ["bugn", r0],
    ["bupu", a0],
    ["gnbu", f0],
    ["orrd", u0],
    ["pubugn", l0],
    ["pubu", h0],
    ["purd", g0],
    ["rdpu", b0],
    ["ylgnbu", w0],
    ["ylgn", x0],
    ["ylorbr", M0],
    ["ylorrd", _0],
    ["rainbow", W0],
    ["sinebow", H0]
]);

function mc(t) {
    const n = `${t}`.toLowerCase();
    if (!is.has(n)) throw new Error(`unknown quantitative scheme: ${n}`);
    return is.get(n)
}
const Bw = new Set(["brbg", "prgn", "piyg", "puor", "rdbu", "rdgy", "rdylbu", "rdylgn", "spectral", "burd", "buylrd"]);

function Yw(t) {
    return t != null && Bw.has(`${t}`.toLowerCase())
}
const Kh = t => n => t(1 - n),
    lo = [0, 1],
    as = new Map([
        ["number", xt],
        ["rgb", ie],
        ["hsl", sb],
        ["hcl", hb],
        ["lab", lb]
    ]);

function Qh(t) {
    const n = `${t}`.toLowerCase();
    if (!as.has(n)) throw new Error(`unknown interpolator: ${n}`);
    return as.get(n)
}

function ti(t, n, e, {
    type: r,
    nice: i,
    clamp: a,
    zero: o,
    domain: f = t1(t, e),
    unknown: c,
    round: s,
    scheme: u,
    interval: d,
    range: l = lt.get(t) === Kr ? e5(e, f) : lt.get(t) === Qr ? r5(e, f) : lt.get(t) === Jr ? lo : void 0,
    interpolate: h = lt.get(t) === kn ? u == null && l !== void 0 ? ie : mc(u !== void 0 ? u : r === "cyclical" ? "rainbow" : "turbo") : s ? Of : xt,
    reverse: p
}) {
    if (f = os(f), d = Zr(d, r), (r === "cyclical" || r === "sequential") && (r = "linear"), typeof h != "function" && (h = Qh(h)), p = !!p, l !== void 0) {
        const g = f.length,
            m = (l = os(l)).length;
        if (g !== m) {
            if (h.length === 1) throw new Error("invalid piecewise interpolator");
            h = ha(h, l), l = void 0
        }
    }
    if (h.length === 1 ? (p && (h = Kh(h), p = !1), l === void 0 && (l = Float64Array.from(f, (g, m) => m / (f.length - 1)), l.length === 2 && (l = lo)), n.interpolate((l === lo ? Mn : yc)(h))) : n.interpolate(h), o) {
        const [g, m] = Fn(f);
        (g > 0 || m < 0) && (f = Er(f), (Ue(f) || 1) === Math.sign(g) ? f[0] = 0 : f[f.length - 1] = 0)
    }
    return p && (f = Di(f)), n.domain(f).unknown(c), i && (n.nice(Vw(i, r)), f = n.domain()), l !== void 0 && n.range(l), a && n.clamp(a), {
        type: r,
        domain: f,
        range: l,
        scale: n,
        interpolate: h,
        interval: d
    }
}

function os(t) {
    return t = pe(t), t.length >= 2 ? t : [t[0], t[0]]
}

function Vw(t, n) {
    return t === !0 ? void 0 : typeof t == "number" ? t : J8(t, n)
}

function Gw(t, n, e) {
    return ti(t, jf(), n, e)
}

function Xw(t, n, e) {
    return Jh(t, n, { ...e,
        exponent: .5
    })
}

function Jh(t, n, {
    exponent: e = 1,
    ...r
}) {
    return ti(t, $d().exponent(e), n, { ...r,
        type: "pow"
    })
}

function jw(t, n, {
    base: e = 10,
    domain: r = i5(n),
    ...i
}) {
    return ti(t, yd().base(e), n, { ...i,
        domain: r
    })
}

function Zw(t, n, {
    constant: e = 1,
    ...r
}) {
    return ti(t, vd().constant(e), n, r)
}

function Kw(t, n, {
    range: e,
    quantiles: r = e === void 0 ? 5 : (e = [...e]).length,
    n: i = r,
    scheme: a = "rdylbu",
    domain: o = a5(n),
    unknown: f,
    interpolate: c,
    reverse: s
}) {
    return e === void 0 && (e = c !== void 0 ? jt(c, i) : lt.get(t) === kn ? La(a, i) : void 0), o.length > 0 && (o = Md(o, e === void 0 ? {
        length: i
    } : e).quantiles()), bc(t, n, {
        domain: o,
        range: e,
        reverse: s,
        unknown: f
    })
}

function Qw(t, n, {
    range: e,
    n: r = e === void 0 ? 5 : (e = [...e]).length,
    scheme: i = "rdylbu",
    domain: a = t1(t, n),
    unknown: o,
    interpolate: f,
    reverse: c
}) {
    const [s, u] = Fn(a);
    let d;
    return e === void 0 ? (d = ki(s, u, r), d[0] <= s && d.splice(0, 1), d[d.length - 1] >= u && d.pop(), r = d.length + 1, e = f !== void 0 ? jt(f, r) : lt.get(t) === kn ? La(i, r) : void 0) : (d = jt(xt(s, u), r + 1).slice(1, -1), s instanceof Date && (d = d.map(l => new Date(l)))), Ue(pe(a)) < 0 && d.reverse(), bc(t, n, {
        domain: d,
        range: e,
        reverse: c,
        unknown: o
    })
}

function bc(t, n, {
    domain: e = [0],
    unknown: r,
    scheme: i = "rdylbu",
    interpolate: a,
    range: o = a !== void 0 ? jt(a, e.length + 1) : lt.get(t) === kn ? La(i, e.length + 1) : void 0,
    reverse: f
}) {
    e = pe(e);
    const c = Ue(e);
    if (!isNaN(c) && !Jw(e, c)) throw new Error(`the ${t} scale has a non-monotonic domain`);
    return f && (o = Di(o)), {
        type: "threshold",
        scale: Td(c < 0 ? Di(e) : e, o === void 0 ? [] : o).unknown(r),
        domain: e,
        range: o
    }
}

function Jw(t, n) {
    for (let e = 1, r = t.length, i = t[0]; e < r; ++e) {
        const a = Lr(i, i = t[e]);
        if (a !== 0 && a !== n) return !1
    }
    return !0
}

function t5(t) {
    return {
        type: "identity",
        scale: lw(lt.get(t)) ? gd() : n => n
    }
}

function Dr(t, n = sh) {
    return t.length ? [_n(t, ({
        value: e
    }) => e === void 0 ? e : _n(e, n)), Xt(t, ({
        value: e
    }) => e === void 0 ? e : Xt(e, n))] : [0, 1]
}

function t1(t, n) {
    const e = lt.get(t);
    return (e === Kr || e === Jr || e === Qr ? n5 : Dr)(n)
}

function n5(t) {
    return [0, t.length ? Xt(t, ({
        value: n
    }) => n === void 0 ? n : Xt(n, sh)) : 1]
}

function e5(t, n) {
    const e = t.find(({
        radius: o
    }) => o !== void 0);
    if (e !== void 0) return [0, e.radius];
    const r = Ii(t, .5, ({
            value: o
        }) => o === void 0 ? NaN : Ii(o, .25, ec)),
        i = n.map(o => 3 * Math.sqrt(o / r)),
        a = 30 / Xt(i);
    return a < 1 ? i.map(o => o * a) : i
}

function r5(t, n) {
    const e = Eo(t, ({
            value: a
        }) => a === void 0 ? NaN : Eo(a, Math.abs)),
        r = n.map(a => 12 * a / e),
        i = 60 / Xt(r);
    return i < 1 ? r.map(a => a * i) : r
}

function i5(t) {
    for (const {
            value: n
        } of t)
        if (n !== void 0)
            for (let e of n) {
                if (e > 0) return Dr(t, ec);
                if (e < 0) return Dr(t, lh)
            }
    return [1, 10]
}

function a5(t) {
    const n = [];
    for (const {
            value: e
        } of t)
        if (e !== void 0)
            for (const r of e) n.push(r);
    return n
}

function yc(t) {
    return (n, e) => r => t(n + r * (e - n))
}
let yf = 0,
    wf;

function o5() {
    const t = yf;
    return yf = 0, wf = void 0, t
}

function On(t) {
    t !== wf && (wf = t, console.warn(t), ++yf)
}

function Ra(t, n, e, r, {
    type: i,
    nice: a,
    clamp: o,
    domain: f = Dr(r),
    unknown: c,
    pivot: s = 0,
    scheme: u,
    range: d,
    symmetric: l = !0,
    interpolate: h = lt.get(t) === kn ? u == null && d !== void 0 ? ie : mc(u !== void 0 ? u : "rdbu") : xt,
    reverse: p
}) {
    s = +s, f = pe(f);
    let [g, m] = f;
    if (f.length > 2 && On(`Warning: the diverging ${t} scale domain contains extra elements.`), Lr(g, m) < 0 && ([g, m] = [m, g], p = !p), g = Math.min(g, s), m = Math.max(m, s), typeof h != "function" && (h = Qh(h)), d !== void 0 && (h = h.length === 1 ? yc(h)(...d) : ha(h, d)), p && (h = Kh(h)), l) {
        const w = e.apply(s),
            y = w - e.apply(g),
            v = e.apply(m) - w;
        y < v ? g = e.invert(w - v) : y > v && (m = e.invert(w + y))
    }
    return n.domain([g, s, m]).unknown(c).interpolator(h), o && n.clamp(o), a && n.nice(a), {
        type: i,
        domain: [g, m],
        pivot: s,
        interpolate: h,
        scale: n
    }
}

function f5(t, n, e) {
    return Ra(t, Pd(), l5, n, e)
}

function c5(t, n, e) {
    return n1(t, n, { ...e,
        exponent: .5
    })
}

function n1(t, n, {
    exponent: e = 1,
    ...r
}) {
    return Ra(t, qd().exponent(e = +e), p5(e), n, { ...r,
        type: "diverging-pow"
    })
}

function u5(t, n, {
    base: e = 10,
    pivot: r = 1,
    domain: i = Dr(n, r < 0 ? lh : ec),
    ...a
}) {
    return Ra(t, Ud().base(e = +e), d5, n, {
        domain: i,
        pivot: r,
        ...a
    })
}

function s5(t, n, {
    constant: e = 1,
    ...r
}) {
    return Ra(t, zd().constant(e = +e), g5(e), n, r)
}
const l5 = {
        apply(t) {
            return t
        },
        invert(t) {
            return t
        }
    },
    d5 = {
        apply: Math.log,
        invert: Math.exp
    },
    h5 = {
        apply(t) {
            return Math.sign(t) * Math.sqrt(Math.abs(t))
        },
        invert(t) {
            return Math.sign(t) * (t * t)
        }
    };

function p5(t) {
    return t === .5 ? h5 : {
        apply(n) {
            return Math.sign(n) * Math.pow(Math.abs(n), t)
        },
        invert(n) {
            return Math.sign(n) * Math.pow(Math.abs(n), 1 / t)
        }
    }
}

function g5(t) {
    return {
        apply(n) {
            return Math.sign(n) * Math.log1p(Math.abs(n / t))
        },
        invert(n) {
            return Math.sign(n) * Math.expm1(Math.abs(n)) * t
        }
    }
}

function e1(t, n, e, r) {
    return ti(t, n, e, r)
}

function m5(t, n, e) {
    return e1(t, o8(), n, e)
}

function b5(t, n, e) {
    return e1(t, f8(), n, e)
}
const ni = Symbol("ordinal");

function r1(t, n, e, {
    type: r,
    interval: i,
    domain: a,
    range: o,
    reverse: f,
    hint: c
}) {
    return i = Zr(i, r), a === void 0 && (a = a1(e, i, t)), (r === "categorical" || r === ni) && (r = "ordinal"), f && (a = Di(a)), a = n.domain(a).domain(), o !== void 0 && (typeof o == "function" && (o = o(a)), n.range(o)), {
        type: r,
        domain: a,
        range: o,
        scale: n,
        hint: c,
        interval: i
    }
}

function y5(t, n, {
    type: e,
    interval: r,
    domain: i,
    range: a,
    scheme: o,
    unknown: f,
    ...c
}) {
    r = Zr(r, e), i === void 0 && (i = a1(n, r, t));
    let s;
    if (lt.get(t) === Ia) s = x5(n), a = a === void 0 ? $5(s) : ht(a, hc);
    else if (lt.get(t) === kn && (a === void 0 && (e === "ordinal" || e === ni) && (a = Hw(i, o), a !== void 0 && (o = void 0)), o === void 0 && a === void 0 && (o = e === "ordinal" ? "turbo" : "observable10"), o !== void 0))
        if (a !== void 0) {
            const u = mc(o),
                d = a[0],
                l = a[1] - a[0];
            a = ({
                length: h
            }) => jt(p => u(d + l * p), h)
        } else a = Zh(o);
    if (f === af) throw new Error(`implicit unknown on ${t} scale is not supported`);
    return r1(t, Xf().unknown(f), n, { ...c,
        type: e,
        domain: i,
        range: a,
        hint: s
    })
}

function w5(t, n, {
    align: e = .5,
    padding: r = .5,
    ...i
}) {
    return i1(z2().align(e).padding(r), n, i, t)
}

function v5(t, n, {
    align: e = .5,
    padding: r = .1,
    paddingInner: i = r,
    paddingOuter: a = t === "fx" || t === "fy" ? 0 : r,
    ...o
}) {
    return i1(va().align(e).paddingInner(i).paddingOuter(a), n, o, t)
}

function i1(t, n, e, r) {
    let {
        round: i
    } = e;
    return i !== void 0 && t.round(i = !!i), t = r1(r, t, n, e), t.round = i, t
}

function a1(t, n, e) {
    const r = new ca;
    for (const {
            value: i,
            domain: a
        } of t) {
        if (a !== void 0) return a();
        if (i !== void 0)
            for (const o of i) r.add(o)
    }
    if (n !== void 0) {
        const [i, a] = Fn(r).map(n.floor, n);
        return n.range(i, n.offset(a))
    }
    if (r.size > 1e4 && lt.get(e) === an) throw new Error(`implicit ordinal domain of ${e} scale has more than 10,000 values`);
    return Ci(r, Qt)
}

function fs(t, n) {
    let e;
    for (const {
            hint: r
        } of t) {
        const i = r ? .[n];
        if (i !== void 0) {
            if (e === void 0) e = i;
            else if (e !== i) return
        }
    }
    return e
}

function x5(t) {
    return {
        fill: fs(t, "fill"),
        stroke: fs(t, "stroke")
    }
}

function $5(t) {
    return Ct(t.fill) ? E8 : C8
}

function vf(t, {
    label: n,
    inset: e = 0,
    insetTop: r = e,
    insetRight: i = e,
    insetBottom: a = e,
    insetLeft: o = e,
    round: f,
    nice: c,
    clamp: s,
    zero: u,
    align: d,
    padding: l,
    projection: h,
    facet: {
        label: p = n
    } = {},
    ...g
} = {}) {
    const m = {};
    for (const [w, y] of t) {
        const v = g[w],
            b = A5(w, y, {
                round: lt.get(w) === an ? f : void 0,
                nice: c,
                clamp: s,
                zero: u,
                align: d,
                padding: l,
                projection: h,
                ...v
            });
        if (b) {
            let {
                label: x = w === "fx" || w === "fy" ? p : n,
                percent: $,
                transform: M,
                inset: _,
                insetTop: A = _ !== void 0 ? _ : w === "y" ? r : 0,
                insetRight: N = _ !== void 0 ? _ : w === "x" ? i : 0,
                insetBottom: T = _ !== void 0 ? _ : w === "y" ? a : 0,
                insetLeft: I = _ !== void 0 ? _ : w === "x" ? o : 0
            } = v || {};
            if (M == null) M = void 0;
            else if (typeof M != "function") throw new Error("invalid scale transform; not a function");
            b.percent = !!$, b.label = x === void 0 ? T5(y, b) : x, b.transform = M, w === "x" || w === "fx" ? (b.insetLeft = +I, b.insetRight = +N) : (w === "y" || w === "fy") && (b.insetTop = +A, b.insetBottom = +T), m[w] = b
        }
    }
    return m
}

function cs(t) {
    const n = {},
        e = {
            scales: n
        };
    for (const [r, i] of Object.entries(t)) {
        const {
            scale: a,
            type: o,
            interval: f,
            label: c
        } = i;
        n[r] = I5(i), e[r] = a, a.type = o, f != null && (a.interval = f), c != null && (a.label = c)
    }
    return e
}

function M5(t, n) {
    const {
        x: e,
        y: r,
        fx: i,
        fy: a
    } = t, o = i || a ? wc(n) : n;
    i && us(i, o), a && ss(a, o);
    const f = i || a ? o1(t, n) : n;
    e && us(e, f), r && ss(r, f)
}

function T5(t = [], n) {
    let e;
    for (const {
            label: r
        } of t)
        if (r !== void 0) {
            if (e === void 0) e = r;
            else if (e !== r) return
        }
    if (e !== void 0) return !me(n) && n.percent && (e = `${e} (%)`), {
        inferred: !0,
        toString: () => e
    }
}

function _5(t) {
    return Math.sign(Ue(t.domain())) * Math.sign(Ue(t.range()))
}

function wc(t) {
    const {
        marginTop: n,
        marginRight: e,
        marginBottom: r,
        marginLeft: i,
        width: a,
        height: o,
        facet: {
            marginTop: f,
            marginRight: c,
            marginBottom: s,
            marginLeft: u
        }
    } = t;
    return {
        marginTop: Math.max(n, f),
        marginRight: Math.max(e, c),
        marginBottom: Math.max(r, s),
        marginLeft: Math.max(i, u),
        width: a,
        height: o
    }
}

function o1({
    fx: t,
    fy: n
}, e) {
    const {
        marginTop: r,
        marginRight: i,
        marginBottom: a,
        marginLeft: o,
        width: f,
        height: c
    } = wc(e);
    return {
        marginTop: r,
        marginRight: i,
        marginBottom: a,
        marginLeft: o,
        width: t ? t.scale.bandwidth() + o + i : f,
        height: n ? n.scale.bandwidth() + r + a : c,
        facet: {
            width: f,
            height: c
        }
    }
}

function us(t, n) {
    if (t.range === void 0) {
        const {
            insetLeft: e,
            insetRight: r
        } = t, {
            width: i,
            marginLeft: a = 0,
            marginRight: o = 0
        } = n, f = a + e, c = i - o - r;
        t.range = [f, Math.max(f, c)], me(t) || (t.range = c1(t)), t.scale.range(t.range)
    }
    f1(t)
}

function ss(t, n) {
    if (t.range === void 0) {
        const {
            insetTop: e,
            insetBottom: r
        } = t, {
            height: i,
            marginTop: a = 0,
            marginBottom: o = 0
        } = n, f = a + e, c = i - o - r;
        t.range = [Math.max(f, c), f], me(t) ? t.range.reverse() : t.range = c1(t), t.scale.range(t.range)
    }
    f1(t)
}

function f1(t) {
    t.round === void 0 && E5(t) && S5(t) <= 30 && t.scale.round(!0)
}

function S5({
    scale: t
}) {
    const n = t.domain().length,
        [e, r] = t.range(),
        i = t.paddingInner ? t.paddingInner() : 1,
        a = t.paddingOuter ? t.paddingOuter() : t.padding(),
        o = n - i,
        f = Math.abs(r - e) / Math.max(1, o + a * 2);
    return (f - Math.floor(f)) * o
}

function c1(t) {
    const n = t.scale.domain().length + u1(t);
    if (!(n > 2)) return t.range;
    const [e, r] = t.range;
    return Array.from({
        length: n
    }, (i, a) => e + a / (n - 1) * (r - e))
}

function A5(t, n = [], e = {}) {
    const r = C5(t, n, e);
    if (e.type === void 0 && e.domain === void 0 && e.range === void 0 && e.interval == null && t !== "fx" && t !== "fy" && me({
            type: r
        })) {
        const i = n.map(({
            value: a
        }) => a).filter(a => a !== void 0);
        i.some(Bt) ? On(`Warning: some data associated with the ${t} scale are dates. Dates are typically associated with a "utc" or "time" scale rather than a "${xe(r)}" scale. If you are using a bar mark, you probably want a rect mark with the interval option instead; if you are using a group transform, you probably want a bin transform instead. If you want to treat this data as ordinal, you can specify the interval of the ${t} scale (e.g., d3.utcDay), or you can suppress this warning by setting the type of the ${t} scale to "${xe(r)}".`) : i.some(nw) ? On(`Warning: some data associated with the ${t} scale are strings that appear to be dates (e.g., YYYY-MM-DD). If these strings represent dates, you should parse them to Date objects. Dates are typically associated with a "utc" or "time" scale rather than a "${xe(r)}" scale. If you are using a bar mark, you probably want a rect mark with the interval option instead; if you are using a group transform, you probably want a bin transform instead. If you want to treat this data as ordinal, you can suppress this warning by setting the type of the ${t} scale to "${xe(r)}".`) : i.some(ew) && On(`Warning: some data associated with the ${t} scale are strings that appear to be numbers. If these strings represent numbers, you should parse or coerce them to numbers. Numbers are typically associated with a "linear" scale rather than a "${xe(r)}" scale. If you want to treat this data as ordinal, you can specify the interval of the ${t} scale (e.g., 1 for integers), or you can suppress this warning by setting the type of the ${t} scale to "${xe(r)}".`)
    }
    switch (e.type = r, r) {
        case "diverging":
        case "diverging-sqrt":
        case "diverging-pow":
        case "diverging-log":
        case "diverging-symlog":
        case "cyclical":
        case "sequential":
        case "linear":
        case "sqrt":
        case "threshold":
        case "quantile":
        case "pow":
        case "log":
        case "symlog":
            e = hi(n, e, Xu);
            break;
        case "identity":
            switch (lt.get(t)) {
                case an:
                    e = hi(n, e, Xu);
                    break;
                case Ia:
                    e = hi(n, e, N5);
                    break
            }
            break;
        case "utc":
        case "time":
            e = hi(n, e, Th);
            break
    }
    switch (r) {
        case "diverging":
            return f5(t, n, e);
        case "diverging-sqrt":
            return c5(t, n, e);
        case "diverging-pow":
            return n1(t, n, e);
        case "diverging-log":
            return u5(t, n, e);
        case "diverging-symlog":
            return s5(t, n, e);
        case "categorical":
        case "ordinal":
        case ni:
            return y5(t, n, e);
        case "cyclical":
        case "sequential":
        case "linear":
            return Gw(t, n, e);
        case "sqrt":
            return Xw(t, n, e);
        case "threshold":
            return bc(t, n, e);
        case "quantile":
            return Kw(t, n, e);
        case "quantize":
            return Qw(t, n, e);
        case "pow":
            return Jh(t, n, e);
        case "log":
            return jw(t, n, e);
        case "symlog":
            return Zw(t, n, e);
        case "utc":
            return b5(t, n, e);
        case "time":
            return m5(t, n, e);
        case "point":
            return w5(t, n, e);
        case "band":
            return v5(t, n, e);
        case "identity":
            return t5(t);
        case void 0:
            return;
        default:
            throw new Error(`unknown scale type: ${r}`)
    }
}

function xe(t) {
    return typeof t == "symbol" ? t.description : t
}

function ls(t) {
    return typeof t == "string" ? `${t}`.toLowerCase() : t
}
const ds = {
    toString: () => "projection"
};

function C5(t, n, {
    type: e,
    domain: r,
    range: i,
    scheme: a,
    pivot: o,
    projection: f
}) {
    if (e = ls(e), t === "fx" || t === "fy") return "band";
    (t === "x" || t === "y") && f != null && (e = ds);
    for (const u of n) {
        const d = ls(u.type);
        if (d !== void 0) {
            if (e === void 0) e = d;
            else if (e !== d) throw new Error(`scale incompatible with channel: ${e} !== ${d}`)
        }
    }
    if (e === ds) return;
    if (e !== void 0) return e;
    if (r === void 0 && !n.some(({
            value: u
        }) => u !== void 0)) return;
    const c = lt.get(t);
    if (c === Kr) return "sqrt";
    if (c === Jr || c === Qr) return "linear";
    if (c === Ia) return "ordinal";
    const s = (r ? ? i) ? .length;
    if (s < 2 || s > 2) return ho(c);
    if (r !== void 0) {
        if (ju(r)) return ho(c);
        if (Bt(r)) return "utc"
    } else {
        const u = n.map(({
            value: d
        }) => d).filter(d => d !== void 0);
        if (u.some(ju)) return ho(c);
        if (u.some(Bt)) return "utc"
    }
    if (c === kn) {
        if (o != null || Yw(a)) return "diverging";
        if (Ww(a)) return "categorical"
    }
    return "linear"
}

function ho(t) {
    switch (t) {
        case an:
            return "point";
        case kn:
            return ni;
        default:
            return "ordinal"
    }
}

function me({
    type: t
}) {
    return t === "ordinal" || t === "point" || t === "band" || t === ni
}

function u1({
    type: t
}) {
    return t === "threshold"
}

function E5({
    type: t
}) {
    return t === "point" || t === "band"
}

function He(t) {
    if (t === void 0) return !0;
    const n = t.domain(),
        e = t(n[0]);
    for (let r = 1, i = n.length; r < i; ++r)
        if (t(n[r]) - e) return !1;
    return !0
}

function hi(t, {
    domain: n,
    ...e
}, r) {
    for (const i of t) i.value !== void 0 && (n === void 0 && (n = i.value ? .domain), i.value = r(i.value));
    return {
        domain: n === void 0 ? n : r(n),
        ...e
    }
}

function N5(t) {
    return ht(t, hc)
}

function k5(t) {
    return n => {
        if (!lt.has(n = `${n}`)) throw new Error(`unknown scale: ${n}`);
        return t[n]
    }
}

function I5({
    scale: t,
    type: n,
    domain: e,
    range: r,
    interpolate: i,
    interval: a,
    transform: o,
    percent: f,
    pivot: c
}) {
    if (n === "identity") return {
        type: "identity",
        apply: u => u,
        invert: u => u
    };
    const s = t.unknown ? t.unknown() : void 0;
    return {
        type: n,
        domain: Er(e),
        ...r !== void 0 && {
            range: Er(r)
        },
        ...o !== void 0 && {
            transform: o
        },
        ...f && {
            percent: f
        },
        ...s !== void 0 && {
            unknown: s
        },
        ...a !== void 0 && {
            interval: a
        },
        ...i !== void 0 && {
            interpolate: i
        },
        ...t.clamp && {
            clamp: t.clamp()
        },
        ...c !== void 0 && {
            pivot: c,
            symmetric: !1
        },
        ...t.base && {
            base: t.base()
        },
        ...t.exponent && {
            exponent: t.exponent()
        },
        ...t.constant && {
            constant: t.constant()
        },
        ...t.align && {
            align: t.align(),
            round: t.round()
        },
        ...t.padding && (t.paddingInner ? {
            paddingInner: t.paddingInner(),
            paddingOuter: t.paddingOuter()
        } : {
            padding: t.padding()
        }),
        ...t.bandwidth && {
            bandwidth: t.bandwidth(),
            step: t.step()
        },
        apply: u => t(u),
        ...t.invert && {
            invert: u => t.invert(u)
        }
    }
}

function D5(t, n) {
    const {
        fx: e,
        fy: r
    } = vf(t, n), i = e ? .scale.domain(), a = r ? .scale.domain();
    return i && a ? Ap(i, a).map(([o, f], c) => ({
        x: o,
        y: f,
        i: c
    })) : i ? i.map((o, f) => ({
        x: o,
        i: f
    })) : a ? a.map((o, f) => ({
        y: o,
        i: f
    })) : void 0
}

function L5(t, {
    x: n,
    y: e
}) {
    return n && = xf(n), e && = xf(e), t.filter(n && e ? r => n.has(r.x) && e.has(r.y) : n ? r => n.has(r.x) : r => e.has(r.y)).sort(n && e ? (r, i) => n.get(r.x) - n.get(i.x) || e.get(r.y) - e.get(i.y) : n ? (r, i) => n.get(r.x) - n.get(i.x) : (r, i) => e.get(r.y) - e.get(i.y))
}

function vc(t, {
    fx: n,
    fy: e
}) {
    const r = Nn(t),
        i = n ? .value,
        a = e ? .value;
    return n && e ? _e(r, o => (o.fx = i[o[0]], o.fy = a[o[0]], o), o => i[o], o => a[o]) : n ? _e(r, o => (o.fx = i[o[0]], o), o => i[o]) : _e(r, o => (o.fy = a[o[0]], o), o => a[o])
}

function R5(t, n, {
    marginTop: e,
    marginLeft: r
}) {
    const i = t ? ({
            x: o
        }) => t(o) - r : () => 0,
        a = n ? ({
            y: o
        }) => n(o) - e : () => 0;
    return function(o) {
        this.tagName === "svg" ? (this.setAttribute("x", i(o)), this.setAttribute("y", a(o))) : this.setAttribute("transform", `translate(${i(o)},${a(o)})`)
    }
}

function F5(t) {
    const n = [],
        e = new Uint32Array(Pn(t, r => r.length));
    for (const r of t) {
        let i = 0;
        for (const a of t) r !== a && (e.set(a, i), i += a.length);
        n.push(e.slice(0, i))
    }
    return n
}
const O5 = new Map([
    ["top", po],
    ["right", bo],
    ["bottom", go],
    ["left", mo],
    ["top-left", pi(po, mo)],
    ["top-right", pi(po, bo)],
    ["bottom-left", pi(go, mo)],
    ["bottom-right", pi(go, bo)],
    ["top-empty", z5],
    ["right-empty", H5],
    ["bottom-empty", q5],
    ["left-empty", W5],
    ["empty", B5]
]);

function P5(t) {
    if (t == null) return null;
    const n = O5.get(`${t}`.toLowerCase());
    if (n) return n;
    throw new Error(`invalid facet anchor: ${t}`)
}
const hs = new WeakMap;

function xf(t) {
    let n = hs.get(t);
    return n || hs.set(t, n = new ne(ht(t, (e, r) => [e, r]))), n
}

function Yn(t, n) {
    return xf(t).get(n)
}

function U5(t, n, e) {
    return n = Tn(n), e = Tn(e), t.find(r => Object.is(Tn(r.x), n) && Object.is(Tn(r.y), e))
}

function Fa(t, n, e) {
    return U5(t, n, e) ? .empty
}

function po(t, {
    y: n
}, {
    y: e
}) {
    return n ? Yn(n, e) === 0 : !0
}

function go(t, {
    y: n
}, {
    y: e
}) {
    return n ? Yn(n, e) === n.length - 1 : !0
}

function mo(t, {
    x: n
}, {
    x: e
}) {
    return n ? Yn(n, e) === 0 : !0
}

function bo(t, {
    x: n
}, {
    x: e
}) {
    return n ? Yn(n, e) === n.length - 1 : !0
}

function z5(t, {
    y: n
}, {
    x: e,
    y: r,
    empty: i
}) {
    if (i) return !1;
    if (!n) return;
    const a = Yn(n, r);
    if (a > 0) return Fa(t, e, n[a - 1])
}

function q5(t, {
    y: n
}, {
    x: e,
    y: r,
    empty: i
}) {
    if (i) return !1;
    if (!n) return;
    const a = Yn(n, r);
    if (a < n.length - 1) return Fa(t, e, n[a + 1])
}

function W5(t, {
    x: n
}, {
    x: e,
    y: r,
    empty: i
}) {
    if (i) return !1;
    if (!n) return;
    const a = Yn(n, e);
    if (a > 0) return Fa(t, n[a - 1], r)
}

function H5(t, {
    x: n
}, {
    x: e,
    y: r,
    empty: i
}) {
    if (i) return !1;
    if (!n) return;
    const a = Yn(n, e);
    if (a < n.length - 1) return Fa(t, n[a + 1], r)
}

function B5(t, n, {
    empty: e
}) {
    return e
}

function pi(t, n) {
    return function() {
        return t.apply(null, arguments) && n.apply(null, arguments)
    }
}

function yo(t, {
    channels: {
        fx: n,
        fy: e
    },
    groups: r
}) {
    return n && e ? t.map(({
        x: i,
        y: a
    }) => r.get(i) ? .get(a) ? ? []) : n ? t.map(({
        x: i
    }) => r.get(i) ? ? []) : t.map(({
        y: i
    }) => r.get(i) ? ? [])
}
const s1 = Math.PI,
    mn = 2 * s1,
    wo = .618;

function Y5({
    projection: t,
    inset: n = 0,
    insetTop: e = n,
    insetRight: r = n,
    insetBottom: i = n,
    insetLeft: a = n
} = {}, o) {
    if (t == null) return;
    if (typeof t.stream == "function") return t;
    let f, c, s = "frame";
    if (Bn(t)) {
        let x;
        if ({
                type: t,
                domain: c,
                inset: x,
                insetTop: e = x !== void 0 ? x : e,
                insetRight: r = x !== void 0 ? x : r,
                insetBottom: i = x !== void 0 ? x : i,
                insetLeft: a = x !== void 0 ? x : a,
                clip: s = s,
                ...f
            } = t, t == null) return
    }
    typeof t != "function" && ({
        type: t
    } = $f(t));
    const {
        width: u,
        height: d,
        marginLeft: l,
        marginRight: h,
        marginTop: p,
        marginBottom: g
    } = o, m = u - l - h - a - r, w = d - p - g - e - i;
    if (t = t ? .({
            width: m,
            height: w,
            clip: s,
            ...f
        }), t == null) return;
    s = V5(s, l, p, u - h, d - g);
    let y = l + a,
        v = p + e,
        b;
    if (c != null) {
        const [
            [x, $],
            [M, _]
        ] = Bf(t).bounds(c), A = Math.min(m / (M - x), w / (_ - $));
        A > 0 ? (y -= (A * (x + M) - m) / 2, v -= (A * ($ + _) - w) / 2, b = Zi({
            point(N, T) {
                this.stream.point(N * A + y, T * A + v)
            }
        })) : On("Warning: the projection could not be fit to the specified domain; using the default scale.")
    }
    return b ? ? = y === 0 && v === 0 ? l1() : Zi({
        point(x, $) {
            this.stream.point(x + y, $ + v)
        }
    }), {
        stream: x => t.stream(b.stream(s(x)))
    }
}

function $f(t) {
    switch (`${t}`.toLowerCase()) {
        case "albers-usa":
            return Yt(S2, .7463, .4673);
        case "albers":
            return gi(ed, .7463, .4673);
        case "azimuthal-equal-area":
            return Yt(A2, 4, 4);
        case "azimuthal-equidistant":
            return Yt(C2, mn, mn);
        case "conic-conformal":
            return gi(N2, mn, mn);
        case "conic-equal-area":
            return gi(Ki, 6.1702, 2.9781);
        case "conic-equidistant":
            return gi(D2, 7.312, 3.6282);
        case "equal-earth":
            return Yt(R2, 5.4133, 2.6347);
        case "equirectangular":
            return Yt(k2, mn, s1);
        case "gnomonic":
            return Yt(F2, 3.4641, 3.4641);
        case "identity":
            return {
                type: l1
            };
        case "reflect-y":
            return {
                type: G5
            };
        case "mercator":
            return Yt(od, mn, mn);
        case "orthographic":
            return Yt(O2, 2, 2);
        case "stereographic":
            return Yt(P2, 2, 2);
        case "transverse-mercator":
            return Yt(U2, mn, mn);
        default:
            throw new Error(`unknown projection type: ${t}`)
    }
}

function V5(t, n, e, r, i) {
    if (t === !1 || t == null || typeof t == "number") return a => a;
    switch (t === !0 && (t = "frame"), `${t}`.toLowerCase()) {
        case "frame":
            return zl(n, e, r, i);
        default:
            throw new Error(`unknown projection clip type: ${t}`)
    }
}

function Yt(t, n, e) {
    return {
        type: ({
            width: r,
            height: i,
            rotate: a,
            precision: o = .15,
            clip: f
        }) => {
            const c = t();
            return o != null && c.precision ? .(o), a != null && c.rotate ? .(a), typeof f == "number" && c.clipAngle ? .(f), r != null && (c.scale(Math.min(r / n, i / e)), c.translate([r / 2, i / 2])), c
        },
        aspectRatio: e / n
    }
}

function gi(t, n, e) {
    const {
        type: r,
        aspectRatio: i
    } = Yt(t, n, e);
    return {
        type: a => {
            const {
                parallels: o,
                domain: f,
                width: c,
                height: s
            } = a, u = r(a);
            return o != null && (u.parallels(o), f === void 0 && c != null && u.fitSize([c, s], {
                type: "Sphere"
            })), u
        },
        aspectRatio: i
    }
}
const l1 = Mn({
        stream: t => t
    }),
    G5 = Mn(Zi({
        point(t, n) {
            this.stream.point(t, -n)
        }
    }));

function X5(t, n, e, r) {
    const i = e[t],
        a = e[n],
        o = i.length,
        f = e[t] = new Float64Array(o).fill(NaN),
        c = e[n] = new Float64Array(o).fill(NaN);
    let s;
    const u = r.stream({
        point(d, l) {
            f[s] = d, c[s] = l
        }
    });
    for (s = 0; s < o; ++s) u.point(i[s], a[s])
}

function j5({
    projection: t
} = {}) {
    return t == null ? !1 : typeof t.stream == "function" ? !0 : (Bn(t) && (t = t.type), t != null)
}

function Z5(t) {
    if (typeof t ? .stream == "function") return wo;
    if (Bn(t)) {
        let n, e;
        if ({
                domain: n,
                type: t,
                ...e
            } = t, n != null && t != null) {
            const r = typeof t == "string" ? $f(t).type : t,
                [
                    [i, a],
                    [o, f]
                ] = Bf(r({ ...e,
                    width: 100,
                    height: 100
                })).bounds(n),
                c = (f - a) / (o - i);
            return c && isFinite(c) ? c < .2 ? .2 : c > 5 ? 5 : c : wo
        }
    }
    if (t != null) {
        if (typeof t != "function") {
            const {
                aspectRatio: n
            } = $f(t);
            if (n) return n
        }
        return wo
    }
}

function K5(t) {
    const n = [],
        e = [],
        r = {
            scale: "x",
            value: n
        },
        i = {
            scale: "y",
            value: e
        },
        a = {
            point(o, f) {
                n.push(o), e.push(f)
            },
            lineStart() {},
            lineEnd() {},
            polygonStart() {},
            polygonEnd() {},
            sphere() {}
        };
    for (const o of t.value) Xn(o, a);
    return [r, i]
}

function Q5({
    x: t,
    y: n
}) {
    if (t || n) return t ? ? = e => e, n ? ? = e => e, Zi({
        point(e, r) {
            this.stream.point(t(e), n(r))
        }
    })
}

function xc(t = {}) {
    const {
        document: n = typeof window < "u" ? window.document : void 0,
        clip: e
    } = t;
    return {
        document: n,
        clip: Dh(e)
    }
}

function St(t, {
    document: n
}) {
    return Zn(sa(t).call(n.documentElement))
}
const Mf = Symbol("unset");

function $c(t) {
    return (t.length === 1 ? J5 : t3)(t)
}

function J5(t) {
    let n, e = Mf;
    return r => (Object.is(e, r) || (e = r, n = t(r)), n)
}

function t3(t) {
    let n, e;
    return (...r) => ((e ? .length !== r.length || e.some((i, a) => !Object.is(i, r[a]))) && (e = r, n = t(...r)), n)
}
const n3 = $c(t => new Intl.NumberFormat(t));
$c((t, n) => new Intl.DateTimeFormat(t, {
    timeZone: "UTC",
    ...n && {
        month: n
    }
}));
$c((t, n) => new Intl.DateTimeFormat(t, {
    timeZone: "UTC",
    ...n && {
        weekday: n
    }
}));

function e3(t = "en-US") {
    const n = n3(t);
    return e => e != null && !isNaN(e) ? n.format(e) : void 0
}

function r3(t) {
    return N8(t, "Invalid Date")
}

function i3(t = "en-US") {
    const n = e3(t);
    return e => (e instanceof Date ? r3 : typeof e == "number" ? n : $t)(e)
}
const Be = i3(),
    Dt = (typeof window < "u" ? window.devicePixelRatio > 1 : typeof it > "u") ? 0 : .5;
let a3 = 0;

function d1() {
    return `plot-clip-${++a3}`
}

function o3(t, {
    title: n,
    href: e,
    ariaLabel: r,
    ariaDescription: i,
    ariaHidden: a,
    target: o,
    fill: f,
    fillOpacity: c,
    stroke: s,
    strokeWidth: u,
    strokeOpacity: d,
    strokeLinejoin: l,
    strokeLinecap: h,
    strokeMiterlimit: p,
    strokeDasharray: g,
    strokeDashoffset: m,
    opacity: w,
    mixBlendMode: y,
    imageFilter: v,
    paintOrder: b,
    pointerEvents: x,
    shapeRendering: $,
    channels: M
}, {
    ariaLabel: _,
    fill: A = "currentColor",
    fillOpacity: N,
    stroke: T = "none",
    strokeOpacity: I,
    strokeWidth: F,
    strokeLinecap: R,
    strokeLinejoin: S,
    strokeMiterlimit: L,
    paintOrder: D
}) {
    A === null && (f = null, c = null), T === null && (s = null, d = null), Ct(A) ? !Ct(T) && (!Ct(f) || M ? .fill) && (T = "none") : Ct(T) && (!Ct(s) || M ? .stroke) && (A = "none");
    const [H, k] = En(f, A), [U, z] = It(c, N), [B, q] = En(s, T), [K, J] = It(d, I), [tt, P] = It(w);
    kr(q) || (u === void 0 && (u = F), h === void 0 && (h = R), l === void 0 && (l = S), p === void 0 && !ow(l) && (p = L), !kr(k) && b === void 0 && (b = D));
    const [nt, E] = It(u);
    return A !== null && (t.fill = vt(k, "currentColor"), t.fillOpacity = or(z, 1)), T !== null && (t.stroke = vt(q, "none"), t.strokeWidth = or(E, 1), t.strokeOpacity = or(J, 1), t.strokeLinejoin = vt(l, "miter"), t.strokeLinecap = vt(h, "butt"), t.strokeMiterlimit = or(p, 4), t.strokeDasharray = vt(g, "none"), t.strokeDashoffset = vt(m, "0")), t.target = $t(o), t.ariaLabel = $t(_), t.ariaDescription = $t(i), t.ariaHidden = $t(a), t.opacity = or(P, 1), t.mixBlendMode = vt(y, "normal"), t.imageFilter = vt(v, "none"), t.paintOrder = vt(b, "normal"), t.pointerEvents = vt(x, "auto"), t.shapeRendering = vt($, "auto"), {
        title: {
            value: n,
            optional: !0,
            filter: null
        },
        href: {
            value: e,
            optional: !0,
            filter: null
        },
        ariaLabel: {
            value: r,
            optional: !0,
            filter: null
        },
        fill: {
            value: H,
            scale: "auto",
            optional: !0
        },
        fillOpacity: {
            value: U,
            scale: "auto",
            optional: !0
        },
        stroke: {
            value: B,
            scale: "auto",
            optional: !0
        },
        strokeOpacity: {
            value: K,
            scale: "auto",
            optional: !0
        },
        strokeWidth: {
            value: nt,
            optional: !0
        },
        opacity: {
            value: tt,
            scale: "auto",
            optional: !0
        }
    }
}

function f3(t, n) {
    n && t.filter(e => nc(n[e])).append("title").call(u3, n)
}

function c3(t, n) {
    n && t.filter(([e]) => nc(n[e])).append("title").call(s3, n)
}

function u3(t, n) {
    n && t.text(e => Be(n[e]))
}

function s3(t, n) {
    n && t.text(([e]) => Be(n[e]))
}

function ue(t, {
    target: n,
    tip: e
}, {
    ariaLabel: r,
    title: i,
    fill: a,
    fillOpacity: o,
    stroke: f,
    strokeOpacity: c,
    strokeWidth: s,
    opacity: u,
    href: d
}) {
    r && V(t, "aria-label", l => r[l]), a && V(t, "fill", l => a[l]), o && V(t, "fill-opacity", l => o[l]), f && V(t, "stroke", l => f[l]), c && V(t, "stroke-opacity", l => c[l]), s && V(t, "stroke-width", l => s[l]), u && V(t, "opacity", l => u[l]), d && h1(t, l => d[l], n), e || f3(t, i)
}

function q4(t, {
    target: n,
    tip: e
}, {
    ariaLabel: r,
    title: i,
    fill: a,
    fillOpacity: o,
    stroke: f,
    strokeOpacity: c,
    strokeWidth: s,
    opacity: u,
    href: d
}) {
    r && V(t, "aria-label", ([l]) => r[l]), a && V(t, "fill", ([l]) => a[l]), o && V(t, "fill-opacity", ([l]) => o[l]), f && V(t, "stroke", ([l]) => f[l]), c && V(t, "stroke-opacity", ([l]) => c[l]), s && V(t, "stroke-width", ([l]) => s[l]), u && V(t, "opacity", ([l]) => u[l]), d && h1(t, ([l]) => d[l], n), e || c3(t, i)
}

function l3({
    ariaLabel: t,
    title: n,
    fill: e,
    fillOpacity: r,
    stroke: i,
    strokeOpacity: a,
    strokeWidth: o,
    opacity: f,
    href: c
}, {
    tip: s
}) {
    return [t, s ? void 0 : n, e, r, i, a, o, f, c].filter(u => u !== void 0)
}

function d3(t, n, e) {
    const r = Rr(t, i => n[i]);
    return e === void 0 && r.size > 1 + t.length >> 1 && On("Warning: the implicit z channel has high cardinality. This may occur when the fill or stroke channel is associated with quantitative data rather than ordinal or categorical data. You can suppress this warning by setting the z option explicitly; if this data represents a single series, set z to null."), r.values()
}

function* W4(t, n, e, r) {
    const {
        z: i
    } = e, {
        z: a
    } = r, o = l3(r, e), f = [...n, ...o];
    for (const c of a ? d3(t, a, i) : [t]) {
        let s, u;
        t: for (const d of c) {
            for (const l of f)
                if (!zn(l[d])) {
                    u && u.push(-1);
                    continue t
                }
            if (s === void 0) {
                u && (yield u), s = o.map(l => Tn(l[d])), u = [d];
                continue
            }
            u.push(d);
            for (let l = 0; l < o.length; ++l)
                if (Tn(o[l][d]) !== s[l]) {
                    yield u, s = o.map(p => Tn(p[d])), u = [d];
                    continue t
                }
        }
        u && (yield u)
    }
}

function h3(t, n, e, r) {
    let i;
    const {
        clip: a = r.clip
    } = n;
    a === "frame" ? (t = St("svg:g", r).each(function() {
        this.appendChild(t.node()), t.node = () => this
    }), i = g3(r, e)) : a && (i = b3(a, r)), V(t, "aria-label", n.ariaLabel), V(t, "aria-description", n.ariaDescription), V(t, "aria-hidden", n.ariaHidden), V(t, "clip-path", i)
}

function p3(t) {
    const n = new WeakMap;
    return (e, r) => {
        let i = n.get(e);
        if (!i) {
            const a = d1();
            Zn(e.ownerSVGElement).append("clipPath").attr("id", a).call(t, e, r), n.set(e, i = `url(#${a})`)
        }
        return i
    }
}
const g3 = p3((t, n, e) => {
        const {
            width: r,
            height: i,
            marginLeft: a,
            marginRight: o,
            marginTop: f,
            marginBottom: c
        } = e;
        t.append("rect").attr("x", a).attr("y", f).attr("width", r - o - a).attr("height", i - f - c)
    }),
    ps = new WeakMap,
    m3 = {
        type: "Sphere"
    };

function b3(t, n) {
    let e, r;
    if ((e = ps.get(n)) || ps.set(n, e = new WeakMap), t.type === "Sphere" && (t = m3), !(r = e.get(t))) {
        const i = d1();
        Zn(n.ownerSVGElement).append("clipPath").attr("id", i).append("path").attr("d", n.path()(t)), e.set(t, r = `url(#${i})`)
    }
    return r
}

function be(t, n, e, r) {
    h3(t, n, e, r), V(t, "class", n.className), V(t, "fill", n.fill), V(t, "fill-opacity", n.fillOpacity), V(t, "stroke", n.stroke), V(t, "stroke-width", n.strokeWidth), V(t, "stroke-opacity", n.strokeOpacity), V(t, "stroke-linejoin", n.strokeLinejoin), V(t, "stroke-linecap", n.strokeLinecap), V(t, "stroke-miterlimit", n.strokeMiterlimit), V(t, "stroke-dasharray", n.strokeDasharray), V(t, "stroke-dashoffset", n.strokeDashoffset), V(t, "shape-rendering", n.shapeRendering), V(t, "filter", n.imageFilter), V(t, "paint-order", n.paintOrder);
    const {
        pointerEvents: i = r.pointerSticky === !1 ? "none" : void 0
    } = n;
    V(t, "pointer-events", i)
}

function qn(t, n) {
    y3(t, "mix-blend-mode", n.mixBlendMode), V(t, "opacity", n.opacity)
}

function h1(t, n, e) {
    t.each(function(r) {
        const i = n(r);
        if (i != null) {
            const a = this.ownerDocument.createElementNS(Ee.svg, "a");
            a.setAttribute("fill", "inherit"), a.setAttributeNS(Ee.xlink, "href", i), e != null && a.setAttribute("target", e), this.parentNode.insertBefore(a, this).appendChild(this)
        }
    })
}

function V(t, n, e) {
    e != null && t.attr(n, e)
}

function y3(t, n, e) {
    e != null && t.style(n, e)
}

function ye(t, n, {
    x: e,
    y: r
}, i = Dt, a = Dt) {
    i += n.dx, a += n.dy, e ? .bandwidth && (i += e.bandwidth() / 2), r ? .bandwidth && (a += r.bandwidth() / 2), (i || a) && t.attr("transform", `translate(${i},${a})`)
}

function vt(t, n) {
    if ((t = $t(t)) !== n) return t
}

function or(t, n) {
    if ((t = Tt(t)) !== n) return t
}
const w3 = /^-?([_a-z]|[\240-\377]|\\[0-9a-f]{1,6}(\r\n|[ \t\r\n\f])?|\\[^\r\n\f0-9a-f])([_a-z0-9-]|[\240-\377]|\\[0-9a-f]{1,6}(\r\n|[ \t\r\n\f])?|\\[^\r\n\f0-9a-f])*$/i;

function Mc(t) {
    if (t === void 0) return "plot-d6a7b5";
    if (t = `${t}`, !w3.test(t)) throw new Error(`invalid class name: ${t}`);
    return t
}

function Tc(t, n) {
    if (typeof n == "string") t.property("style", n);
    else if (n != null)
        for (const e of t) Object.assign(e.style, n)
}

function Oa({
    frameAnchor: t
}, {
    width: n,
    height: e,
    marginTop: r,
    marginRight: i,
    marginBottom: a,
    marginLeft: o
}) {
    return [/left$/.test(t) ? o : /right$/.test(t) ? n - i : (o + n - i) / 2, /^top/.test(t) ? r : /^bottom/.test(t) ? e - a : (r + e - a) / 2]
}
class dn {
    constructor(n, e = {}, r = {}, i) {
        const {
            facet: a = "auto",
            facetAnchor: o,
            fx: f,
            fy: c,
            sort: s,
            dx: u = 0,
            dy: d = 0,
            margin: l = 0,
            marginTop: h = l,
            marginRight: p = l,
            marginBottom: g = l,
            marginLeft: m = l,
            className: w,
            clip: y = i ? .clip,
            channels: v,
            tip: b,
            render: x
        } = r;
        if (this.data = n, this.sort = qe(s) ? s : null, this.initializer = We(r).initializer, this.transform = this.initializer ? r.transform : Da(r).transform, a === null || a === !1 ? this.facet = null : (this.facet = tn(a === !0 ? "include" : a, "facet", ["auto", "include", "exclude", "super"]), this.fx = n === Si && typeof f == "string" ? [f] : f, this.fy = n === Si && typeof c == "string" ? [c] : c), this.facetAnchor = P5(o), e = Ih(e), v !== void 0 && (e = { ...v3(v),
                ...e
            }), i !== void 0 && (e = { ...o3(this, r, i),
                ...e
            }), this.channels = Object.fromEntries(Object.entries(e).map(([$, M]) => {
                if (Ea(M.value)) {
                    const {
                        value: _,
                        label: A = M.label,
                        scale: N = M.scale
                    } = M.value;
                    M = { ...M,
                        label: A,
                        scale: N,
                        value: _
                    }
                }
                if (n === Si && typeof M.value == "string") {
                    const {
                        value: _
                    } = M;
                    M = { ...M,
                        value: [_]
                    }
                }
                return [$, M]
            }).filter(([$, {
                value: M,
                optional: _
            }]) => {
                if (M != null) return !0;
                if (_) return !1;
                throw new Error(`missing channel value: ${$}`)
            })), this.dx = +u, this.dy = +d, this.marginTop = +h, this.marginRight = +p, this.marginBottom = +g, this.marginLeft = +m, this.clip = Dh(y), this.tip = x3(b), this.className = $t(w), this.facet === "super") {
            if (f || c) throw new Error("super-faceting cannot use fx or fy");
            for (const $ in this.channels) {
                const {
                    scale: M
                } = e[$];
                if (!(M !== "x" && M !== "y")) throw new Error("super-faceting cannot use x or y")
            }
        }
        x != null && (this.render = g1(x, this.render))
    }
    initialize(n, e, r) {
        let i = ze(this.data);
        n === void 0 && i != null && (n = [Nn(i)]);
        const a = n;
        this.transform != null && ({
            facets: n,
            data: i
        } = this.transform(i, n, r), i = ze(i)), n !== void 0 && (n.original = a);
        const o = Fw(this.channels, i);
        return this.sort != null && Pw(i, n, o, e, this.sort), {
            data: i,
            facets: n,
            channels: o
        }
    }
    filter(n, e, r) {
        for (const i in e) {
            const {
                filter: a = zn
            } = e[i];
            if (a !== null) {
                const o = r[i];
                n = n.filter(f => a(o[f]))
            }
        }
        return n
    }
    project(n, e, r) {
        for (const i in n)
            if (n[i].scale === "x" && /^x|x$/.test(i)) {
                const a = i.replace(/^x|x$/, "y");
                a in n && n[a].scale === "y" && X5(i, a, e, r.projection)
            }
    }
    scale(n, e, r) {
        const i = Ow(n, e);
        return r.projection && this.project(n, i, r), i
    }
}

function p1(...t) {
    return t.plot = dn.prototype.plot, t
}

function g1(t, n) {
    if (t == null) return n === null ? void 0 : n;
    if (n == null) return t === null ? void 0 : t;
    if (typeof t != "function") throw new TypeError(`invalid render transform: ${t}`);
    if (typeof n != "function") throw new TypeError(`invalid render transform: ${n}`);
    return function(e, r, i, a, o, f) {
        return t.call(this, e, r, i, a, o, (c, s, u, d, l) => n.call(this, c, s, u, d, l, f))
    }
}

function v3(t) {
    return Object.fromEntries(Object.entries(Ih(t)).map(([n, e]) => (e = typeof e == "string" ? {
        value: e,
        label: n
    } : Na(e), e.filter === void 0 && e.scale == null && (e = { ...e,
        filter: null
    }), [n, e])))
}

function x3(t) {
    return t === !0 ? "xy" : t === !1 || t == null ? null : typeof t == "string" ? tn(t, "tip", ["x", "y", "xy"]) : t
}

function _c(t, n) {
    return t ? .tip === !0 ? { ...t,
        tip: n
    } : Bn(t ? .tip) && t.tip.pointer === void 0 ? { ...t,
        tip: { ...t.tip,
            pointer: n
        }
    } : t
}

function $3(t, n, e = {}) {
    let r = .5 - Dt,
        i = .5 + Dt,
        a = .5 + Dt,
        o = .5 - Dt;
    for (const {
            marginTop: g,
            marginRight: m,
            marginBottom: w,
            marginLeft: y
        } of n) g > r && (r = g), m > i && (i = m), w > a && (a = w), y > o && (o = y);
    let {
        margin: f,
        marginTop: c = f !== void 0 ? f : r,
        marginRight: s = f !== void 0 ? f : i,
        marginBottom: u = f !== void 0 ? f : a,
        marginLeft: d = f !== void 0 ? f : o
    } = e;
    c = +c, s = +s, u = +u, d = +d;
    let {
        width: l = 640,
        height: h = M3(t, e, {
            width: l,
            marginTopDefault: r,
            marginRightDefault: i,
            marginBottomDefault: a,
            marginLeftDefault: o
        }) + Math.max(0, c - r + u - a)
    } = e;
    l = +l, h = +h;
    const p = {
        width: l,
        height: h,
        marginTop: c,
        marginRight: s,
        marginBottom: u,
        marginLeft: d
    };
    if (t.fx || t.fy) {
        let {
            margin: g,
            marginTop: m = g !== void 0 ? g : c,
            marginRight: w = g !== void 0 ? g : s,
            marginBottom: y = g !== void 0 ? g : u,
            marginLeft: v = g !== void 0 ? g : d
        } = e.facet ? ? {};
        m = +m, w = +w, y = +y, v = +v, p.facet = {
            marginTop: m,
            marginRight: w,
            marginBottom: y,
            marginLeft: v
        }
    }
    return p
}

function M3({
    x: t,
    y: n,
    fy: e,
    fx: r
}, {
    projection: i,
    aspectRatio: a
}, {
    width: o,
    marginTopDefault: f,
    marginRightDefault: c,
    marginBottomDefault: s,
    marginLeftDefault: u
}) {
    const d = e && e.scale.domain().length || 1,
        l = Z5(i);
    if (l) {
        const p = r ? r.scale.domain().length : 1,
            g = (1.1 * d - .1) / (1.1 * p - .1) * l,
            m = Math.max(.1, Math.min(10, g));
        return Math.round((o - u - c) * m + f + s)
    }
    const h = n ? me(n) ? n.scale.domain().length || 1 : Math.max(7, 17 / d) : 1;
    if (a != null) {
        if (a = +a, !(isFinite(a) && a > 0)) throw new Error(`invalid aspectRatio: ${a}`);
        const p = gs("y", n) / (gs("x", t) * a),
            g = r ? r.scale.bandwidth() : 1,
            m = e ? e.scale.bandwidth() : 1,
            w = g * (o - u - c) - t.insetLeft - t.insetRight;
        return (p * w + n.insetTop + n.insetBottom) / m + f + s
    }
    return !!(n || e) * Math.max(1, Math.min(60, h * d)) * 20 + !!r * 30 + 60
}

function gs(t, n) {
    if (!n) throw new Error(`aspectRatio requires ${t} scale`);
    const {
        type: e,
        domain: r
    } = n;
    let i;
    switch (e) {
        case "linear":
        case "utc":
        case "time":
            i = Number;
            break;
        case "pow":
            {
                const f = n.scale.exponent();i = c => Math.pow(c, f);
                break
            }
        case "log":
            i = Math.log;
            break;
        case "point":
        case "band":
            return r.length;
        default:
            throw new Error(`unsupported ${t} scale for aspectRatio: ${e}`)
    }
    const [a, o] = Fn(r);
    return Math.abs(i(o) - i(a))
}
const ms = new WeakMap;

function Sc(t, n, {
    x: e,
    y: r,
    px: i,
    py: a,
    maxRadius: o = 40,
    channels: f,
    render: c,
    ...s
} = {}) {
    return o = +o, i != null && (e ? ? = null, f = { ...f,
        px: {
            value: i,
            scale: "x"
        }
    }), a != null && (r ? ? = null, f = { ...f,
        py: {
            value: a,
            scale: "y"
        }
    }), {
        x: e,
        y: r,
        channels: f,
        ...s,
        render: g1(function(u, d, l, h, p, g) {
            p = { ...p,
                pointerSticky: !1
            };
            const m = p.ownerSVGElement,
                {
                    data: w
                } = p.getMarkState(this);
            let y = ms.get(m);
            y || ms.set(m, y = {
                sticky: !1,
                roots: [],
                renders: []
            });
            let v = y.renders.push(q) - 1;
            const {
                x: b,
                y: x,
                fx: $,
                fy: M
            } = d;
            let _ = $ ? $(u.fx) - h.marginLeft : 0,
                A = M ? M(u.fy) - h.marginTop : 0;
            b ? .bandwidth && (_ += b.bandwidth() / 2), x ? .bandwidth && (A += x.bandwidth() / 2);
            const N = u.fi != null;
            let T;
            if (N) {
                let P = y.facetStates;
                P || (y.facetStates = P = new Map), T = P.get(this), T || P.set(this, T = new Map)
            }
            const [I, F] = Oa(this, h), {
                px: R,
                py: S
            } = l, L = R ? P => R[P] : m1(l, I), D = S ? P => S[P] : b1(l, F);
            let H, k, U, z;

            function B(P, nt) {
                if (N)
                    if (z && (z = cancelAnimationFrame(z)), P == null) T.delete(u.fi);
                    else {
                        T.set(u.fi, nt), z = requestAnimationFrame(() => {
                            z = null;
                            for (const [E, O] of T)
                                if (O < nt || O === nt && E < u.fi) {
                                    P = null;
                                    break
                                }
                            q(P)
                        });
                        return
                    }
                q(P)
            }

            function q(P) {
                if (H === P && U === y.sticky) return;
                H = P, U = p.pointerSticky = y.sticky;
                const nt = H == null ? [] : [H];
                N && (nt.fx = u.fx, nt.fy = u.fy, nt.fi = u.fi);
                const E = g(nt, d, l, h, p);
                if (k) {
                    if (N) {
                        const O = k.parentNode,
                            W = k.getAttribute("transform"),
                            C = E.getAttribute("transform");
                        W ? E.setAttribute("transform", W) : E.removeAttribute("transform"), C ? O.setAttribute("transform", C) : O.removeAttribute("transform"), E.removeAttribute("aria-label"), E.removeAttribute("aria-description"), E.removeAttribute("aria-hidden")
                    }
                    k.replaceWith(E)
                }
                if (y.roots[v] = k = E, !(H == null && T ? .size > 1)) {
                    const O = H == null ? null : he(w) ? w[H] : w.get(H);
                    p.dispatchValue(O)
                }
                return E
            }

            function K(P) {
                if (y.sticky || P.pointerType === "mouse" && P.buttons === 1) return;
                let [nt, E] = Im(P);
                nt -= _, E -= A;
                const O = nt < h.marginLeft || nt > h.width - h.marginRight ? 1 : t,
                    W = E < h.marginTop || E > h.height - h.marginBottom ? 1 : n;
                let C = null,
                    rt = o * o;
                for (const Y of u) {
                    const ft = O * (L(Y) - nt),
                        at = W * (D(Y) - E),
                        dt = ft * ft + at * at;
                    dt <= rt && (C = Y, rt = dt)
                }
                if (C != null && (t !== 1 || n !== 1)) {
                    const Y = L(C) - nt,
                        ft = D(C) - E;
                    rt = Y * Y + ft * ft
                }
                B(C, rt)
            }

            function J(P) {
                P.pointerType === "mouse" && H != null && (y.sticky && y.roots.some(nt => nt ? .contains(P.target)) || (y.sticky ? (y.sticky = !1, y.renders.forEach(nt => nt(null))) : (y.sticky = !0, q(H)), P.stopImmediatePropagation()))
            }

            function tt(P) {
                P.pointerType === "mouse" && (y.sticky || B(null))
            }
            return m.addEventListener("pointerenter", K), m.addEventListener("pointermove", K), m.addEventListener("pointerdown", J), m.addEventListener("pointerleave", tt), q(null)
        }, c)
    }
}

function T3(t) {
    return Sc(1, 1, t)
}

function _3(t) {
    return Sc(1, .01, t)
}

function bs(t) {
    return Sc(.01, 1, t)
}

function m1({
    x1: t,
    x2: n,
    x: e = t
}, r) {
    return t && n ? i => (t[i] + n[i]) / 2 : e ? i => e[i] : () => r
}

function b1({
    y1: t,
    y2: n,
    y: e = t
}, r) {
    return t && n ? i => (t[i] + n[i]) / 2 : e ? i => e[i] : () => r
}

function y1(t) {
    return me(t) && t.interval === void 0 ? void 0 : "tabular-nums"
}

function S3(t, n) {
    let {
        label: e = t.label,
        tickSize: r = 6,
        width: i = 240,
        height: a = 44 + r,
        marginTop: o = 18,
        marginRight: f = 0,
        marginBottom: c = 16 + r,
        marginLeft: s = 0,
        style: u,
        ticks: d = (i - s - f) / 64,
        tickFormat: l,
        fontVariant: h = y1(t),
        round: p = !0,
        opacity: g,
        className: m
    } = n;
    const w = xc(n);
    m = Mc(m), g = It(g)[1], l === null && (l = () => null);
    const y = St("svg", w).attr("class", `${m}-ramp`).attr("font-family", "system-ui, sans-serif").attr("font-size", 10).attr("width", i).attr("height", a).attr("viewBox", `0 0 ${i} ${a}`).call(I => I.append("style").text(`:where(.${m}-ramp) {
  display: block;
  height: auto;
  height: intrinsic;
  max-width: 100%;
  overflow: visible;
}
:where(.${m}-ramp text) {
  white-space: pre;
}`)).call(Tc, u);
    let v = I => I.selectAll(".tick line").attr("y1", o + c - a),
        b;
    const x = p ? (I, F) => I.rangeRound(F) : (I, F) => I.range(F),
        {
            type: $,
            domain: M,
            range: _,
            interpolate: A,
            scale: N,
            pivot: T
        } = t;
    if (A) {
        const I = _ === void 0 ? A : ha(A.length === 1 ? yc(A) : A, _);
        b = x(N.copy(), jt(xt(s, i - f), Math.min(M.length + (T !== void 0), _ === void 0 ? 1 / 0 : _.length)));
        const F = 256,
            R = w.document.createElement("canvas");
        R.width = F, R.height = 1;
        const S = R.getContext("2d");
        for (let L = 0, D = F - 1; L < F; ++L) S.fillStyle = I(L / D), S.fillRect(L, 0, 1, 1);
        y.append("image").attr("opacity", g).attr("x", s).attr("y", o).attr("width", i - s - f).attr("height", a - o - c).attr("preserveAspectRatio", "none").attr("xlink:href", R.toDataURL())
    } else if ($ === "threshold") {
        const I = M,
            F = l === void 0 ? R => R : typeof l == "string" ? Ge(l) : l;
        b = x(jf().domain([-1, _.length - 1]), [s, i - f]), y.append("g").attr("fill-opacity", g).selectAll().data(_).enter().append("rect").attr("x", (R, S) => b(S - 1)).attr("y", o).attr("width", (R, S) => b(S) - b(S - 1)).attr("height", a - o - c).attr("fill", R => R), d = ht(I, (R, S) => S), l = R => F(I[R], R)
    } else b = x(va().domain(M), [s, i - f]), y.append("g").attr("fill-opacity", g).selectAll().data(M).enter().append("rect").attr("x", b).attr("y", o).attr("width", Math.max(0, b.bandwidth() - 1)).attr("height", a - o - c).attr("fill", N), v = () => {};
    return y.append("g").attr("transform", `translate(0,${a-c})`).call(jp(b).ticks(Array.isArray(d) ? null : d, typeof l == "string" ? l : void 0).tickFormat(typeof l == "function" ? l : void 0).tickSize(r).tickValues(Array.isArray(d) ? d : null)).attr("font-size", null).attr("font-family", null).attr("font-variant", vt(h, "normal")).call(v).call(I => I.select(".domain").remove()), e !== void 0 && y.append("text").attr("x", s).attr("y", o - 6).attr("fill", "currentColor").attr("font-weight", "bold").text(e), y.node()
}
const w1 = Math.PI / 180;

function v1(t, {
    marker: n,
    markerStart: e = n,
    markerMid: r = n,
    markerEnd: i = n
} = {}) {
    t.markerStart = vo(e), t.markerMid = vo(r), t.markerEnd = vo(i)
}

function vo(t) {
    if (t == null || t === !1) return null;
    if (t === !0) return ws;
    if (typeof t == "function") return t;
    switch (`${t}`.toLowerCase()) {
        case "none":
            return null;
        case "arrow":
            return ys("auto");
        case "arrow-reverse":
            return ys("auto-start-reverse");
        case "dot":
            return A3;
        case "circle":
        case "circle-fill":
            return ws;
        case "circle-stroke":
            return C3;
        case "tick":
            return xo("auto");
        case "tick-x":
            return xo(90);
        case "tick-y":
            return xo(0)
    }
    throw new Error(`invalid marker: ${t}`)
}

function ys(t) {
    return (n, e) => St("svg:marker", e).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("orient", t).attr("fill", "none").attr("stroke", n).attr("stroke-width", 1.5).attr("stroke-linecap", "round").attr("stroke-linejoin", "round").call(r => r.append("path").attr("d", "M-1.5,-3l3,3l-3,3")).node()
}

function A3(t, n) {
    return St("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", t).attr("stroke", "none").call(e => e.append("circle").attr("r", 2.5)).node()
}

function ws(t, n) {
    return St("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", t).attr("stroke", "var(--plot-background)").attr("stroke-width", 1.5).call(e => e.append("circle").attr("r", 3)).node()
}

function C3(t, n) {
    return St("svg:marker", n).attr("viewBox", "-5 -5 10 10").attr("markerWidth", 6.67).attr("markerHeight", 6.67).attr("fill", "var(--plot-background)").attr("stroke", t).attr("stroke-width", 1.5).call(e => e.append("circle").attr("r", 3)).node()
}

function xo(t) {
    return (n, e) => St("svg:marker", e).attr("viewBox", "-3 -3 6 6").attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", t).attr("stroke", n).call(r => r.append("path").attr("d", "M0,-3v6")).node()
}
let E3 = 0;

function x1(t, n, {
    stroke: e
}, r) {
    return M1(t, n, e && (i => e[i]), null, r)
}

function H4(t, n, {
    stroke: e,
    z: r
}, i) {
    return M1(t, n, e && (([a]) => e[a]), r, i)
}
const Tf = 1,
    $1 = 2;

function N3(t, n) {
    const e = new Uint8Array(n.length),
        r = t.data().filter(a => a.length > 1),
        i = r.length;
    for (let a = 0, o = Mf; a < i; ++a) {
        const f = r[a];
        if (f.length > 1) {
            const c = f[0];
            o !== (o = Tn(n[c])) && (e[c] |= Tf)
        }
    }
    for (let a = i - 1, o = Mf; a >= 0; --a) {
        const f = r[a];
        if (f.length > 1) {
            const c = f[0];
            o !== (o = Tn(n[c])) && (e[c] |= $1)
        }
    }
    return ([a]) => e[a]
}

function M1(t, {
    markerStart: n,
    markerMid: e,
    markerEnd: r,
    stroke: i
}, a = () => i, o, f) {
    if (!n && !e && !r) return;
    const c = new Map,
        s = o && N3(t, o);

    function u(d, l, h) {
        return function(p) {
            if (h && !h(p)) return;
            const g = a(p);
            let m = c.get(l);
            m || c.set(l, m = new Map);
            let w = m.get(g);
            if (!w) {
                const y = this.parentNode.insertBefore(l(g, f), this),
                    v = `plot-marker-${++E3}`;
                y.setAttribute("id", v), m.set(g, w = `url(#${v})`)
            }
            this.setAttribute(d, w)
        }
    }
    n && t.each(u("marker-start", n, s && (d => s(d) & Tf))), e && s && t.each(u("marker-start", e, d => !(s(d) & Tf))), e && t.each(u("marker-mid", e)), r && t.each(u("marker-end", r, s && (d => s(d) & $1)))
}

function Ac({
    inset: t,
    insetLeft: n,
    insetRight: e,
    ...r
} = {}) {
    return [n, e] = _1(t, n, e), {
        inset: t,
        insetLeft: n,
        insetRight: e,
        ...r
    }
}

function T1({
    inset: t,
    insetTop: n,
    insetBottom: e,
    ...r
} = {}) {
    return [n, e] = _1(t, n, e), {
        inset: t,
        insetTop: n,
        insetBottom: e,
        ...r
    }
}

function _1(t, n, e) {
    return t === void 0 && n === void 0 && e === void 0 ? Dt ? [1, 0] : [.5, .5] : [n, e]
}

function S1(t, {
    interval: n
}) {
    return t = { ...Na(t)
    }, t.interval = uc(t.interval === void 0 ? n : t.interval), t
}

function Cc(t, n, e, r) {
    const {
        [t]: i, [`${t}1`]: a, [`${t}2`]: o
    } = e, {
        value: f,
        interval: c
    } = S1(i, e);
    if (f == null || c == null && !r) return e;
    const s = je(i);
    if (c == null) {
        let h;
        const p = {
            transform: g => h || (h = bt(g, f)),
            label: s
        };
        return { ...e,
            [t]: void 0,
            [`${t}1`]: a === void 0 ? p : a,
            [`${t}2`]: o === void 0 && !(a === o && r) ? p : o
        }
    }
    let u, d;

    function l(h) {
        return d !== void 0 && h === u ? d : d = ht(bt(u = h, f), p => c.floor(p))
    }
    return n({ ...e,
        [t]: void 0,
        [`${t}1`]: a === void 0 ? {
            transform: l,
            label: s
        } : a,
        [`${t}2`]: o === void 0 ? {
            transform: h => l(h).map(p => c.offset(p)),
            label: s
        } : o
    })
}

function A1(t, n, e) {
    const {
        [t]: r
    } = e, {
        value: i,
        interval: a
    } = S1(r, e);
    return i == null || a == null ? e : n({ ...e,
        [t]: {
            label: je(r),
            transform: o => {
                const f = ht(bt(o, i), s => a.floor(s)),
                    c = f.map(s => a.offset(s));
                return f.map(Bt(f) ? (s, u) => s == null || isNaN(s = +s) || (u = c[u], u == null) || isNaN(u = +u) ? void 0 : new Date((s + u) / 2) : (s, u) => s == null || (u = c[u], u == null) ? NaN : (+s + +u) / 2)
            }
        }
    })
}

function k3(t = {}) {
    return Cc("x", Ac, t, !0)
}

function I3(t = {}) {
    return Cc("x", Ac, t)
}

function D3(t = {}) {
    return Cc("y", T1, t)
}

function L3(t = {}) {
    return A1("x", Ac, t)
}

function R3(t = {}) {
    return A1("y", T1, t)
}
const C1 = {
    ariaLabel: "rule",
    fill: null,
    stroke: "currentColor"
};
class F3 extends dn {
    constructor(n, e = {}) {
        const {
            x: r,
            y1: i,
            y2: a,
            inset: o = 0,
            insetTop: f = o,
            insetBottom: c = o
        } = e;
        super(n, {
            x: {
                value: r,
                scale: "x",
                optional: !0
            },
            y1: {
                value: i,
                scale: "y",
                optional: !0
            },
            y2: {
                value: a,
                scale: "y",
                optional: !0
            }
        }, _c(e, "x"), C1), this.insetTop = Tt(f), this.insetBottom = Tt(c), v1(this, e)
    }
    render(n, e, r, i, a) {
        const {
            x: o,
            y: f
        } = e, {
            x: c,
            y1: s,
            y2: u
        } = r, {
            width: d,
            height: l,
            marginTop: h,
            marginRight: p,
            marginLeft: g,
            marginBottom: m
        } = i, {
            insetTop: w,
            insetBottom: y
        } = this;
        return St("svg:g", a).call(be, this, i, a).call(ye, this, {
            x: c && o
        }, Dt, 0).call(v => v.selectAll().data(n).enter().append("line").call(qn, this).attr("x1", c ? b => c[b] : (g + d - p) / 2).attr("x2", c ? b => c[b] : (g + d - p) / 2).attr("y1", s && !He(f) ? b => s[b] + w : h + w).attr("y2", u && !He(f) ? f.bandwidth ? b => u[b] + f.bandwidth() - y : b => u[b] - y : l - m - y).call(ue, this, r).call(x1, this, r, a)).node()
    }
}
class O3 extends dn {
    constructor(n, e = {}) {
        const {
            x1: r,
            x2: i,
            y: a,
            inset: o = 0,
            insetRight: f = o,
            insetLeft: c = o
        } = e;
        super(n, {
            y: {
                value: a,
                scale: "y",
                optional: !0
            },
            x1: {
                value: r,
                scale: "x",
                optional: !0
            },
            x2: {
                value: i,
                scale: "x",
                optional: !0
            }
        }, _c(e, "y"), C1), this.insetRight = Tt(f), this.insetLeft = Tt(c), v1(this, e)
    }
    render(n, e, r, i, a) {
        const {
            x: o,
            y: f
        } = e, {
            y: c,
            x1: s,
            x2: u
        } = r, {
            width: d,
            height: l,
            marginTop: h,
            marginRight: p,
            marginLeft: g,
            marginBottom: m
        } = i, {
            insetLeft: w,
            insetRight: y
        } = this;
        return St("svg:g", a).call(be, this, i, a).call(ye, this, {
            y: c && f
        }, 0, Dt).call(v => v.selectAll().data(n).enter().append("line").call(qn, this).attr("x1", s && !He(o) ? b => s[b] + w : g + w).attr("x2", u && !He(o) ? o.bandwidth ? b => u[b] + o.bandwidth() - y : b => u[b] - y : d - p - y).attr("y1", c ? b => c[b] : (h + l - m) / 2).attr("y2", c ? b => c[b] : (h + l - m) / 2).call(ue, this, r).call(x1, this, r, a)).node()
    }
}

function P3(t, n) {
    let {
        x: e = kt,
        y: r,
        y1: i,
        y2: a,
        ...o
    } = D3(n);
    return [i, a] = E1(r, i, a), new F3(t, { ...o,
        x: e,
        y1: i,
        y2: a
    })
}

function U3(t, n) {
    let {
        y: e = kt,
        x: r,
        x1: i,
        x2: a,
        ...o
    } = I3(n);
    return [i, a] = E1(r, i, a), new O3(t, { ...o,
        y: e,
        x1: i,
        x2: a
    })
}

function E1(t, n, e) {
    if (t == null) {
        if (n === void 0) {
            if (e !== void 0) return [0, e]
        } else if (e === void 0) return [0, n]
    } else {
        if (n === void 0) return e === void 0 ? [0, t] : [t, e];
        if (e === void 0) return [t, n]
    }
    return [n, e]
}

function N1(t, ...n) {
    let e = n.length;
    for (let r = 0, i = !0; r < e; ++r) typeof n[r] != "function" && (i && (t = t.slice(), i = !1), t.splice(r, 2, t[r] + n[r] + t[r + 1]), n.splice(r, 1), --r, --e);
    return r => {
        let i = t[0];
        for (let a = 0; a < e; ++a) i += n[a](r) + t[a + 1];
        return i
    }
}
const z3 = {
        ariaLabel: "text",
        strokeLinejoin: "round",
        strokeWidth: 3,
        paintOrder: "stroke"
    },
    k1 = "­";
class Ec extends dn {
    constructor(n, e = {}) {
        const {
            x: r,
            y: i,
            text: a = ge(n) && kh(n) ? kt : $h,
            frameAnchor: o,
            textAnchor: f = /right$/i.test(o) ? "end" : /left$/i.test(o) ? "start" : "middle",
            lineAnchor: c = /^top/i.test(o) ? "top" : /^bottom/i.test(o) ? "bottom" : "middle",
            lineHeight: s = 1,
            lineWidth: u = 1 / 0,
            textOverflow: d,
            monospace: l,
            fontFamily: h = l ? "ui-monospace, monospace" : void 0,
            fontSize: p,
            fontStyle: g,
            fontVariant: m,
            fontWeight: w,
            rotate: y
        } = e, [v, b] = It(y, 0), [x, $] = V3(p);
        if (super(n, {
                x: {
                    value: r,
                    scale: "x",
                    optional: !0
                },
                y: {
                    value: i,
                    scale: "y",
                    optional: !0
                },
                fontSize: {
                    value: x,
                    optional: !0
                },
                rotate: {
                    value: tw(v),
                    optional: !0
                },
                text: {
                    value: a,
                    filter: nc,
                    optional: !0
                }
            }, e, z3), this.rotate = b, this.textAnchor = vt(f, "middle"), this.lineAnchor = tn(c, "lineAnchor", ["top", "middle", "bottom"]), this.lineHeight = +s, this.lineWidth = +u, this.textOverflow = I1(d), this.monospace = !!l, this.fontFamily = $t(h), this.fontSize = $, this.fontStyle = $t(g), this.fontVariant = $t(m), this.fontWeight = $t(w), this.frameAnchor = sc(o), !(this.lineWidth >= 0)) throw new Error(`invalid lineWidth: ${u}`);
        this.splitLines = R1(this), this.clipLine = F1(this)
    }
    render(n, e, r, i, a) {
        const {
            x: o,
            y: f
        } = e, {
            x: c,
            y: s,
            rotate: u,
            text: d,
            title: l,
            fontSize: h
        } = r, {
            rotate: p
        } = this, [g, m] = Oa(this, i);
        return St("svg:g", a).call(be, this, i, a).call(L1, this, d, i).call(ye, this, {
            x: c && o,
            y: s && f
        }).call(w => w.selectAll().data(n).enter().append("text").call(qn, this).call(q3, this, d, l).attr("transform", N1 `translate(${c?y=>c[y]:g},${s?y=>s[y]:m})${u?y=>` rotate(${u[y]})`:p?` rotate(${p})`:""}`).call(V, "font-size", h && (y => h[y])).call(ue, this, r)).node()
    }
}

function I1(t) {
    return t == null ? null : tn(t, "textOverflow", ["clip", "ellipsis", "clip-start", "clip-end", "ellipsis-start", "ellipsis-middle", "ellipsis-end"]).replace(/^(clip|ellipsis)$/, "$1-end")
}

function q3(t, n, e, r) {
    if (!e) return;
    const {
        lineAnchor: i,
        lineHeight: a,
        textOverflow: o,
        splitLines: f,
        clipLine: c
    } = n;
    t.each(function(s) {
        const u = f(Be(e[s]) ? ? "").map(c),
            d = u.length,
            l = i === "top" ? .71 : i === "bottom" ? 1 - d : (164 - d * 100) / 200;
        if (d > 1) {
            let h = 0;
            for (let p = 0; p < d; ++p) {
                if (++h, !u[p]) continue;
                const g = this.ownerDocument.createElementNS(Ee.svg, "tspan");
                g.setAttribute("x", 0), p === h - 1 ? g.setAttribute("y", `${(l+p)*a}em`) : g.setAttribute("dy", `${h*a}em`), g.textContent = u[p], this.appendChild(g), h = 0
            }
        } else l && this.setAttribute("y", `${l*a}em`), this.textContent = u[0];
        if (o && !r && u[0] !== e[s]) {
            const h = this.ownerDocument.createElementNS(Ee.svg, "title");
            h.textContent = e[s], this.appendChild(h)
        }
    })
}

function D1(t, {
    x: n,
    y: e,
    ...r
} = {}) {
    return r.frameAnchor === void 0 && ([n, e] = Ch(n, e)), new Ec(t, { ...r,
        x: n,
        y: e
    })
}

function W3(t, {
    x: n = kt,
    ...e
} = {}) {
    return new Ec(t, R3({ ...e,
        x: n
    }))
}

function H3(t, {
    y: n = kt,
    ...e
} = {}) {
    return new Ec(t, L3({ ...e,
        y: n
    }))
}

function L1(t, n, e) {
    V(t, "text-anchor", n.textAnchor), V(t, "font-family", n.fontFamily), V(t, "font-size", n.fontSize), V(t, "font-style", n.fontStyle), V(t, "font-variant", n.fontVariant === void 0 ? B3(e) : n.fontVariant), V(t, "font-weight", n.fontWeight)
}

function B3(t) {
    return t && (rw(t) || Bt(t)) ? "tabular-nums" : void 0
}
const Y3 = new Set(["inherit", "initial", "revert", "unset", "xx-small", "x-small", "small", "medium", "large", "x-large", "xx-large", "xxx-large", "larger", "smaller"]);

function V3(t) {
    return t == null || typeof t == "number" ? [void 0, t] : typeof t != "string" ? [t, void 0] : (t = t.trim().toLowerCase(), Y3.has(t) || /^[+-]?\d*\.?\d+(e[+-]?\d+)?(\w*|%)$/.test(t) ? [void 0, t] : [t, void 0])
}

function G3(t, n, e) {
    const r = [];
    let i, a = 0;
    for (const [o, f, c] of X3(t)) {
        if (i === void 0 && (i = o), a > i && e(t, i, f) > n && (r.push(t.slice(i, a) + (t[a - 1] === k1 ? "-" : "")), i = o), c) {
            r.push(t.slice(i, f)), i = void 0;
            continue
        }
        a = f
    }
    return r
}

function* X3(t) {
    let n = 0,
        e = 0;
    const r = t.length;
    for (; e < r;) {
        let i = 1;
        switch (t[e]) {
            case k1:
            case "-":
                ++e, yield [n, e, !1], n = e;
                break;
            case " ":
                for (yield [n, e, !1]; t[++e] === " ";);
                n = e;
                break;
            case "\r":
                t[e + 1] === `
` && ++i;
            case `
`:
                yield [n, e, !0], e += i, n = e;
                break;
            default:
                ++e;
                break
        }
    }
    yield [n, e, !0]
}
const vs = {
    a: 56,
    b: 63,
    c: 57,
    d: 63,
    e: 58,
    f: 37,
    g: 62,
    h: 60,
    i: 26,
    j: 26,
    k: 55,
    l: 26,
    m: 88,
    n: 60,
    o: 60,
    p: 62,
    q: 62,
    r: 39,
    s: 54,
    t: 38,
    u: 60,
    v: 55,
    w: 79,
    x: 54,
    y: 55,
    z: 55,
    A: 69,
    B: 67,
    C: 73,
    D: 74,
    E: 61,
    F: 58,
    G: 76,
    H: 75,
    I: 28,
    J: 55,
    K: 67,
    L: 58,
    M: 89,
    N: 75,
    O: 78,
    P: 65,
    Q: 78,
    R: 67,
    S: 65,
    T: 65,
    U: 75,
    V: 69,
    W: 98,
    X: 69,
    Y: 67,
    Z: 67,
    0: 64,
    1: 48,
    2: 62,
    3: 64,
    4: 66,
    5: 63,
    6: 65,
    7: 58,
    8: 65,
    9: 65,
    " ": 29,
    "!": 32,
    '"': 49,
    "'": 31,
    "(": 39,
    ")": 39,
    ",": 31,
    "-": 48,
    ".": 31,
    "/": 32,
    ":": 31,
    ";": 31,
    "?": 52,
    "‘": 31,
    "’": 31,
    "“": 47,
    "”": 47,
    "…": 82
};

function Nc(t, n = 0, e = t.length) {
    let r = 0;
    for (let i = n; i < e; i = Ze(t, i)) r += vs[t[i]] ? ? (P1(t, i) ? 120 : vs.e);
    return r
}

function kc(t, n = 0, e = t.length) {
    let r = 0;
    for (let i = n; i < e; i = Ze(t, i)) r += P1(t, i) ? 126 : 63;
    return r
}

function R1({
    monospace: t,
    lineWidth: n,
    textOverflow: e
}) {
    if (e != null || n == 1 / 0) return a => a.split(/\r\n?|\n/g);
    const r = t ? kc : Nc,
        i = n * 100;
    return a => G3(a, i, r)
}

function F1({
    monospace: t,
    lineWidth: n,
    textOverflow: e
}) {
    if (e == null || n == 1 / 0) return a => a;
    const r = t ? kc : Nc,
        i = n * 100;
    switch (e) {
        case "clip-start":
            return a => $s(a, i, r, "");
        case "clip-end":
            return a => xs(a, i, r, "");
        case "ellipsis-start":
            return a => $s(a, i, r, Ce);
        case "ellipsis-middle":
            return a => j3(a, i, r, Ce);
        case "ellipsis-end":
            return a => xs(a, i, r, Ce)
    }
}
const Ce = "…";

function Ye(t, n, e, r) {
    const i = [];
    let a = 0;
    for (let o = 0, f = 0, c = t.length; o < c; o = f) {
        f = Ze(t, o);
        const s = e(t, o, f);
        if (a + s > n) {
            for (a += r; a > n && o > 0;) f = o, o = i.pop(), a -= e(t, o, f);
            return [o, n - a]
        }
        a += s, i.push(o)
    }
    return [-1, 0]
}

function xs(t, n, e, r) {
    t = t.trim();
    const i = e(r),
        [a] = Ye(t, n, e, i);
    return a < 0 ? t : t.slice(0, a).trimEnd() + r
}

function j3(t, n, e, r) {
    t = t.trim();
    const i = e(t);
    if (i <= n) return t;
    const a = e(r) / 2,
        [o, f] = Ye(t, n / 2, e, a),
        [c] = Ye(t, i - n / 2 - f + a, e, -a);
    return c < 0 ? r : t.slice(0, o).trimEnd() + r + t.slice(Ze(t, c)).trimStart()
}

function $s(t, n, e, r) {
    t = t.trim();
    const i = e(t);
    if (i <= n) return t;
    const a = e(r),
        [o] = Ye(t, i - n + a, e, -a);
    return o < 0 ? r : r + t.slice(Ze(t, o)).trimStart()
}
const _f = /[\p{Combining_Mark}\p{Emoji_Modifier}]+/uy,
    Ms = /\p{Extended_Pictographic}/uy;

function Ze(t, n) {
    return n += Z3(t, n) ? 2 : 1, Q3(t, n) && (n = _f.lastIndex), K3(t, n) ? Ze(t, n + 1) : n
}

function O1(t, n) {
    return t.charCodeAt(n) < 128
}

function Z3(t, n) {
    const e = t.charCodeAt(n);
    if (e >= 55296 && e < 56320) {
        const r = t.charCodeAt(n + 1);
        return r >= 56320 && r < 57344
    }
    return !1
}

function K3(t, n) {
    return t.charCodeAt(n) === 8205
}

function Q3(t, n) {
    return O1(t, n) ? !1 : (_f.lastIndex = n, _f.test(t))
}

function P1(t, n) {
    return O1(t, n) ? !1 : (Ms.lastIndex = n, Ms.test(t))
}
const J3 = {
        ariaLabel: "vector",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.5,
        strokeLinejoin: "round",
        strokeLinecap: "round"
    },
    U1 = 3.5,
    t7 = U1 * 5,
    z1 = {
        draw(t, n, e) {
            const r = n * e / t7;
            t.moveTo(0, 0), t.lineTo(0, -n), t.moveTo(-r, r - n), t.lineTo(0, -n), t.lineTo(r, r - n)
        }
    },
    n7 = {
        draw(t, n, e) {
            t.moveTo(-e, 0), t.lineTo(0, -n), t.lineTo(e, 0)
        }
    },
    e7 = new Map([
        ["arrow", z1],
        ["spike", n7]
    ]);

function r7(t) {
    return t && typeof t.draw == "function"
}

function i7(t) {
    if (r7(t)) return t;
    const n = e7.get(`${t}`.toLowerCase());
    if (n) return n;
    throw new Error(`invalid shape: ${t}`)
}
class q1 extends dn {
    constructor(n, e = {}) {
        const {
            x: r,
            y: i,
            r: a = U1,
            length: o,
            rotate: f,
            shape: c = z1,
            anchor: s = "middle",
            frameAnchor: u
        } = e, [d, l] = It(o, 12), [h, p] = It(f, 0);
        super(n, {
            x: {
                value: r,
                scale: "x",
                optional: !0
            },
            y: {
                value: i,
                scale: "y",
                optional: !0
            },
            length: {
                value: d,
                scale: "length",
                optional: !0
            },
            rotate: {
                value: h,
                optional: !0
            }
        }, e, J3), this.r = +a, this.length = l, this.rotate = p, this.shape = i7(c), this.anchor = tn(s, "anchor", ["start", "middle", "end"]), this.frameAnchor = sc(u)
    }
    render(n, e, r, i, a) {
        const {
            x: o,
            y: f
        } = e, {
            x: c,
            y: s,
            length: u,
            rotate: d
        } = r, {
            length: l,
            rotate: h,
            anchor: p,
            shape: g,
            r: m
        } = this, [w, y] = Oa(this, i);
        return St("svg:g", a).call(be, this, i, a).call(ye, this, {
            x: c && o,
            y: s && f
        }).call(v => v.selectAll().data(n).enter().append("path").call(qn, this).attr("transform", N1 `translate(${c?b=>c[b]:w},${s?b=>s[b]:y})${d?b=>` rotate(${d[b]})`:h?` rotate(${h})`:""}${p==="start"?"":p==="end"?u?b=>` translate(0,${u[b]})`:` translate(0,${l})`:u?b=>` translate(0,${u[b]/2})`:` translate(0,${l/2})`}`).attr("d", u ? b => {
            const x = Wo();
            return g.draw(x, u[b], m), x
        } : (() => {
            const b = Wo();
            return g.draw(b, l, m), b
        })()).call(ue, this, r)).node()
    }
}

function a7(t, n = {}) {
    const {
        x: e = kt,
        ...r
    } = n;
    return new q1(t, { ...r,
        x: e
    })
}

function o7(t, n = {}) {
    const {
        y: e = kt,
        ...r
    } = n;
    return new q1(t, { ...r,
        y: e
    })
}

function Vn(t, n) {
    return arguments.length < 2 && !ge(t) && (n = t, t = null), n === void 0 && (n = {}), [t, n]
}

function Pa({
    anchor: t
} = {}, n) {
    return t === void 0 ? n[0] : tn(t, "anchor", n)
}

function W1(t) {
    return Pa(t, ["left", "right"])
}

function H1(t) {
    return Pa(t, ["right", "left"])
}

function B1(t) {
    return Pa(t, ["bottom", "top"])
}

function Y1(t) {
    return Pa(t, ["top", "bottom"])
}

function V1() {
    const [t, n] = Vn(...arguments);
    return X1("y", W1(n), t, n)
}

function f7() {
    const [t, n] = Vn(...arguments);
    return X1("fy", H1(n), t, n)
}

function G1() {
    const [t, n] = Vn(...arguments);
    return j1("x", B1(n), t, n)
}

function c7() {
    const [t, n] = Vn(...arguments);
    return j1("fx", Y1(n), t, n)
}

function X1(t, n, e, {
    color: r = "currentColor",
    opacity: i = 1,
    stroke: a = r,
    strokeOpacity: o = i,
    strokeWidth: f = 1,
    fill: c = r,
    fillOpacity: s = i,
    textAnchor: u,
    textStroke: d,
    textStrokeOpacity: l,
    textStrokeWidth: h,
    tickSize: p = t === "y" ? 6 : 0,
    tickPadding: g,
    tickRotate: m,
    x: w,
    margin: y,
    marginTop: v = y === void 0 ? 20 : y,
    marginRight: b = y === void 0 ? n === "right" ? 40 : 0 : y,
    marginBottom: x = y === void 0 ? 20 : y,
    marginLeft: $ = y === void 0 ? n === "left" ? 40 : 0 : y,
    label: M,
    labelAnchor: _,
    labelArrow: A,
    labelOffset: N,
    ariaLabel: T = `${t}-axis`,
    ...I
}) {
    return p = Tt(p), g = Tt(g), m = Tt(m), _ !== void 0 && (_ = tn(_, "labelAnchor", ["center", "top", "bottom"])), A = rp(A), p1(p && !Ct(a) ? u7(t, n, e, {
        stroke: a,
        strokeOpacity: o,
        strokeWidth: f,
        tickSize: p,
        tickPadding: g,
        tickRotate: m,
        x: w,
        ariaLabel: T,
        ...I
    }) : null, Ct(c) ? null : l7(t, n, e, {
        fill: c,
        fillOpacity: s,
        stroke: d,
        strokeOpacity: l,
        strokeWidth: h,
        textAnchor: u,
        tickSize: p,
        tickPadding: g,
        tickRotate: m,
        x: w,
        marginTop: v,
        marginRight: b,
        marginBottom: x,
        marginLeft: $,
        ariaLabel: T,
        ...I
    }), !Ct(c) && M !== null ? D1([], J1({
        fill: c,
        fillOpacity: s,
        ...I
    }, function(F, R, S, L, D) {
        const H = L[t],
            {
                marginTop: k,
                marginRight: U,
                marginBottom: z,
                marginLeft: B
            } = t === "y" && D.inset || D,
            q = _ ? ? (H.bandwidth ? "center" : "top"),
            K = N ? ? (n === "right" ? U : B) - 3;
        return q === "center" ? (this.textAnchor = void 0, this.lineAnchor = n === "right" ? "bottom" : "top", this.frameAnchor = n, this.rotate = -90) : (this.textAnchor = n === "right" ? "end" : "start", this.lineAnchor = q, this.frameAnchor = `${q}-${n}`, this.rotate = 0), this.dy = q === "top" ? 3 - k : q === "bottom" ? z - 3 : 0, this.dx = n === "right" ? K : -K, this.ariaLabel = `${T} label`, {
            facets: [
                [0]
            ],
            channels: {
                text: {
                    value: [ep(t, H, {
                        anchor: n,
                        label: M,
                        labelAnchor: q,
                        labelArrow: A
                    })]
                }
            }
        }
    })) : null)
}

function j1(t, n, e, {
    color: r = "currentColor",
    opacity: i = 1,
    stroke: a = r,
    strokeOpacity: o = i,
    strokeWidth: f = 1,
    fill: c = r,
    fillOpacity: s = i,
    textAnchor: u,
    textStroke: d,
    textStrokeOpacity: l,
    textStrokeWidth: h,
    tickSize: p = t === "x" ? 6 : 0,
    tickPadding: g,
    tickRotate: m,
    y: w,
    margin: y,
    marginTop: v = y === void 0 ? n === "top" ? 30 : 0 : y,
    marginRight: b = y === void 0 ? 20 : y,
    marginBottom: x = y === void 0 ? n === "bottom" ? 30 : 0 : y,
    marginLeft: $ = y === void 0 ? 20 : y,
    label: M,
    labelAnchor: _,
    labelArrow: A,
    labelOffset: N,
    ariaLabel: T = `${t}-axis`,
    ...I
}) {
    return p = Tt(p), g = Tt(g), m = Tt(m), _ !== void 0 && (_ = tn(_, "labelAnchor", ["center", "left", "right"])), A = rp(A), p1(p && !Ct(a) ? s7(t, n, e, {
        stroke: a,
        strokeOpacity: o,
        strokeWidth: f,
        tickSize: p,
        tickPadding: g,
        tickRotate: m,
        y: w,
        ariaLabel: T,
        ...I
    }) : null, Ct(c) ? null : d7(t, n, e, {
        fill: c,
        fillOpacity: s,
        stroke: d,
        strokeOpacity: l,
        strokeWidth: h,
        textAnchor: u,
        tickSize: p,
        tickPadding: g,
        tickRotate: m,
        y: w,
        marginTop: v,
        marginRight: b,
        marginBottom: x,
        marginLeft: $,
        ariaLabel: T,
        ...I
    }), !Ct(c) && M !== null ? D1([], J1({
        fill: c,
        fillOpacity: s,
        ...I
    }, function(F, R, S, L, D) {
        const H = L[t],
            {
                marginTop: k,
                marginRight: U,
                marginBottom: z,
                marginLeft: B
            } = t === "x" && D.inset || D,
            q = _ ? ? (H.bandwidth ? "center" : "right"),
            K = N ? ? (n === "top" ? k : z) - 3;
        return q === "center" ? (this.frameAnchor = n, this.textAnchor = void 0) : (this.frameAnchor = `${n}-${q}`, this.textAnchor = q === "right" ? "end" : "start"), this.lineAnchor = n, this.dy = n === "top" ? -K : K, this.dx = q === "right" ? U - 3 : q === "left" ? 3 - B : 0, this.ariaLabel = `${T} label`, {
            facets: [
                [0]
            ],
            channels: {
                text: {
                    value: [ep(t, H, {
                        anchor: n,
                        label: M,
                        labelAnchor: q,
                        labelArrow: A
                    })]
                }
            }
        }
    })) : null)
}

function u7(t, n, e, {
    strokeWidth: r = 1,
    strokeLinecap: i = null,
    strokeLinejoin: a = null,
    facetAnchor: o = n + (t === "y" ? "-empty" : ""),
    frameAnchor: f = n,
    tickSize: c,
    inset: s = 0,
    insetLeft: u = s,
    insetRight: d = s,
    dx: l = 0,
    y: h = t === "y" ? void 0 : null,
    ariaLabel: p,
    ...g
}) {
    return Ke(o7, t, e, {
        ariaLabel: `${p} tick`,
        ariaHidden: !0
    }, {
        strokeWidth: r,
        strokeLinecap: i,
        strokeLinejoin: a,
        facetAnchor: o,
        frameAnchor: f,
        y: h,
        ...g,
        dx: n === "left" ? +l - Dt + +u : +l + Dt - d,
        anchor: "start",
        length: c,
        shape: n === "left" ? v7 : x7
    })
}

function s7(t, n, e, {
    strokeWidth: r = 1,
    strokeLinecap: i = null,
    strokeLinejoin: a = null,
    facetAnchor: o = n + (t === "x" ? "-empty" : ""),
    frameAnchor: f = n,
    tickSize: c,
    inset: s = 0,
    insetTop: u = s,
    insetBottom: d = s,
    dy: l = 0,
    x: h = t === "x" ? void 0 : null,
    ariaLabel: p,
    ...g
}) {
    return Ke(a7, t, e, {
        ariaLabel: `${p} tick`,
        ariaHidden: !0
    }, {
        strokeWidth: r,
        strokeLinejoin: a,
        strokeLinecap: i,
        facetAnchor: o,
        frameAnchor: f,
        x: h,
        ...g,
        dy: n === "bottom" ? +l - Dt - d : +l + Dt + +u,
        anchor: "start",
        length: c,
        shape: n === "bottom" ? y7 : w7
    })
}

function l7(t, n, e, {
    facetAnchor: r = n + (t === "y" ? "-empty" : ""),
    frameAnchor: i = n,
    tickSize: a,
    tickRotate: o = 0,
    tickPadding: f = Math.max(3, 9 - a) + (Math.abs(o) > 60 ? 4 * Math.cos(o * w1) : 0),
    text: c,
    textAnchor: s = Math.abs(o) > 60 ? "middle" : n === "left" ? "end" : "start",
    lineAnchor: u = o > 60 ? "top" : o < -60 ? "bottom" : "middle",
    fontVariant: d,
    inset: l = 0,
    insetLeft: h = l,
    insetRight: p = l,
    dx: g = 0,
    ariaLabel: m,
    y: w = t === "y" ? void 0 : null,
    ...y
}) {
    return Ke(H3, t, e, {
        ariaLabel: `${m} tick label`
    }, {
        facetAnchor: r,
        frameAnchor: i,
        text: c,
        textAnchor: s,
        lineAnchor: u,
        fontVariant: d,
        rotate: o,
        y: w,
        ...y,
        dx: n === "left" ? +g - a - f + +h : +g + +a + +f - p
    }, function(v, b, x, $, M) {
        d === void 0 && (this.fontVariant = np(v)), c === void 0 && (M.text = tp(v, b, x, $, n))
    })
}

function d7(t, n, e, {
    facetAnchor: r = n + (t === "x" ? "-empty" : ""),
    frameAnchor: i = n,
    tickSize: a,
    tickRotate: o = 0,
    tickPadding: f = Math.max(3, 9 - a) + (Math.abs(o) >= 10 ? 4 * Math.cos(o * w1) : 0),
    text: c,
    textAnchor: s = Math.abs(o) >= 10 ? o < 0 ^ n === "bottom" ? "start" : "end" : "middle",
    lineAnchor: u = Math.abs(o) >= 10 ? "middle" : n === "bottom" ? "top" : "bottom",
    fontVariant: d,
    inset: l = 0,
    insetTop: h = l,
    insetBottom: p = l,
    dy: g = 0,
    x: m = t === "x" ? void 0 : null,
    ariaLabel: w,
    ...y
}) {
    return Ke(W3, t, e, {
        ariaLabel: `${w} tick label`
    }, {
        facetAnchor: r,
        frameAnchor: i,
        text: c === void 0 ? null : c,
        textAnchor: s,
        lineAnchor: u,
        fontVariant: d,
        rotate: o,
        x: m,
        ...y,
        dy: n === "bottom" ? +g + +a + +f - p : +g - a - f + +h
    }, function(v, b, x, $, M) {
        d === void 0 && (this.fontVariant = np(v)), c === void 0 && (M.text = tp(v, b, x, $, n))
    })
}

function h7() {
    const [t, n] = Vn(...arguments);
    return Z1("y", W1(n), t, n)
}

function p7() {
    const [t, n] = Vn(...arguments);
    return Z1("fy", H1(n), t, n)
}

function g7() {
    const [t, n] = Vn(...arguments);
    return K1("x", B1(n), t, n)
}

function m7() {
    const [t, n] = Vn(...arguments);
    return K1("fx", Y1(n), t, n)
}

function Z1(t, n, e, {
    y: r = t === "y" ? void 0 : null,
    x: i = null,
    x1: a = n === "left" ? i : null,
    x2: o = n === "right" ? i : null,
    ariaLabel: f = `${t}-grid`,
    ariaHidden: c = !0,
    ...s
}) {
    return Ke(U3, t, e, {
        ariaLabel: f,
        ariaHidden: c
    }, {
        y: r,
        x1: a,
        x2: o,
        ...Q1(s)
    })
}

function K1(t, n, e, {
    x: r = t === "x" ? void 0 : null,
    y: i = null,
    y1: a = n === "top" ? i : null,
    y2: o = n === "bottom" ? i : null,
    ariaLabel: f = `${t}-grid`,
    ariaHidden: c = !0,
    ...s
}) {
    return Ke(P3, t, e, {
        ariaLabel: f,
        ariaHidden: c
    }, {
        x: r,
        y1: a,
        y2: o,
        ...Q1(s)
    })
}

function Q1({
    color: t = "currentColor",
    opacity: n = .1,
    stroke: e = t,
    strokeOpacity: r = n,
    strokeWidth: i = 1,
    ...a
}) {
    return {
        stroke: e,
        strokeOpacity: r,
        strokeWidth: i,
        ...a
    }
}

function J1({
    fill: t,
    fillOpacity: n,
    fontFamily: e,
    fontSize: r,
    fontStyle: i,
    fontVariant: a,
    fontWeight: o,
    monospace: f,
    pointerEvents: c,
    shapeRendering: s,
    clip: u = !1
}, d) {
    return [, t] = En(t), [, n] = It(n), {
        facet: "super",
        x: null,
        y: null,
        fill: t,
        fillOpacity: n,
        fontFamily: e,
        fontSize: r,
        fontStyle: i,
        fontVariant: a,
        fontWeight: o,
        monospace: f,
        pointerEvents: c,
        shapeRendering: s,
        clip: u,
        initializer: d
    }
}

function Ke(t, n, e, r, i, a) {
    let o;

    function f(u, d, l, h, p, g) {
        const m = u == null && (n === "fx" || n === "fy"),
            {
                [n]: w
            } = h;
        if (!w) throw new Error(`missing scale: ${n}`);
        const y = w.domain();
        let {
            interval: v,
            ticks: b,
            tickFormat: x,
            tickSpacing: $ = n === "x" ? 80 : 35
        } = i;
        if (typeof b == "string" && ip(w) && (v = b, b = void 0), b === void 0 && (b = Zr(v, w.type) ? ? b7(w, $)), u == null) {
            if (ge(b)) u = pe(b);
            else if (Nh(b)) u = $o(b, ...Fn(y));
            else if (w.interval) {
                let _ = w.interval;
                if (w.ticks) {
                    const [A, N] = Fn(y), T = (N - A) / _[jr];
                    _ = Bu(_, T / b) ? ? _, u = $o(_, A, N)
                } else {
                    u = y;
                    const A = u.length;
                    _ = Bu(_, A / b) ? ? _, _ !== w.interval && (u = $o(_, ...Fn(u)))
                }
                if (_ === w.interval) {
                    const A = Math.round(u.length / b);
                    A > 1 && (u = u.filter((N, T) => T % A === 0))
                }
            } else w.ticks ? u = w.ticks(b) : u = y;
            if (!w.ticks && u.length && u !== y) {
                const _ = new ca(y);
                u = u.filter(A => _.has(A)), u.length || On(`Warning: the ${n}-axis ticks appear to not align with the scale domain, resulting in no ticks. Try different ticks?`)
            }
            n === "y" || n === "x" ? d = [Nn(u)] : o[n] = {
                scale: n,
                value: kt
            }
        }
        a ? .call(this, w, u, b, x, o);
        const M = Object.fromEntries(Object.entries(o).map(([_, A]) => [_, { ...A,
            value: bt(u, A.value)
        }]));
        return m && (d = g.filterFacets(u, M)), {
            data: u,
            facets: d,
            channels: M
        }
    }
    const c = We(i).initializer,
        s = t(e, We({ ...i,
            initializer: f
        }, c));
    return e == null ? (o = s.channels, s.channels = {}) : o = {}, r !== void 0 && Object.assign(s, r), s.clip === void 0 && (s.clip = !1), s
}

function b7(t, n) {
    const [e, r] = Fn(t.range());
    return (r - e) / n
}

function tp(t, n, e, r, i) {
    return {
        value: Ic(t, n, e, r, i)
    }
}

function Ic(t, n, e, r, i) {
    return typeof r == "function" && !(t.type === "log" && t.tickFormat) ? r : r === void 0 && n && Bt(n) ? F8(t.type, n, i) ? ? Be : t.tickFormat ? t.tickFormat(typeof e == "number" ? e : null, r) : typeof r == "string" && t.domain().length > 0 ? (Bt(t.domain()) ? Xr : Ge)(r) : r === void 0 ? Be : Mn(r)
}

function $o(t, n, e) {
    return t.range(n, t.offset(t.floor(e)))
}
const y7 = {
        draw(t, n) {
            t.moveTo(0, 0), t.lineTo(0, n)
        }
    },
    w7 = {
        draw(t, n) {
            t.moveTo(0, 0), t.lineTo(0, -n)
        }
    },
    v7 = {
        draw(t, n) {
            t.moveTo(0, 0), t.lineTo(-n, 0)
        }
    },
    x7 = {
        draw(t, n) {
            t.moveTo(0, 0), t.lineTo(n, 0)
        }
    };

function np(t) {
    return t.bandwidth && !t.interval ? void 0 : "tabular-nums"
}

function ep(t, n, {
    anchor: e,
    label: r = n.label,
    labelAnchor: i,
    labelArrow: a
} = {}) {
    if (!(r == null || r.inferred && ip(n) && /^(date|time|year)$/i.test(r))) {
        if (r = String(r), a === "auto" && (a = (!n.bandwidth || n.interval) && !/[↑↓→←]/.test(r)), !a) return r;
        if (a === !0) {
            const o = _5(n);
            o && (a = /x$/.test(t) || i === "center" ? /x$/.test(t) === o < 0 ? "left" : "right" : o < 0 ? "up" : "down")
        }
        switch (a) {
            case "left":
                return `← ${r}`;
            case "right":
                return `${r} →`;
            case "up":
                return e === "right" ? `${r} ↑` : `↑ ${r}`;
            case "down":
                return e === "right" ? `${r} ↓` : `↓ ${r}`
        }
        return r
    }
}

function rp(t = "auto") {
    return Ct(t) ? !1 : typeof t == "boolean" ? t : tn(t, "labelArrow", ["auto", "up", "right", "down", "left"])
}

function ip(t) {
    return Bt(t.domain())
}

function Ts(t, n) {
    if (n == null) return n;
    const e = t(n);
    if (!e) throw new Error(`scale not found: ${n}`);
    return e
}

function $7(t, {
    opacity: n,
    ...e
} = {}) {
    if (!me(t) && !u1(t)) throw new Error(`swatches legend requires ordinal or threshold color scale (not ${t.type})`);
    return ap(t, e, (r, i, a, o) => r.append("svg").attr("width", a).attr("height", o).attr("fill", i.scale).attr("fill-opacity", It(n)[1]).append("rect").attr("width", "100%").attr("height", "100%"))
}

function M7(t, {
    fill: n = t.hint ? .fill !== void 0 ? t.hint.fill : "none",
    fillOpacity: e = 1,
    stroke: r = t.hint ? .stroke !== void 0 ? t.hint.stroke : Ct(n) ? "currentColor" : "none",
    strokeOpacity: i = 1,
    strokeWidth: a = 1.5,
    r: o = 4.5,
    ...f
} = {}, c) {
    const [s, u] = En(n), [d, l] = En(r), h = Ts(c, s), p = Ts(c, d), g = o * o * Math.PI;
    return e = It(e)[1], i = It(i)[1], a = It(a)[1], ap(t, f, (m, w, y, v) => m.append("svg").attr("viewBox", "-8 -8 16 16").attr("width", y).attr("height", v).attr("fill", s === "color" ? b => h.scale(b) : u).attr("fill-opacity", e).attr("stroke", d === "color" ? b => p.scale(b) : l).attr("stroke-opacity", i).attr("stroke-width", a).append("path").attr("d", b => {
        const x = Wo();
        return t.scale(b).draw(x, g), x
    }))
}

function ap(t, n = {}, e) {
    let {
        columns: r,
        tickFormat: i,
        fontVariant: a = y1(t),
        swatchSize: o = 15,
        swatchWidth: f = o,
        swatchHeight: c = o,
        marginLeft: s = 0,
        className: u,
        style: d,
        width: l
    } = n;
    const h = xc(n);
    u = Mc(u), i = Ic(t.scale, t.domain, void 0, i);
    const p = St("div", h).attr("class", `${u}-swatches ${u}-swatches-${r!=null?"columns":"wrap"}`);
    let g;
    return r != null ? (g = `:where(.${u}-swatches-columns .${u}-swatch) {
  display: flex;
  align-items: center;
  break-inside: avoid;
  padding-bottom: 1px;
}
:where(.${u}-swatches-columns .${u}-swatch::before) {
  flex-shrink: 0;
}
:where(.${u}-swatches-columns .${u}-swatch-label) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`, p.style("columns", r).selectAll().data(t.domain).enter().append("div").attr("class", `${u}-swatch`).call(e, t, f, c).call(m => m.append("div").attr("class", `${u}-swatch-label`).attr("title", i).text(i))) : (g = `:where(.${u}-swatches-wrap) {
  display: flex;
  align-items: center;
  min-height: 33px;
  flex-wrap: wrap;
}
:where(.${u}-swatches-wrap .${u}-swatch) {
  display: inline-flex;
  align-items: center;
  margin-right: 1em;
}`, p.selectAll().data(t.domain).enter().append("span").attr("class", `${u}-swatch`).call(e, t, f, c).append(function() {
        return this.ownerDocument.createTextNode(i.apply(this, arguments))
    })), p.call(m => m.insert("style", "*").text(`:where(.${u}-swatches) {
  font-family: system-ui, sans-serif;
  font-size: 10px;
  margin-bottom: 0.5em;
}
:where(.${u}-swatch > svg) {
  margin-right: 0.5em;
  overflow: visible;
}
${g}`)).style("margin-left", s ? `${+s}px` : null).style("width", l === void 0 ? null : `${+l}px`).style("font-variant", vt(a, "normal")).call(Tc, d).node()
}
const Sf = new Map([
    ["symbol", M7],
    ["color", fp],
    ["opacity", _7]
]);

function T7(t, n, e = {}) {
    return (r, i) => {
        if (!Sf.has(r)) throw new Error(`unknown legend type: ${r}`);
        if (r in t) return Sf.get(r)(t[r], op(n, e[r], i), a => t[a])
    }
}

function op({
    className: t,
    ...n
}, {
    label: e,
    ticks: r,
    tickFormat: i
} = {}, a) {
    return fw(a, {
        className: t,
        ...n
    }, {
        label: e,
        ticks: r,
        tickFormat: i
    })
}

function fp(t, {
    legend: n = !0,
    ...e
}) {
    if (n === !0 && (n = t.type === "ordinal" ? "swatches" : "ramp"), t.domain !== void 0) switch (`${n}`.toLowerCase()) {
        case "swatches":
            return $7(t, e);
        case "ramp":
            return S3(t, e);
        default:
            throw new Error(`unknown legend type: ${n}`)
    }
}

function _7({
    type: t,
    interpolate: n,
    ...e
}, {
    legend: r = !0,
    color: i = Un(0, 0, 0),
    ...a
}) {
    if (!n) throw new Error(`${t} opacity scales are not supported`);
    if (r === !0 && (r = "ramp"), `${r}`.toLowerCase() !== "ramp") throw new Error(`${r} opacity legends are not supported`);
    return fp({
        type: t,
        ...e,
        interpolate: S7(i)
    }, {
        legend: r,
        ...a
    })
}

function S7(t) {
    const {
        r: n,
        g: e,
        b: r
    } = Un(t) || Un(0, 0, 0);
    return i => `rgba(${n},${e},${r},${i})`
}

function A7(t, n, e) {
    const r = [];
    for (const [i, a] of Sf) {
        const o = e[i];
        if (o ? .legend && i in t) {
            const f = a(t[i], op(n, t[i], o), c => t[c]);
            f != null && r.push(f)
        }
    }
    return r
}

function C7(t = {}, n = "y") {
    return Ah(t) ? t : { ...t,
        [n]: kt
    }
}

function E7(t, n) {
    if (n.length === 1) return {
        data: t,
        facets: n
    };
    const e = Nr(t),
        r = new Uint8Array(e);
    let i = 0;
    for (const f of n)
        for (const c of f) r[c] && ++i, r[c] = 1;
    if (i === 0) return {
        data: t,
        facets: n
    };
    t = Er(t);
    const a = t[vh] = new Uint32Array(e + i);
    n = n.map(f => Er(f, Uint32Array));
    let o = e;
    r.fill(0);
    for (const f of n)
        for (let c = 0, s = f.length; c < s; ++c) {
            const u = f[c];
            r[u] ? (f[c] = o, t[o] = t[u], a[o] = u, ++o) : a[u] = u, r[u] = 1
        }
    return {
        data: t,
        facets: n
    }
}

function N7(t = {}, n = {}) {
    arguments.length === 1 && ([t, n] = I7(t));
    const {
        x1: e,
        x: r = e,
        y: i,
        ...a
    } = n, [o, f, c, s] = L7(r, i, "x", "y", t, a);
    return { ...o,
        x1: e,
        x: f,
        y1: c,
        y2: s,
        y: K8(c, s)
    }
}

function k7({
    y: t,
    y1: n,
    y2: e,
    ...r
} = {}) {
    return r = _c(r, "x"), n === void 0 && e === void 0 ? N7({
        y: t,
        ...r
    }) : ([n, e] = G8(t, n, e), { ...r,
        y1: n,
        y2: e
    })
}

function I7(t) {
    const {
        offset: n,
        order: e,
        reverse: r,
        ...i
    } = t;
    return [{
        offset: n,
        order: e,
        reverse: r
    }, i]
}
const D7 = {
    length: !0
};

function L7(t, n = q8, e, r, {
    offset: i,
    order: a,
    reverse: o
}, f) {
    if (n === null) throw new Error(`stack requires ${r}`);
    const c = X8(f),
        [s, u] = $e(t),
        [d, l] = aa(n),
        [h, p] = aa(n);
    return d.hint = h.hint = D7, i = R7(i), a = P7(a, i, r), [Da(f, (g, m, w) => {
        ({
            data: g,
            facets: m
        } = E7(g, m));
        const y = t == null ? void 0 : u(pf(bt(g, t), w ? .[e])),
            v = bt(g, n, Float64Array),
            b = bt(g, c),
            x = a && a(g, y, v, b),
            $ = Nr(g),
            M = l(new Float64Array($)),
            _ = p(new Float64Array($)),
            A = [];
        for (const N of m) {
            const T = y ? Array.from(Rr(N, I => y[I]).values()) : [N];
            if (x)
                for (const I of T) I.sort(x);
            for (const I of T) {
                let F = 0,
                    R = 0;
                o && I.reverse();
                for (const S of I) {
                    const L = v[S];
                    L < 0 ? F = _[S] = (M[S] = F) + L : L > 0 ? R = _[S] = (M[S] = R) + L : _[S] = M[S] = R
                }
            }
            A.push(T)
        }
        return i && i(A, M, _, b), {
            data: g,
            facets: m
        }
    }), s, d, h]
}

function R7(t) {
    if (t != null) {
        if (typeof t == "function") return t;
        switch (`${t}`.toLowerCase()) {
            case "expand":
            case "normalize":
                return F7;
            case "center":
            case "silhouette":
                return O7;
            case "wiggle":
                return up
        }
        throw new Error(`unknown offset: ${t}`)
    }
}

function cp(t, n) {
    let e = 0,
        r = 0;
    for (const i of t) {
        const a = n[i];
        a < e && (e = a), a > r && (r = a)
    }
    return [e, r]
}

function F7(t, n, e) {
    for (const r of t)
        for (const i of r) {
            const [a, o] = cp(i, e);
            for (const f of i) {
                const c = 1 / (o - a || 1);
                n[f] = c * (n[f] - a), e[f] = c * (e[f] - a)
            }
        }
}

function O7(t, n, e) {
    for (const r of t) {
        for (const i of r) {
            const [a, o] = cp(i, e);
            for (const f of i) {
                const c = (o + a) / 2;
                n[f] -= c, e[f] -= c
            }
        }
        sp(r, n, e)
    }
    lp(t, n, e)
}

function up(t, n, e, r) {
    for (const i of t) {
        const a = new ne;
        let o = 0;
        for (const f of i) {
            let c = -1;
            const s = f.map(h => Math.abs(e[h] - n[h])),
                u = f.map(h => {
                    c = r ? r[h] : ++c;
                    const p = e[h] - n[h],
                        g = a.has(c) ? p - a.get(c) : 0;
                    return a.set(c, p), g
                }),
                d = [0, ...Cp(u)];
            for (const h of f) n[h] += o, e[h] += o;
            const l = Pn(s);
            l && (o -= Pn(s, (h, p) => (u[p] / 2 + d[p]) * h) / l)
        }
        sp(i, n, e)
    }
    lp(t, n, e)
}

function sp(t, n, e) {
    const r = _n(t, i => _n(i, a => n[a]));
    for (const i of t)
        for (const a of i) n[a] -= r, e[a] -= r
}

function lp(t, n, e) {
    const r = t.length;
    if (r === 1) return;
    const i = t.map(f => f.flat()),
        a = i.map(f => (_n(f, c => n[c]) + Xt(f, c => e[c])) / 2),
        o = _n(a);
    for (let f = 0; f < r; f++) {
        const c = o - a[f];
        for (const s of i[f]) n[s] += c, e[s] += c
    }
}

function P7(t, n, e) {
    if (t === void 0 && n === up) return _s(Qt);
    if (t != null) {
        if (typeof t == "string") {
            const r = t.startsWith("-"),
                i = r ? ia : Qt;
            switch ((r ? t.slice(1) : t).toLowerCase()) {
                case "value":
                case e:
                    return U7(i);
                case "z":
                    return z7(i);
                case "sum":
                    return q7(i);
                case "appearance":
                    return W7(i);
                case "inside-out":
                    return _s(i)
            }
            return Ss(xh(t))
        }
        if (typeof t == "function") return (t.length === 1 ? Ss : H7)(t);
        if (he(t)) return B7(t);
        throw new Error(`invalid order: ${t}`)
    }
}

function U7(t) {
    return (n, e, r) => (i, a) => t(r[i], r[a])
}

function z7(t) {
    return (n, e, r, i) => (a, o) => t(i[a], i[o])
}

function q7(t) {
    return Ua(t, (n, e, r, i) => Nf(Nn(n), a => Pn(a, o => r[o]), a => i[a]))
}

function W7(t) {
    return Ua(t, (n, e, r, i) => Nf(Nn(n), a => e[Bs(a, o => r[o])], a => i[a]))
}

function _s(t) {
    return Ua(t, (n, e, r, i) => {
        const a = Nn(n),
            o = Nf(a, d => e[Bs(d, l => r[l])], d => i[d]),
            f = _e(a, d => Pn(d, l => r[l]), d => i[d]),
            c = [],
            s = [];
        let u = 0;
        for (const d of o) u < 0 ? (u += f.get(d), c.push(d)) : (u -= f.get(d), s.push(d));
        return s.reverse().concat(c)
    })
}

function Ss(t) {
    return n => {
        const e = bt(n, t);
        return (r, i) => Qt(e[r], e[i])
    }
}

function H7(t) {
    return n => he(n) ? (e, r) => t(n[e], n[r]) : (e, r) => t(n.get(e), n.get(r))
}

function B7(t) {
    return Ua(Qt, () => t)
}

function Ua(t, n) {
    return (e, r, i, a) => {
        if (!a) throw new Error("missing channel: z");
        const o = new ne(n(e, r, i, a).map((f, c) => [f, c]));
        return (f, c) => t(o.get(a[f]), o.get(a[c]))
    }
}
const Y7 = {
    ariaLabel: "rect"
};
class V7 extends dn {
    constructor(n, e = {}) {
        const {
            x1: r,
            y1: i,
            x2: a,
            y2: o
        } = e;
        super(n, {
            x1: {
                value: r,
                scale: "x",
                type: r != null && a == null ? "band" : void 0,
                optional: !0
            },
            y1: {
                value: i,
                scale: "y",
                type: i != null && o == null ? "band" : void 0,
                optional: !0
            },
            x2: {
                value: a,
                scale: "x",
                optional: !0
            },
            y2: {
                value: o,
                scale: "y",
                optional: !0
            }
        }, e, Y7), dp(this, e), hp(this, e)
    }
    render(n, e, r, i, a) {
        const {
            x: o,
            y: f
        } = e;
        let {
            x1: c,
            y1: s,
            x2: u,
            y2: d
        } = r;
        const {
            marginTop: l,
            marginRight: h,
            marginBottom: p,
            marginLeft: g,
            width: m,
            height: w
        } = i, {
            projection: y
        } = a, {
            insetTop: v,
            insetRight: b,
            insetBottom: x,
            insetLeft: $
        } = this, {
            rx: M,
            ry: _,
            rx1y1: A,
            rx1y2: N,
            rx2y1: T,
            rx2y2: I
        } = this;
        (c || u) && !y && He(o) && (c = u = null), (s || d) && !y && He(f) && (s = d = null);
        const F = o ? .bandwidth ? o.bandwidth() : 0,
            R = f ? .bandwidth ? f.bandwidth() : 0;
        return St("svg:g", a).call(be, this, i, a).call(ye, this, {}, 0, 0).call(S => S.selectAll().data(n).enter().call(A || N || T || I ? L => L.append("path").call(qn, this).call(pp, c && u ? D => c[D] + (u[D] < c[D] ? -b : $) : c ? D => c[D] + $ : g + $, s && d ? D => s[D] + (d[D] < s[D] ? -x : v) : s ? D => s[D] + v : l + v, c && u ? D => u[D] - (u[D] < c[D] ? -$ : b) : c ? D => c[D] + F - b : m - h - b, s && d ? D => d[D] - (d[D] < s[D] ? -v : x) : s ? D => s[D] + R - x : w - p - x, this).call(ue, this, r) : L => L.append("rect").call(qn, this).attr("x", c ? u ? D => Math.min(c[D], u[D]) + $ : D => c[D] + $ : g + $).attr("y", s ? d ? D => Math.min(s[D], d[D]) + v : D => s[D] + v : l + v).attr("width", c ? u ? D => Math.max(0, Math.abs(u[D] - c[D]) + F - $ - b) : F - $ - b : m - h - g - b - $).attr("height", s ? d ? D => Math.max(0, Math.abs(s[D] - d[D]) + R - v - x) : R - v - x : w - l - p - v - x).call(V, "rx", M).call(V, "ry", _).call(ue, this, r))).node()
    }
}

function dp(t, {
    inset: n = 0,
    insetTop: e = n,
    insetRight: r = n,
    insetBottom: i = n,
    insetLeft: a = n
} = {}) {
    t.insetTop = Tt(e), t.insetRight = Tt(r), t.insetBottom = Tt(i), t.insetLeft = Tt(a)
}

function hp(t, {
    r: n,
    rx: e,
    ry: r,
    rx1: i = n,
    ry1: a = n,
    rx2: o = n,
    ry2: f = n,
    rx1y1: c = i !== void 0 ? +i : a !== void 0 ? +a : 0,
    rx1y2: s = i !== void 0 ? +i : f !== void 0 ? +f : 0,
    rx2y1: u = o !== void 0 ? +o : a !== void 0 ? +a : 0,
    rx2y2: d = o !== void 0 ? +o : f !== void 0 ? +f : 0
} = {}) {
    c || s || u || d ? (t.rx1y1 = c, t.rx1y2 = s, t.rx2y1 = u, t.rx2y2 = d) : (t.rx = vt(e, "auto"), t.ry = vt(r, "auto"))
}

function pp(t, n, e, r, i, a) {
    const {
        rx1y1: o,
        rx1y2: f,
        rx2y1: c,
        rx2y2: s
    } = a;
    typeof n != "function" && (n = Mn(n)), typeof e != "function" && (e = Mn(e)), typeof r != "function" && (r = Mn(r)), typeof i != "function" && (i = Mn(i));
    const u = Math.max(Math.abs(o + c), Math.abs(f + s)),
        d = Math.max(Math.abs(o + f), Math.abs(c + s));
    t.attr("d", l => {
        const h = n(l),
            p = e(l),
            g = r(l),
            m = i(l),
            w = h > g,
            y = p > m,
            v = w ? g : h,
            b = w ? h : g,
            x = y ? m : p,
            $ = y ? p : m,
            M = Math.min(1, (b - v) / u, ($ - x) / d),
            _ = M * (w ? y ? s : c : y ? f : o),
            A = M * (w ? y ? f : o : y ? s : c),
            N = M * (w ? y ? o : f : y ? c : s),
            T = M * (w ? y ? c : s : y ? o : f);
        return `M${v},${x+bi(_,T)}A${_},${_} 0 0 ${_<0?0:1} ${v+mi(_,T)},${x}H${b-mi(A,N)}A${A},${A} 0 0 ${A<0?0:1} ${b},${x+bi(A,N)}V${$-bi(N,A)}A${N},${N} 0 0 ${N<0?0:1} ${b-mi(N,A)},${$}H${v+mi(T,_)}A${T},${T} 0 0 ${T<0?0:1} ${v},${$-bi(T,_)}Z`
    })
}

function mi(t, n) {
    return n < 0 ? t : Math.abs(t)
}

function bi(t, n) {
    return n < 0 ? Math.abs(t) : t
}

function B4(t, n = {}) {
    return V8(n) || (n = { ...n,
        x: $h,
        y2: kt,
        interval: 1
    }), new V7(t, k7(k3(C7(n))))
}
const G7 = {
        ariaLabel: "frame",
        fill: "none",
        stroke: "currentColor",
        clip: !1
    },
    X7 = {
        ariaLabel: "frame",
        fill: null,
        stroke: "currentColor",
        strokeLinecap: "square",
        clip: !1
    };
class j7 extends dn {
    constructor(n = {}) {
        const {
            anchor: e = null
        } = n;
        super(Si, void 0, n, e == null ? G7 : X7), this.anchor = _h(e, "anchor", ["top", "right", "bottom", "left"]), dp(this, n), e || hp(this, n)
    }
    render(n, e, r, i, a) {
        const {
            marginTop: o,
            marginRight: f,
            marginBottom: c,
            marginLeft: s,
            width: u,
            height: d
        } = i, {
            anchor: l,
            insetTop: h,
            insetRight: p,
            insetBottom: g,
            insetLeft: m
        } = this, {
            rx: w,
            ry: y,
            rx1y1: v,
            rx1y2: b,
            rx2y1: x,
            rx2y2: $
        } = this, M = s + m, _ = u - f - p, A = o + h, N = d - c - g;
        return St(l ? "svg:line" : v || b || x || $ ? "svg:path" : "svg:rect", a).datum(0).call(be, this, i, a).call(qn, this).call(ue, this, r).call(ye, this, {}).call(l === "left" ? T => T.attr("x1", M).attr("x2", M).attr("y1", A).attr("y2", N) : l === "right" ? T => T.attr("x1", _).attr("x2", _).attr("y1", A).attr("y2", N) : l === "top" ? T => T.attr("x1", M).attr("x2", _).attr("y1", A).attr("y2", A) : l === "bottom" ? T => T.attr("x1", M).attr("x2", _).attr("y1", N).attr("y2", N) : v || b || x || $ ? T => T.call(pp, M, A, _, N, this) : T => T.attr("x", M).attr("y", A).attr("width", _ - M).attr("height", N - A).attr("rx", w).attr("ry", y)).node()
    }
}

function Z7(t) {
    return new j7(t)
}
const Mo = {
        ariaLabel: "tip",
        fill: "var(--plot-background)",
        stroke: "currentColor"
    },
    K7 = new Set(["geometry", "href", "src", "ariaLabel", "scales"]);
class Q7 extends dn {
    constructor(n, e = {}) {
        e.tip && (e = { ...e,
            tip: !1
        }), e.title === void 0 && ge(n) && kh(n) && (e = { ...e,
            title: kt
        });
        const {
            x: r,
            y: i,
            x1: a,
            x2: o,
            y1: f,
            y2: c,
            anchor: s,
            preferredAnchor: u = "bottom",
            monospace: d,
            fontFamily: l = d ? "ui-monospace, monospace" : void 0,
            fontSize: h,
            fontStyle: p,
            fontVariant: g,
            fontWeight: m,
            lineHeight: w = 1,
            lineWidth: y = 20,
            frameAnchor: v,
            format: b,
            textAnchor: x = "start",
            textOverflow: $,
            textPadding: M = 8,
            title: _,
            pointerSize: A = 12,
            pathFilter: N = "drop-shadow(0 3px 4px rgba(0,0,0,0.2))"
        } = e;
        super(n, {
            x: {
                value: a != null && o != null ? null : r,
                scale: "x",
                optional: !0
            },
            y: {
                value: f != null && c != null ? null : i,
                scale: "y",
                optional: !0
            },
            x1: {
                value: a,
                scale: "x",
                optional: o == null
            },
            y1: {
                value: f,
                scale: "y",
                optional: c == null
            },
            x2: {
                value: o,
                scale: "x",
                optional: a == null
            },
            y2: {
                value: c,
                scale: "y",
                optional: f == null
            },
            title: {
                value: _,
                optional: !0
            }
        }, e, Mo), this.anchor = gf(s, "anchor"), this.preferredAnchor = gf(u, "preferredAnchor"), this.frameAnchor = sc(v), this.textAnchor = vt(x, "middle"), this.textPadding = +M, this.pointerSize = +A, this.pathFilter = $t(N), this.lineHeight = +w, this.lineWidth = +y, this.textOverflow = I1($), this.monospace = !!d, this.fontFamily = $t(l), this.fontSize = Tt(h), this.fontStyle = $t(p), this.fontVariant = $t(g), this.fontWeight = $t(m);
        for (const T in Mo) T in this.channels && (this[T] = Mo[T]);
        this.splitLines = R1(this), this.clipLine = F1(this), this.format = typeof b == "string" || typeof b == "function" ? {
            title: b
        } : { ...b
        }
    }
    render(n, e, r, i, a) {
        const o = this,
            {
                x: f,
                y: c,
                fx: s,
                fy: u
            } = e,
            {
                ownerSVGElement: d,
                document: l
            } = a,
            {
                anchor: h,
                monospace: p,
                lineHeight: g,
                lineWidth: m
            } = this,
            {
                textPadding: w,
                pointerSize: y,
                pathFilter: v
            } = this,
            {
                marginTop: b,
                marginLeft: x
            } = i,
            {
                x1: $,
                y1: M,
                x2: _,
                y2: A,
                x: N = $ ? ? _,
                y: T = M ? ? A
            } = r,
            I = s ? s(n.fx) - x : 0,
            F = u ? u(n.fy) - b : 0,
            [R, S] = Oa(this, i),
            L = m1(r, R),
            D = b1(r, S),
            H = p ? kc : Nc,
            k = H(Ce);
        let U, z;
        "title" in r ? (U = As.call(this, {
            title: r.channels.title
        }, e), z = r4) : (U = As.call(this, r.channels, e), z = i4);
        const B = St("svg:g", a).call(be, this, i, a).call(L1, this).call(ye, this, {
            x: N && f,
            y: T && c
        }).call(J => J.selectAll().data(n).enter().append("g").attr("transform", tt => `translate(${Math.round(L(tt))},${Math.round(D(tt))})`).call(qn, this).call(tt => tt.append("path").attr("filter", v)).call(tt => tt.append("text").each(function(P) {
            const nt = Zn(this);
            this.setAttribute("fill", "currentColor"), this.setAttribute("fill-opacity", 1), this.setAttribute("stroke", "none");
            const E = z.call(o, P, n, U, e, r);
            if (typeof E == "string")
                for (const O of o.splitLines(E)) q(nt, {
                    value: o.clipLine(O)
                });
            else {
                const O = new Set;
                for (const W of E) {
                    const {
                        label: C = ""
                    } = W;
                    C && O.has(C) || (O.add(C), q(nt, W))
                }
            }
        })));

        function q(J, {
            label: tt,
            value: P,
            color: nt,
            opacity: E
        }) {
            tt ? ? = "", P ? ? = "";
            const O = nt != null || E != null;
            let W, C = m * 100;
            const [rt] = Ye(tt, C, H, k);
            if (rt >= 0) tt = tt.slice(0, rt).trimEnd() + Ce, W = P.trim(), P = "";
            else {
                (tt || !P && !O) && (P = " " + P);
                const [ft] = Ye(P, C - H(tt), H, k);
                ft >= 0 && (W = P.trim(), P = P.slice(0, ft).trimEnd() + Ce)
            }
            const Y = J.append("tspan").attr("x", 0).attr("dy", `${g}em`).text("​");
            tt && Y.append("tspan").attr("font-weight", "bold").text(tt), P && Y.append(() => l.createTextNode(P)), O && Y.append("tspan").text(" ■").attr("fill", nt).attr("fill-opacity", E).style("user-select", "none"), W && Y.append("title").text(W)
        }

        function K() {
            const {
                width: J,
                height: tt
            } = i.facet ? ? i;
            B.selectChildren().each(function(P) {
                let {
                    x: nt,
                    width: E,
                    height: O
                } = this.getBBox();
                E = Math.round(E), O = Math.round(O);
                let W = h;
                if (W === void 0) {
                    const Y = L(P) + I,
                        ft = D(P) + F,
                        at = Y + E + y + w * 2 < J,
                        dt = Y - E - y - w * 2 > 0,
                        In = ft + O + y + w * 2 < tt,
                        Je = ft - O - y - w * 2 > 0;
                    W = at && dt ? In && Je ? o.preferredAnchor : Je ? "bottom" : "top" : In && Je ? at ? "left" : "right" : (at || dt) && (In || Je) ? `${Je?"bottom":"top"}-${at?"left":"right"}` : o.preferredAnchor
                }
                const C = this.firstChild,
                    rt = this.lastChild;
                if (C.setAttribute("d", e4(W, y, w, E, O)), nt)
                    for (const Y of rt.childNodes) Y.setAttribute("x", -nt);
                rt.setAttribute("y", `${+t4(W,rt.childNodes.length,g).toFixed(6)}em`), rt.setAttribute("transform", `translate(${n4(W,y,w,E,O)})`)
            }), B.attr("visibility", null)
        }
        return n.length && (B.attr("visibility", "hidden"), d.isConnected ? Promise.resolve().then(K) : typeof requestAnimationFrame < "u" && requestAnimationFrame(K)), B.node()
    }
}

function J7(t, {
    x: n,
    y: e,
    ...r
} = {}) {
    return r.frameAnchor === void 0 && ([n, e] = Ch(n, e)), new Q7(t, { ...r,
        x: n,
        y: e
    })
}

function t4(t, n, e) {
    return /^top(?:-|$)/.test(t) ? .94 - e : -.29 - n * e
}

function n4(t, n, e, r, i) {
    switch (t) {
        case "middle":
            return [-r / 2, i / 2];
        case "top-left":
            return [e, n + e];
        case "top":
            return [-r / 2, n / 2 + e];
        case "top-right":
            return [-r - e, n + e];
        case "right":
            return [-n / 2 - r - e, i / 2];
        case "bottom-left":
            return [e, -n - e];
        case "bottom":
            return [-r / 2, -n / 2 - e];
        case "bottom-right":
            return [-r - e, -n - e];
        case "left":
            return [e + n / 2, i / 2]
    }
}

function e4(t, n, e, r, i) {
    const a = r + e * 2,
        o = i + e * 2;
    switch (t) {
        case "middle":
            return `M${-a/2},${-o/2}h${a}v${o}h${-a}z`;
        case "top-left":
            return `M0,0l${n},${n}h${a-n}v${o}h${-a}z`;
        case "top":
            return `M0,0l${n/2},${n/2}h${(a-n)/2}v${o}h${-a}v${-o}h${(a-n)/2}z`;
        case "top-right":
            return `M0,0l${-n},${n}h${n-a}v${o}h${a}z`;
        case "right":
            return `M0,0l${-n/2},${-n/2}v${n/2-o/2}h${-a}v${o}h${a}v${n/2-o/2}z`;
        case "bottom-left":
            return `M0,0l${n},${-n}h${a-n}v${-o}h${-a}z`;
        case "bottom":
            return `M0,0l${n/2},${-n/2}h${(a-n)/2}v${-o}h${-a}v${o}h${(a-n)/2}z`;
        case "bottom-right":
            return `M0,0l${-n},${-n}h${n-a}v${-o}h${a}z`;
        case "left":
            return `M0,0l${n/2},${-n/2}v${n/2-o/2}h${a}v${o}h${-a}v${n/2-o/2}z`
    }
}

function As(t, n) {
    const e = {};
    let r = this.format;
    r = Cs(r, t, "x"), r = Cs(r, t, "y"), this.format = r;
    for (const i in r) {
        const a = r[i];
        if (!(a === null || a === !1))
            if (i === "fx" || i === "fy") e[i] = !0;
            else {
                const o = ts(t, i);
                o && (e[i] = o)
            }
    }
    for (const i in t) {
        if (i in e || i in r || K7.has(i) || (i === "x" || i === "y") && t.geometry) continue;
        const a = ts(t, i);
        if (a) {
            if (a.scale == null && a.defaultScale === "color") continue;
            e[i] = a
        }
    }
    this.facet && (n.fx && !("fx" in r) && (e.fx = !0), n.fy && !("fy" in r) && (e.fy = !0));
    for (const i in e) {
        const a = this.format[i];
        if (typeof a == "string") {
            const o = e[i] ? .value ? ? n[i] ? .domain() ? ? [];
            this.format[i] = (Bt(o) ? Xr : Ge)(a)
        } else if (a === void 0 || a === !0) {
            const o = n[i];
            this.format[i] = o ? .bandwidth ? Ic(o, o.domain()) : Be
        }
    }
    return e
}

function Cs(t, n, e) {
    if (!(e in t)) return t;
    const r = `${e}1`,
        i = `${e}2`;
    if ((r in t || !(r in n)) && (i in t || !(i in n))) return t;
    const a = Object.entries(t),
        o = t[e];
    return a.splice(a.findIndex(([f]) => f === e) + 1, 0, [r, o], [i, o]), Object.fromEntries(a)
}

function r4(t, n, {
    title: e
}) {
    return this.format.title(e.value[t], t)
}

function* i4(t, n, e, r, i) {
    for (const a in e) {
        if (a === "fx" || a === "fy") {
            yield {
                label: oa(r, e, a),
                value: this.format[a](n[a], t)
            };
            continue
        }
        if (a === "x1" && "x2" in e || a === "y1" && "y2" in e) continue;
        const o = e[a];
        if (a === "x2" && "x1" in e) yield {
            label: Ns(r, e, "x"),
            value: Es(this.format.x2, e.x1, o, t)
        };
        else if (a === "y2" && "y1" in e) yield {
            label: Ns(r, e, "y"),
            value: Es(this.format.y2, e.y1, o, t)
        };
        else {
            const f = o.value[t],
                c = o.scale;
            if (!zn(f) && c == null) continue;
            yield {
                label: oa(r, e, a),
                value: this.format[a](f, t),
                color: c === "color" ? i[a][t] : null,
                opacity: c === "opacity" ? i[a][t] : null
            }
        }
    }
}

function Es(t, n, e, r) {
    return e.hint ? .length ? `${t(e.value[r]-n.value[r],r)}` : `${t(n.value[r],r)}–${t(e.value[r],r)}`
}

function Ns(t, n, e) {
    const r = oa(t, n, `${e}1`, e),
        i = oa(t, n, `${e}2`, e);
    return r === i ? r : `${r}–${i}`
}

function oa(t, n, e, r = e) {
    const i = n[e],
        a = t[i ? .scale ? ? e];
    return String(a ? .label ? ? i ? .label ? ? r)
}

function a4(t = {}) {
    const {
        facet: n,
        style: e,
        title: r,
        subtitle: i,
        caption: a,
        ariaLabel: o,
        ariaDescription: f
    } = t, c = Mc(t.className), s = t.marks === void 0 ? [] : Is(t.marks);
    s.push(...d4(s));
    const u = s4(n, t),
        d = new Map;
    for (const k of s) {
        const U = Ds(k, u, t);
        U && d.set(k, U)
    }
    const l = new Map;
    u && fr(l, [u], t), fr(l, d, t);
    const h = Is(h4(s, l, t));
    for (const k of h) {
        const U = Ds(k, u, t);
        U && d.set(k, U)
    }
    s.unshift(...h);
    let p = D5(l, t);
    if (p !== void 0) {
        const k = u ? yo(p, u) : void 0;
        for (const z of s) {
            if (z.facet === null || z.facet === "super") continue;
            const B = d.get(z);
            B !== void 0 && (B.facetsIndex = z.fx != null || z.fy != null ? yo(p, B) : k)
        }
        const U = new Set;
        for (const {
                facetsIndex: z
            } of d.values()) z ? .forEach((B, q) => {
            B ? .length > 0 && U.add(q)
        });
        p.forEach(0 < U.size && U.size < p.length ? (z, B) => z.empty = !U.has(B) : z => z.empty = !1);
        for (const z of s)
            if (z.facet === "exclude") {
                const B = d.get(z);
                B !== void 0 && (B.facetsIndex = F5(B.facetsIndex))
            }
    }
    for (const k of lt.keys()) hf(t[k]) && k !== "fx" && k !== "fy" && l.set(k, []);
    const g = new Map;
    for (const k of s) {
        if (g.has(k)) throw new Error("duplicate mark; each mark must be unique");
        const {
            facetsIndex: U,
            channels: z
        } = d.get(k) ? ? {}, {
            data: B,
            facets: q,
            channels: K
        } = k.initialize(U, z, t);
        Dc(K, t), g.set(k, {
            data: B,
            facets: q,
            channels: K
        })
    }
    const m = vf(fr(l, g, t), t),
        w = $3(m, s, t);
    M5(m, w);
    const y = cs(m),
        {
            fx: v,
            fy: b
        } = y,
        x = v || b ? o1(m, w) : w,
        $ = v || b ? v4(y, w) : w,
        M = xc(t),
        _ = M.document,
        A = sa("svg").call(_.documentElement);
    let N = A;
    M.ownerSVGElement = A, M.className = c, M.projection = Y5(t, x), M.path = function() {
        return Bf(this.projection ? ? Q5(y))
    }, M.filterFacets = (k, U) => yo(p, {
        channels: U,
        groups: vc(k, U)
    }), M.getMarkState = k => {
        const U = g.get(k),
            z = d.get(k);
        return { ...U,
            channels: { ...U.channels,
                ...z ? .channels
            }
        }
    }, M.dispatchValue = k => {
        N.value !== k && (N.value = k, N.dispatchEvent(new M.document.defaultView.Event("input", {
            bubbles: !0
        })))
    };
    const T = new Set;
    for (const [k, U] of g)
        if (k.initializer != null) {
            const z = k.facet === "super" ? $ : x,
                B = k.initializer(U.data, U.facets, U.channels, y, z, M);
            if (B.data !== void 0 && (U.data = B.data), B.facets !== void 0 && (U.facets = B.facets), B.channels !== void 0) {
                const {
                    fx: q,
                    fy: K,
                    ...J
                } = B.channels;
                u4(J), Object.assign(U.channels, J);
                for (const tt of Object.values(J)) {
                    const {
                        scale: P
                    } = tt;
                    P != null && !sw(lt.get(P)) && (gp(tt, t), T.add(P))
                }(q != null || K != null) && d.set(k, !0)
            }
        }
    if (T.size) {
        const k = new Map;
        fr(k, g, t, q => T.has(q)), fr(l, g, t, q => T.has(q));
        const U = w4(vf(k, t), m),
            {
                scales: z,
                ...B
            } = cs(U);
        Object.assign(m, U), Object.assign(y, B), Object.assign(y.scales, z)
    }
    let I, F;
    p !== void 0 && (I = {
        x: v ? .domain(),
        y: b ? .domain()
    }, p = L5(p, I), F = R5(v, b, w));
    for (const [k, U] of g) U.values = k.scale(U.channels, y, M);
    const {
        width: R,
        height: S
    } = w;
    Zn(A).attr("class", c).attr("fill", "currentColor").attr("font-family", "system-ui, sans-serif").attr("font-size", 10).attr("text-anchor", "middle").attr("width", R).attr("height", S).attr("viewBox", `0 0 ${R} ${S}`).attr("aria-label", o).attr("aria-description", f).call(k => k.append("style").text(`:where(.${c}) {
  --plot-background: white;
  display: block;
  height: auto;
  height: intrinsic;
  max-width: 100%;
}
:where(.${c} text),
:where(.${c} tspan) {
  white-space: pre;
}`)).call(Tc, e);
    for (const k of s) {
        const {
            channels: U,
            values: z,
            facets: B
        } = g.get(k);
        if (p === void 0 || k.facet === "super") {
            let q = null;
            if (B && (q = B[0], q = k.filter(q, U, z), q.length === 0)) continue;
            const K = k.render(q, y, z, $, M);
            if (K == null) continue;
            A.appendChild(K)
        } else {
            let q;
            for (const K of p) {
                if (!(k.facetAnchor ? .(p, I, K) ? ? !K.empty)) continue;
                let J = null;
                if (B) {
                    const P = d.has(k);
                    if (J = B[P ? K.i : 0], J = k.filter(J, U, z), J.length === 0) continue;
                    !P && J === B[0] && (J = j8(J)), J.fx = K.x, J.fy = K.y, J.fi = K.i
                }
                const tt = k.render(J, y, z, x, M);
                if (tt != null) {
                    (q ? ? = Zn(A).append("g")).append(() => tt).datum(K);
                    for (const P of ["aria-label", "aria-description", "aria-hidden", "transform"]) tt.hasAttribute(P) && (q.attr(P, tt.getAttribute(P)), tt.removeAttribute(P))
                }
            }
            q ? .selectChildren().each(F)
        }
    }
    const L = A7(m, M, t),
        {
            figure: D = r != null || i != null || a != null || L.length > 0
        } = t;
    D && (N = _.createElement("figure"), N.className = `${c}-figure`, N.style.maxWidth = "initial", r != null && N.append(ks(_, r, "h2")), i != null && N.append(ks(_, i, "h3")), N.append(...L, A), a != null && N.append(o4(_, a)), "value" in A && (N.value = A.value, delete A.value)), N.scale = k5(y.scales), N.legend = T7(m, M, t);
    const H = o5();
    return H > 0 && Zn(A).append("text").attr("x", R).attr("y", 20).attr("dy", "-1em").attr("text-anchor", "end").attr("font-family", "initial").text("⚠️").append("title").text(`${H.toLocaleString("en-US")} warning${H===1?"":"s"}. Please check the console.`), N
}

function ks(t, n, e) {
    if (n.ownerDocument) return n;
    const r = t.createElement(e);
    return r.append(n), r
}

function o4(t, n) {
    const e = t.createElement("figcaption");
    return e.append(n), e
}

function Is(t) {
    return t.flat(1 / 0).filter(n => n != null).map(f4)
}

function f4(t) {
    return typeof t.render == "function" ? t : new c4(t)
}
class c4 extends dn {
    constructor(n) {
        if (typeof n != "function") throw new TypeError("invalid mark; missing render function");
        super(), this.render = n
    }
    render() {}
}

function Dc(t, n) {
    for (const e in t) gp(t[e], n);
    return t
}

function gp(t, n) {
    const {
        scale: e,
        transform: r = !0
    } = t;
    if (e == null || !r) return;
    const {
        type: i,
        percent: a,
        interval: o,
        transform: f = a ? c => c == null ? NaN : c * 100 : Eh(o, i)
    } = n[e] ? ? {};
    f != null && (t.value = ht(t.value, f), t.transform = !1)
}

function u4(t) {
    for (const n in t) Vh(n, t[n])
}

function fr(t, n, e, r = W8) {
    for (const {
            channels: i
        } of n.values())
        for (const a in i) {
            const o = i[a],
                {
                    scale: f
                } = o;
            if (f != null && r(f))
                if (f === "projection") {
                    if (!j5(e)) {
                        const c = e.x ? .domain === void 0,
                            s = e.y ? .domain === void 0;
                        if (c || s) {
                            const [u, d] = K5(o);
                            c && To(t, "x", u), s && To(t, "y", d)
                        }
                    }
                } else To(t, f, o)
        }
    return t
}

function To(t, n, e) {
    const r = t.get(n);
    r !== void 0 ? r.push(e) : t.set(n, [e])
}

function s4(t, n) {
    if (t == null) return;
    const {
        x: e,
        y: r
    } = t;
    if (e == null && r == null) return;
    const i = ze(t.data);
    if (i == null) throw new Error("missing facet data");
    const a = {};
    e != null && (a.fx = Ir(i, {
        value: e,
        scale: "fx"
    })), r != null && (a.fy = Ir(i, {
        value: r,
        scale: "fy"
    })), Dc(a, n);
    const o = vc(i, a);
    return {
        channels: a,
        groups: o,
        data: t.data
    }
}

function Ds(t, n, e) {
    if (t.facet === null || t.facet === "super") return;
    const {
        fx: r,
        fy: i
    } = t;
    if (r != null || i != null) {
        const c = ze(t.data ? ? r ? ? i);
        if (c === void 0) throw new Error(`missing facet data in ${t.ariaLabel}`);
        if (c === null) return;
        const s = {};
        return r != null && (s.fx = Ir(c, {
            value: r,
            scale: "fx"
        })), i != null && (s.fy = Ir(c, {
            value: i,
            scale: "fy"
        })), Dc(s, e), {
            channels: s,
            groups: vc(c, s)
        }
    }
    if (n === void 0) return;
    const {
        channels: a,
        groups: o,
        data: f
    } = n;
    if (t.facet !== "auto" || t.data === f) return {
        channels: a,
        groups: o
    };
    f.length > 0 && (o.size > 1 || o.size === 1 && a.fx && a.fy && [...o][0][1].size > 1) && Nr(ze(t.data)) === Nr(f) && On(`Warning: the ${t.ariaLabel} mark appears to use faceted data, but isn’t faceted. The mark data has the same length as the facet data and the mark facet option is "auto", but the mark data and facet data are distinct. If this mark should be faceted, set the mark facet option to true; otherwise, suppress this warning by setting the mark facet option to false.`)
}

function l4(t, n = {}) {
    return We({ ...n,
        x: null,
        y: null
    }, (e, r, i, a, o, f) => f.getMarkState(t))
}

function d4(t) {
    const n = [];
    for (const e of t) {
        let r = e.tip;
        if (r) {
            r === !0 ? r = {} : typeof r == "string" && (r = {
                pointer: r
            });
            let {
                pointer: i,
                preferredAnchor: a
            } = r;
            i = /^x$/i.test(i) ? _3 : /^y$/i.test(i) ? bs : T3, r = i(l4(e, r)), r.title = null, a === void 0 && (r.preferredAnchor = i === bs ? "left" : "bottom");
            const o = J7(e.data, r);
            o.facet = e.facet, o.facetAnchor = e.facetAnchor, n.push(o)
        }
    }
    return n
}

function h4(t, n, e) {
    let {
        projection: r,
        x: i = {},
        y: a = {},
        fx: o = {},
        fy: f = {},
        axis: c,
        grid: s,
        facet: u = {},
        facet: {
            axis: d = c,
            grid: l
        } = u,
        x: {
            axis: h = c,
            grid: p = h === null ? null : s
        } = i,
        y: {
            axis: g = c,
            grid: m = g === null ? null : s
        } = a,
        fx: {
            axis: w = d,
            grid: y = w === null ? null : l
        } = o,
        fy: {
            axis: v = d,
            grid: b = v === null ? null : l
        } = f
    } = e;
    (r || !hf(i) && !Ls("x", t)) && (h = p = null), (r || !hf(a) && !Ls("y", t)) && (g = m = null), n.has("fx") || (w = y = null), n.has("fy") || (v = b = null), h === void 0 && (h = !vi(t, "x")), g === void 0 && (g = !vi(t, "y")), w === void 0 && (w = !vi(t, "fx")), v === void 0 && (v = !vi(t, "fy")), h === !0 && (h = "bottom"), g === !0 && (g = "left"), w === !0 && (w = h === "top" || h === null ? "bottom" : "top"), v === !0 && (v = g === "right" || g === null ? "left" : "right");
    const x = [];
    return wi(x, b, p7, f), yi(x, v, f7, "right", "left", u, f), wi(x, y, m7, o), yi(x, w, c7, "top", "bottom", u, o), wi(x, m, h7, a), yi(x, g, V1, "left", "right", e, a), wi(x, p, g7, i), yi(x, h, G1, "bottom", "top", e, i), x
}

function yi(t, n, e, r, i, a, o) {
    if (!n) return;
    const f = p4(n);
    o = g4(f ? r : n, a, o);
    const {
        line: c
    } = o;
    (e === V1 || e === G1) && c && !kr(c) && t.push(Z7(m4(o))), t.push(e(o)), f && t.push(e({ ...o,
        anchor: i,
        label: null
    }))
}

function wi(t, n, e, r) {
    !n || kr(n) || t.push(e(b4(n, r)))
}

function p4(t) {
    return /^\s*both\s*$/i.test(t)
}

function g4(t, n, {
    line: e = n.line,
    ticks: r,
    tickSize: i,
    tickSpacing: a,
    tickPadding: o,
    tickFormat: f,
    tickRotate: c,
    fontVariant: s,
    ariaLabel: u,
    ariaDescription: d,
    label: l = n.label,
    labelAnchor: h,
    labelArrow: p = n.labelArrow,
    labelOffset: g
}) {
    return {
        anchor: t,
        line: e,
        ticks: r,
        tickSize: i,
        tickSpacing: a,
        tickPadding: o,
        tickFormat: f,
        tickRotate: c,
        fontVariant: s,
        ariaLabel: u,
        ariaDescription: d,
        label: l,
        labelAnchor: h,
        labelArrow: p,
        labelOffset: g
    }
}

function m4(t) {
    const {
        anchor: n,
        line: e
    } = t;
    return {
        anchor: n,
        facetAnchor: n + "-empty",
        stroke: e === !0 ? void 0 : e
    }
}

function b4(t, {
    stroke: n = ka(t) ? t : void 0,
    ticks: e = y4(t) ? t : void 0,
    tickSpacing: r,
    ariaLabel: i,
    ariaDescription: a
}) {
    return {
        stroke: n,
        ticks: e,
        tickSpacing: r,
        ariaLabel: i,
        ariaDescription: a
    }
}

function y4(t) {
    switch (typeof t) {
        case "number":
            return !0;
        case "string":
            return !ka(t)
    }
    return ge(t) || typeof t ? .range == "function"
}

function vi(t, n) {
    const e = `${n}-axis `;
    return t.some(r => r.ariaLabel ? .startsWith(e))
}

function Ls(t, n) {
    for (const e of n)
        for (const r in e.channels) {
            const {
                scale: i
            } = e.channels[r];
            if (i === t || i === "projection") return !0
        }
    return !1
}

function w4(t, n) {
    for (const e in t) {
        const r = t[e],
            i = n[e];
        r.label === void 0 && i && (r.label = i.label)
    }
    return t
}

function v4({
    fx: t,
    fy: n
}, e) {
    const {
        marginTop: r,
        marginRight: i,
        marginBottom: a,
        marginLeft: o,
        width: f,
        height: c
    } = wc(e), s = t && Rs(t), u = n && Rs(n);
    return {
        marginTop: n ? u[0] : r,
        marginRight: t ? f - s[1] : i,
        marginBottom: n ? c - u[1] : a,
        marginLeft: t ? s[0] : o,
        inset: {
            marginTop: e.marginTop,
            marginRight: e.marginRight,
            marginBottom: e.marginBottom,
            marginLeft: e.marginLeft
        },
        width: f,
        height: c
    }
}

function Rs(t) {
    const n = t.domain();
    if (n.length === 0) return [0, t.bandwidth()];
    let e = t(n[0]),
        r = t(n[n.length - 1]);
    return r < e && ([e, r] = [r, e]), [e, r + t.bandwidth()]
}
dn.prototype.plot = function({
    marks: t = [],
    ...n
} = {}) {
    return a4({ ...n,
        marks: [...t, this]
    })
};
const x4 = "VillagesLoc.csv",
    $4 = "eMUP_Survey_Tilagaon_220725.csv",
    M4 = "Expectations.csv",
    T4 = "holdingTax.csv",
    _4 = "text-eng.json",
    S4 = "text-bengali.json";
let Y4 = [{
        name: "Health"
    }, {
        name: "Sanitation"
    }, {
        name: "Skills Training"
    }, {
        name: "Infrastructure"
    }, {
        name: "Social Services"
    }],
    V4 = await Nl(_4),
    G4 = await Nl(S4),
    Lc = await ma(x4, t => {
        if (t.Lat != "") return t.Lat = +t.Lat, t.Long = +t.Long, t
    }),
    mp = await ma(T4, t => {
        if (t["Total Due"]) return t
    });
console.log(999, mp);
let X4 = mp.filter(t => t["Total Due"] == 0).length,
    j4 = {
        8: [0, 0],
        9: [1, 0],
        7: [0, 1],
        3: [1, 1],
        2: [2, 1],
        5: [0, 2],
        4: [1, 2],
        6: [0, 3],
        1: [1, 3]
    },
    Ai = {},
    bp = {};
Lc.forEach(t => {
    let n = t.Ward;
    bp[t.Village] = n, n != "" && (Ai[n] ? Ai[n].push(t) : Ai[n] = [t])
});
let yp = [];
const wp = {};
await ma(M4, t => {
    let n = t.Category;
    wp[t["6. Holding no"]] = n;
    let e = t["7. the village"];
    if (n) {
        let r = n.split(";");
        for (let i of r) i.trim() == "Road" && (i = "Roads"), i.trim() != "None" && yp.push({
            village: e,
            expectation: i.trim(),
            ward: bp[e]
        })
    }
    return t
});
console.log("EXPECTATION DATA ", yp);
let Fs = {},
    A4 = [],
    Qe = await ma($4, t => {
        let n = t["8.1 What is the number of family members?"];
        isNaN(n) ? t["8.1 What is the number of family members?"] = void 0 : t["8.1 What is the number of family members?"] = +t["8.1 What is the number of family members?"], t.Expectations = wp[t["6. Holding no"]], t["12. What is the economic status of the family? "] == "১২. পরিবারের অর্থনৈতিক অবস্থা কি? " && (t["12. What is the economic status of the family? "] = void 0);
        let r = "9. How many unemployed young people in the family?",
            i = "Are there unemployed young people in the family?";
        !isNaN(t[r]) && t[r] != "" && t[r] > 0 ? t[i] = "Yes" : t[i] = "No";
        let a = "38. How many people use smartphones and internet in the family?";
        i = "Are some family member using smartphones and internet?", !isNaN(t[a]) && t[a] != "" && t[a] > 0 ? t[i] = "Yes" : t[i] = "No", isNaN(n) ? t[r] = void 0 : (t[r] = +t[r], t[r] > 15 && (t[r] = void 0));
        let f = t["11. Source of income in the family"].split(",");
        for (let s of f) s && (A4.push({
            incomeSource: s.trim()
        }), Fs[s] = (Fs[s] || 0) + 1);
        let c = t.Date;
        return t.Date = new Date(c), t
    });
Qe.forEach(t => {
    let n = Lc.filter(e => e.Village == t["7. the village"])[0];
    n && (t.Lat = n.Lat, t.Long = n.Long)
});
console.log(Qe);
let Z4 = Qe.length,
    K4 = new Set(Qe.map(t => t["7. the village"])).size,
    Q4 = Ys(Qe.map(t => t["8.1 What is the number of family members?"])).toFixed(2),
    Af = Rr(Qe, t => t["7. the village"]);
for (let [t, n] of Af) {
    let e = Lc.filter(r => r.Village == t)[0];
    e && (e.size = n.length)
}
let C4 = {};
for (let [t, n] of Object.entries(Ai)) C4[t] = n.reduce((e, r) => e + (r.size ? ? 0), 0);
Af = Array.from(Af, ([t, n]) => ({
    village: t,
    Lat: n[0].Lat,
    Long: n[0].Long,
    size: n.length
}));
const E4 = 300 * 1.1,
    N4 = 400 * 1.1,
    J4 = od().scale(14e4).center([91.94856152159014, 24.46138913111082]).translate([E4 / 2, N4 / 2]);

function t9(t) {
    return t != null ? (t * 100).toFixed(1) + "%" : ""
}

function n9(t, n = 18, e = "Times") {
    const i = document.createElement("canvas").getContext("2d");
    if (!i) throw new Error("Unable to create canvas rendering context");
    return i.font = `${n}px ${e}`, i.measureText(t).width
}
const e9 = {
        "RMG & Textile": "Textile"
    },
    r9 = "#2E3191",
    i9 = "#85C3F5",
    a9 = "#F4BE80";
export {
    Sw as $, Na as A, Yh as B, Fn as C, je as D, vw as E, gc as F, Uh as G, zh as H, Zr as I, mh as J, bt as K, Bt as L, ht as M, B8 as N, Nh as O, Cy as P, t6 as Q, Xu as R, Ao as S, ki as T, O4 as U, ge as V, Cf as W, kt as X, pf as Y, _w as Z, so as _, j0 as a, l8 as a$, Rw as a0, V8 as a1, $h as a2, k7 as a3, D3 as a4, C7 as a5, ye as a6, He as a7, dn as a8, dp as a9, a4 as aA, No as aB, J4 as aC, N4 as aD, E4 as aE, Lc as aF, jf as aG, Of as aH, Ge as aI, va as aJ, jp as aK, Rr as aL, bp as aM, _e as aN, Qe as aO, t9 as aP, Pn as aQ, j4 as aR, n9 as aS, Ai as aT, i9 as aU, a9 as aV, C4 as aW, D1 as aX, r9 as aY, e9 as aZ, Xf as a_, hp as aa, St as ab, be as ac, qn as ad, pp as ae, ue as af, V as ag, tc as ah, P4 as ai, It as aj, ec as ak, sc as al, Oa as am, N1 as an, Wo as ao, U4 as ap, lh as aq, Ch as ar, X8 as as, v1 as at, W4 as au, q4 as av, H4 as aw, We as ax, $c as ay, Nl as az, ra as b, mp as b0, z4 as b1, A4 as b2, Fs as b3, V4 as b4, G4 as b5, Y4 as b6, Z4 as b7, K4 as b8, Q4 as b9, X4 as ba, B4 as bb, yp as bc, sa as c, Ep as d, L4 as e, k4 as f, gt as g, Hu as h, I4 as i, F4 as j, R4 as k, D4 as l, Jf as m, Ac as n, Zu as o, Pe as p, Ii as q, mf as r, Zn as s, Aa as t, $e as u, En as v, _c as w, K8 as x, Da as y, Bh as z
};