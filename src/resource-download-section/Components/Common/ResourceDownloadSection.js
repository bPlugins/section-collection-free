import { useState, useMemo } from "react";
import { updateData } from "../../utils/functions";
import { __ } from "@wordpress/i18n";
import { safeHref, safeIcon } from '../../../utils/security';
import { clean } from "../../../utils/RichTextLite";

// RichTextComponent is passed in by the editor only: importing @wordpress/block-editor here loaded the whole
// block editor on the front end (extra JS, a 401 users/me call and a script error for visitors).
const ResourceDownloadSection = ({attributes, setAttributes, isBackend = false, RichTextComponent = null}) => {
  const [search, setSearch] = useState("");
  const [current, setCurrent] = useState("all");
  const { resourcesData, sectionHeading, tagText } = attributes;
  const categories = useMemo(() => {
    const cats = resourcesData.map((r) => r.category);
    return ["all", ...new Set(cats)];
  }, [resourcesData]);
  

  const filtered = resourcesData.filter(
    (r) =>
      (current === "all" || r.category === current) &&
      [r.title, r.description, r.type].join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  

  return (
    <div className="bpl-sc-resource-download">
      <section className="section">
        {sectionHeading?.status && (
          <div className="header">
            {isBackend && RichTextComponent ? (
              <>
                <RichTextComponent
                  tagName="h2"
                  value={sectionHeading?.title}
                  onChange={(value) =>
                    setAttributes({
                      sectionHeading: updateData(
                        sectionHeading,
                        value,
                        "title",
                      ),
                    })
                  }
                  placeholder={__("title...", "section-collection")}
                />
                <RichTextComponent
                  tagName="p"
                  value={sectionHeading?.description}
                  onChange={(value) =>
                    setAttributes({
                      sectionHeading: updateData(
                        sectionHeading,
                        value,
                        "description",
                      ),
                    })
                  }
                  placeholder={__("description...", "section-collection")}
                />
              </>
            ) : (
              <>
                <h2
                  dangerouslySetInnerHTML={{ __html: clean( sectionHeading?.title ) }}
                />
                <p
                  dangerouslySetInnerHTML={{
                    __html: clean( sectionHeading?.description ),
                  }}
                />
              </>
            )}
          </div>
        )}

        <div className="search-box">
          <input
            type="text"
            placeholder={__("Search resources...", "section-collection")}
            aria-label={__("Search resources", "section-collection")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="tabs">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat}
              className={`tab ${current === cat ? "active" : ""}`}
              aria-pressed={current === cat}
              onClick={() => setCurrent(cat)}
            >
              {cat === "all"
                ? __("All", "section-collection")
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid">
          {filtered.length === 0 ? (
            <div className="empty">{__("No resources found", "section-collection")}</div>
          ) : (
            filtered.map((item, index) => (
              <div className="card" key={index}>
                {item.featured && <div className="ribbon">{tagText}</div>}

                <div
                  className="icon"
                  dangerouslySetInnerHTML={{ __html: safeIcon( item.icon )}}
                />

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="meta">
                  <span>{item.type}</span>
                  <span>{item.size}</span>
                </div>

                <a
                  className="btn"
                  href={ safeHref( item.file ) }
                  target="_blank"
                  download
                  rel="noreferrer"
                  // onClick={() => handleDownload(item.file)}
                >
                  {__("Download", "section-collection")}
                </a>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default ResourceDownloadSection;
