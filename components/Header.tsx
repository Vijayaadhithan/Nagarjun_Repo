"use client";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, ChevronDown, ArrowRight } from "lucide-react";
import {
  brand,
  slugs,
  name,
  nav,
  labels,
  local,
  contactPath,
} from "@/lib/content";
export function Logo({ ta }: { ta: boolean }) {
  return (
    <a href={local(ta)} className="brand" aria-label={brand}>
      <img src="/mark.svg" alt="" width="51" height="54" />
      <span>
        {brand}
        <small>Valuers · Consultants · Engineers</small>
      </span>
    </a>
  );
}
export function Header({ ta, path }: { ta: boolean; path: string }) {
  const [open, menu] = useState(false),
    [show, list] = useState(false);
  useEffect(() => {
    document.documentElement.lang = ta ? "ta" : "en";
    function close() {
      menu(false);
      list(false);
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    function away(e: Event) {
      if (!(e.target as Element).closest("header")) close();
    }
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
    };
  }, [ta]);
  return (
    <header>
      <div className="wrap top">
        <Logo ta={ta} />
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label={ta ? "வழிசெலுத்தல்" : "Main navigation"}
        >
          {nav.map((p, i) => (
            <div
              key={p}
              className={
                "navitem " +
                (path === p ||
                (i === 2 && slugs.includes(path)) ||
                (i === 4 && path.startsWith("2026/"))
                  ? "active"
                  : "")
              }
            >
              <a href={local(ta, p)}>{labels(ta)[i]}</a>
              {i === 2 && (
                <>
                  <button
                    className="caret"
                    aria-label={ta ? "சேவைகள்" : "Service menu"}
                    aria-expanded={show}
                    onClick={() => list(!show)}
                  >
                    <ChevronDown size={15} />
                  </button>
                  {show && (
                    <div className="drop">
                      {slugs.map((s, i) => (
                        <a href={local(ta, s)} key={s}>
                          {name(i, ta)}
                          <ArrowUpRight size={15} />
                        </a>
                      ))}
                      <a href={local(ta, "services") + "#finder"}>
                        {ta ? "சேவையைக் கண்டறிய" : "Find the right service"}{" "}
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
          <a className="btn mobileBook" href={contactPath(ta)}>
            {ta ? "ஆலோசனை பெற" : "Book Consultation"} <ArrowUpRight />
          </a>
        </nav>
        <div className="actions">
          <a
            className="language"
            lang={ta ? "en" : "ta"}
            href={local(!ta, path)}
          >
            {ta ? "EN" : "தமிழ்"}
          </a>
          <a className="btn book" href={contactPath(ta)}>
            {ta ? "ஆலோசனை பெற" : "Book Consultation"}
            <ArrowUpRight />
          </a>
          <button
            className="toggle"
            aria-controls="navigation"
            aria-label={ta ? "பட்டி" : "Menu"}
            aria-expanded={open}
            onClick={() => {
              menu(!open);
              list(false);
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
