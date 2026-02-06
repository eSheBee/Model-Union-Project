import {
    b as N,
    h,
    a as m,
    E as x,
    r as R,
    H as q,
    o as D,
    s as F,
    p as k,
    q as L,
    e as y,
    u as B,
    U as C,
    v as H,
    w as O,
    x as U,
    g as Y,
    y as w,
    z,
    A as M,
    B as P,
    S as Z
} from "./DnOxDIuk.js";

function G(s, f, c = !1) {
    h && m();
    var i = s,
        e = null,
        a = null,
        r = C,
        g = c ? x : 0,
        u = !1;
    const S = (l, t = !0) => {
        u = !0, v(t, l)
    };
    var n = null;

    function o() {
        n !== null && (n.lastChild.remove(), i.before(n), n = null);
        var l = r ? e : a,
            t = r ? a : e;
        l && O(l), t && U(t, () => {
            r ? a = null : e = null
        })
    }
    const v = (l, t) => {
        if (r === (r = l)) return;
        let b = !1;
        if (h) {
            const I = R(i) === q;
            !!r === I && (i = D(), F(i), k(!1), b = !0)
        }
        var p = H(),
            d = i;
        if (p && (n = document.createDocumentFragment(), n.append(d = L())), r ? e ? ? = t && y(() => t(d)) : a ? ? = t && y(() => t(d)), p) {
            var _ = B,
                T = r ? e : a,
                E = r ? a : e;
            T && _.skipped_effects.delete(T), E && _.skipped_effects.add(E), _.add_callback(o)
        } else o();
        b && k(!0)
    };
    N(() => {
        u = !1, f(S), u || v(null, null)
    }, g), h && (i = Y)
}

function A(s, f) {
    return s === f || s ? .[Z] === f
}

function J(s = {}, f, c, i) {
    return w(() => {
        var e, a;
        return z(() => {
            e = a, a = [], M(() => {
                s !== c(...a) && (f(s, ...a), e && A(c(...e), s) && f(null, ...e))
            })
        }), () => {
            P(() => {
                a && A(c(...a), s) && f(null, ...a)
            })
        }
    }), s
}
export {
    J as b, G as i
};