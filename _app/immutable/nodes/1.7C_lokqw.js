import "../chunks/NZTpNUN0.js";
import "../chunks/BkLA6Fl8.js";
import {
    D as b,
    F as k,
    G as i,
    A as x,
    I as l,
    J as $,
    K as v,
    L as y,
    M as A,
    N as C,
    C as D,
    l as E,
    O as F,
    m as G,
    P as I,
    Q as u,
    R as m,
    T as J
} from "../chunks/DnOxDIuk.js";
import {
    s as g
} from "../chunks/3NpDqyyu.js";
import {
    s as K,
    p as _
} from "../chunks/k1GtmRPA.js";

function L(a = !1) {
    const e = b,
        t = e.l.u;
    if (!t) return;
    let r = () => y(e.s);
    if (a) {
        let o = 0,
            s = {};
        const f = A(() => {
            let c = !1;
            const p = e.s;
            for (const n in p) p[n] !== s[n] && (s[n] = p[n], c = !0);
            return c && o++, o
        });
        r = () => v(f)
    }
    t.b.length && k(() => {
        h(e, r), l(t.b)
    }), i(() => {
        const o = x(() => t.m.map($));
        return () => {
            for (const s of o) typeof s == "function" && s()
        }
    }), t.a.length && i(() => {
        h(e, r), l(t.a)
    })
}

function h(a, e) {
    if (a.l.s)
        for (const t of a.l.s) v(t);
    e()
}
const M = {
    get error() {
        return _.error
    },
    get status() {
        return _.status
    }
};
K.updated.check;
const d = M;
var N = D("<h1> </h1> <p> </p>", 1);

function j(a, e) {
    C(e, !1), L();
    var t = N(),
        r = E(t),
        o = u(r, !0);
    m(r);
    var s = J(r, 2),
        f = u(s, !0);
    m(s), F(() => {
        g(o, d.status), g(f, d.error ? .message)
    }), G(a, t), I()
}
export {
    j as component
};