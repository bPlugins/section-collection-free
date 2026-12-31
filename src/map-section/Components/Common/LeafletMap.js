import { useEffect, useRef } from "react";
import { tileProviders } from "../../utils/options";
import { cleanHtml } from '../../../utils/security';

const makePinIcon = (color = "#4f46e5") => {
  const svg = `
		<svg xmlns="http://www.w3.org/2000/svg" width="36" height="46" viewBox="0 0 36 46">
			<defs>
				<filter id="s" x="-50%" y="-30%" width="200%" height="160%">
					<feDropShadow dx="0" dy="2" stdDeviation="2" flood-opacity="0.35"/>
				</filter>
			</defs>
			<path filter="url(#s)" fill="${color}" d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 28 18 28s18-14.5 18-28C36 8.06 27.94 0 18 0z"/>
			<circle cx="18" cy="18" r="6.5" fill="#ffffff"/>
		</svg>
	`.trim();
  return (
    "data:image/svg+xml;base64," +
    (typeof btoa !== "undefined"
      ? btoa(svg)
      : Buffer.from(svg).toString("base64"))
  );
};

const LeafletMap = ({ map, marker, blockId, isEditor = false }) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);

  const provider =
    tileProviders[map?.tileProvider] || tileProviders.osm;
  const zoom = map?.zoom || 14;

  const lat = parseFloat(marker?.lat);
  const lng = parseFloat(marker?.lng);
  const isValid = !isNaN(lat) && !isNaN(lng);
  const center = isValid ? [lat, lng] : [40.7589, -73.9851];

  useEffect(() => {
    if (typeof window === "undefined" || !window.L || !containerRef.current) {
      return;
    }
    const L = window.L;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    // In editor: dragging/scroll/zoom forced off so the canvas doesn't fight with WP editor
    const mapInstance = L.map(containerRef.current, {
      center,
      zoom,
      scrollWheelZoom: isEditor ? false : !!map?.scrollWheelZoom,
      dragging: isEditor ? false : map?.dragging !== false,
      doubleClickZoom: isEditor ? false : map?.doubleClickZoom !== false,
      zoomControl: isEditor ? false : !!map?.showZoomControl,
      attributionControl: !!map?.showAttribution,
      tap: !isEditor,
    });

    L.tileLayer(provider.url, {
      attribution: provider.attribution,
      maxZoom: provider.maxZoom || 19,
      subdomains: provider.subdomains || "abc",
      // Tile servers such as OpenStreetMap refuse requests without a Referer (403 "Access blocked").
      // Themes or sites that set Referrer-Policy: no-referrer / same-origin stop the browser sending it,
      // so ask for the site origin to be sent with tile requests.
      referrerPolicy: "strict-origin-when-cross-origin",
    }).addTo(mapInstance);

    if (isValid) {
      const icon = L.icon({
        iconUrl: makePinIcon(marker?.color || "#4f46e5"),
        iconSize: [36, 46],
        iconAnchor: [18, 46],
        popupAnchor: [0, -42],
      });
      const mk = L.marker([lat, lng], { icon }).addTo(mapInstance);
      const popupHtml = `
				${marker?.title ? `<div class="bpscMsPopupTitle">${cleanHtml(marker.title)}</div>` : ""}
				${
          marker?.description
            ? `<div class="bpscMsPopupDesc">${cleanHtml(marker.description)}</div>`
            : ""
        }
			`.trim();
      if (popupHtml) {
        mk.bindPopup(popupHtml);
      }
    }

    mapRef.current = mapInstance;

    // Initial size fix, plus a guarded ResizeObserver: the WP editor iframe
    // settles its layout asynchronously, so recompute Leaflet's size when the
    // container actually reaches/changes its real dimensions. Guard (<2px) +
    // rAF defer keep invalidateSize() from re-triggering the observer.
    setTimeout(() => {
      if (mapRef.current) {
        mapRef.current.invalidateSize();
      }
    }, 100);

    let resizeObserver = null;
    let rafId = null;
    let lastW = 0;
    let lastH = 0;
    if (typeof ResizeObserver !== "undefined" && containerRef.current) {
      resizeObserver = new ResizeObserver((entries) => {
        const rect = entries[0]?.contentRect;
        if (!rect) {
          return;
        }
        const w = Math.round(rect.width);
        const h = Math.round(rect.height);
        if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 2) {
          return;
        }
        lastW = w;
        lastH = h;
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
        rafId = requestAnimationFrame(() => {
          rafId = null;
          if (mapRef.current) {
            mapRef.current.invalidateSize();
          }
        });
      });
      resizeObserver.observe(containerRef.current);
    }

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [
    map?.tileProvider,
    map?.zoom,
    map?.scrollWheelZoom,
    map?.dragging,
    map?.doubleClickZoom,
    map?.showZoomControl,
    map?.showAttribution,
    marker?.lat,
    marker?.lng,
    marker?.title,
    marker?.description,
    marker?.color,
    isEditor,
  ]);

  const mapElId = `${blockId || "bpscMs"}-mapEl`;
  return <div className="bpscMsMapEl" ref={containerRef} id={mapElId}></div>;
};

export default LeafletMap;
