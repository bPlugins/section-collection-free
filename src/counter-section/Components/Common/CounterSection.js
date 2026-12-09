import React, { useEffect, useRef, useCallback } from "react";
import { safeIcon } from '../../../utils/security';

// 2.0.15: decimals were dropped (4.8 counted to 4) — they are kept now; new options: thousands separators
// (12,500) and "count only once" (it restarted every time the section scrolled back into view); counting eases out
// instead of a flat speed; screen
// readers heard every step of the count — they now hear only the final value; visitors who prefer reduced motion
// see the final numbers straight away; a card without an icon no longer shows an empty circle.

const parseTarget = ( raw ) => {
  const n = parseFloat( String( raw ?? 0 ).replace( /,/g, "" ) );
  if ( ! isFinite( n ) || n < 0 ) return { end: 0, decimals: 0 };
  const dec = String( raw ).split( "." )[ 1 ];
  return { end: n, decimals: dec ? Math.min( dec.replace( /\D.*$/, "" ).length, 3 ) : 0 };
};

const format = ( value, decimals, separator ) => {
  const fixed = value.toFixed( decimals );
  if ( ! separator ) return fixed;
  const [ int, frac ] = fixed.split( "." );
  return int.replace( /\B(?=(\d{3})+(?!\d))/g, "," ) + ( frac ? "." + frac : "" );
};

const CounterSection = ({ attributes }) => {
  const { counterData = [], options } = attributes || {};
  const { animationDuration = 1000, separator = false, once = false } = options || {};
  const counterRef = useRef(null);
  const rafsRef = useRef(new Set());
  const observerRef = useRef(null);
  const doneRef = useRef(false);

  const reduce = () => "undefined" !== typeof window && window.matchMedia?.( "(prefers-reduced-motion: reduce)" ).matches;

  const clearAllRafs = useCallback(() => {
    rafsRef.current.forEach((id) => cancelAnimationFrame(id));
    rafsRef.current.clear();
  }, []);

  const write = ( el, v ) => {
    const { decimals } = parseTarget( el.dataset.count );
    el.textContent = `${ el.dataset.prefix || "" }${ format( v, decimals, separator ) }${ el.dataset.suffix || "" }`;
  };

  const showFinal = useCallback(() => {
    counterRef.current?.querySelectorAll(".count").forEach( ( el ) => write( el, parseTarget( el.dataset.count ).end ) );
  }, [ separator ]);

  const resetDisplayedValues = useCallback(() => {
    counterRef.current?.querySelectorAll(".count").forEach( ( el ) => write( el, 0 ) );
  }, [ separator ]);

  const animateElement = useCallback(
    (el) => {
      const { end } = parseTarget( el.dataset.count );
      const duration = parseInt(el.dataset.duration, 10) || animationDuration;
      write( el, 0 );
      if ( end === 0 ) return;
      let startTime = null;
      const step = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min( ( timestamp - startTime ) / duration, 1 );
        const eased = 1 - Math.pow( 1 - progress, 3 );
        write( el, progress < 1 ? end * eased : end );
        if (progress < 1) rafsRef.current.add( requestAnimationFrame(step) );
      };
      rafsRef.current.add( requestAnimationFrame(step) );
    },
    [animationDuration, separator]
  );

  const startAnimation = useCallback(() => {
    const root = counterRef.current;
    if ( ! root || root.classList.contains("active") ) return;
    root.classList.add("active");
    if ( reduce() ) return showFinal();
    root.querySelectorAll(".count").forEach((el) => animateElement(el));
    doneRef.current = true;
  }, [animateElement, showFinal]);

  useEffect(() => {
    const el = counterRef.current;
    if (!el) return;
    observerRef.current?.disconnect();
    clearAllRafs();
    el.classList.remove("active");
    doneRef.current = false;
    resetDisplayedValues();

    if ( "undefined" === typeof IntersectionObserver ) {
      showFinal();
      return undefined;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          startAnimation();
        } else if ( ! ( once && doneRef.current ) ) {
          clearAllRafs();
          el.classList.remove("active");
          resetDisplayedValues();
        }
      },
      { threshold: 0.2 }
    );
    observerRef.current = obs;
    obs.observe(el);

    return () => {
      observerRef.current?.disconnect();
      clearAllRafs();
    };
  }, [ counterData, once, clearAllRafs, resetDisplayedValues, startAnimation, showFinal ]);

  return (
    <section className="bpl-sc-cs">
      <div className="counter" ref={counterRef}>
        {Array.isArray(counterData) &&
          counterData.map((item, index) => {
            const key = item?.id ?? item?.label ?? index;
            const { end, decimals } = parseTarget( item?.count );
            const final = `${ item?.prefix ?? "" }${ format( end, decimals, separator ) }${ item?.suffix ?? "" }`;
            return (
              <div className="list-item" key={key}>
                {item?.icon && (
                  <span
                    className="svg-icon"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: safeIcon( item.icon ) }}
                  />
                )}
                <h2 className="bpsc-cs-value">
                  <span
                    className="count"
                    aria-hidden="true"
                    data-count={item?.count ?? 0}
                    data-prefix={item?.prefix ?? ""}
                    data-suffix={item?.suffix ?? ""}
                    data-duration={item?.duration ?? animationDuration}
                  >
                    {final}
                  </span>
                  <span className="bpsc-cs-sr">{final}</span>
                </h2>
                <p className="bpsc-cs-label">{item?.label ?? ""}</p>
              </div>
            );
          })}
      </div>
    </section>
  );
};

export default CounterSection;
