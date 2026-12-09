import { useState, useMemo, useId } from "react";
import { __ } from "@wordpress/i18n";

/*
 * Multi Tab Timeline — milestones grouped in tabs, with an "All" tab that merges every tab by date.
 *
 * 2.0.15 fixes: the tabs were plain <div>s (keyboard users could not reach them) and are now real tab buttons;
 * the heading was an <h1> (a page should have one, the page title); the tab icons were Font Awesome classes
 * but Font Awesome is never loaded, so they were empty boxes — removed; "All" and the empty message are
 * translatable; dates that do not start with a number ("Spring 2021") no longer scramble the "All" order.
 */

// first number in the date ("2019", "Spring 2021", "03/2020" → 2019, 2021, 3); no number → keep at the end
const dateKey = (v) => {
  const m = String(v ?? "").match(/\d+/);
  return m ? parseInt(m[0], 10) : Number.MAX_SAFE_INTEGER;
};

export default function MultiTabTimelineSection({ attributes }) {
  const { data = [], sectionHeader } = attributes;
  const [activeTab, setActiveTab] = useState(0);
  const uid = useId().replace(/:/g, "");

  const allCards = useMemo(() => {
    const cards = [];
    data.forEach((tab) => {
      (tab?.cards || []).forEach((card) => cards.push({ ...card, tabName: tab.tabName }));
    });
    // stable sort: equal dates keep their tab order
    return cards
      .map((c, i) => ({ c, i }))
      .sort((a, b) => dateKey(a.c.year) - dateKey(b.c.year) || a.i - b.i)
      .map(({ c }) => c);
  }, [data]);

  const tabs = [{ tabName: __("All", "section-collection") }, ...data];
  const cardsToRender = activeTab === 0 ? allCards : data[activeTab - 1]?.cards || [];

  const onKeyDown = (e) => {
    const n = tabs.length;
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (activeTab + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (activeTab - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveTab(next);
    e.currentTarget.parentElement?.children[next]?.focus();
  };

  return (
    <section className="multi-tab-timeline">
      <div className="container">
        {sectionHeader?.status && (
          <header>
            <h2>{sectionHeader.title}</h2>
            <p className="subtitle">{sectionHeader.description}</p>
          </header>
        )}

        <div className="tabs-container" role="tablist">
          {tabs.map((tab, i) => (
            <button
              type="button"
              key={i}
              role="tab"
              id={`mtt-${uid}-tab-${i}`}
              aria-selected={activeTab === i}
              aria-controls={`mtt-${uid}-panel`}
              tabIndex={activeTab === i ? 0 : -1}
              className={`tab ${i === 0 ? "all-tab" : ""} ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
              onKeyDown={onKeyDown}
            >
              {tab.tabName}
            </button>
          ))}
        </div>

        <div
          className="timeline"
          role="tabpanel"
          id={`mtt-${uid}-panel`}
          aria-labelledby={`mtt-${uid}-tab-${activeTab}`}
          key={activeTab}
        >
          {cardsToRender.length === 0 ? (
            <div className="empty-state">
              <h3>{__("No milestones yet", "section-collection")}</h3>
            </div>
          ) : (
            cardsToRender.map((card, index) => (
              <div
                key={index}
                className="timeline-item"
                style={{ animationDelay: `${Math.min(index, 8) * 0.08}s` }}
              >
                <div className="timeline-content">
                  <div className="timeline-meta">
                    <span className="year">{card.year}</span>
                    {card.tabName && <span className="tab-badge">{card.tabName}</span>}
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
