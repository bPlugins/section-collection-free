import { __ } from "@wordpress/i18n";
import { useState, useEffect, useMemo, useCallback } from "react";
import { FaPlus, FaTimes, FaSearch } from "react-icons/fa";
import { updateData } from "../../utils/functions";
import StaticTag from "./StaticTag";

// 2.0.15: the front end no longer loads the block editor (the editor passes its RichText-based TagBuilder as
// `Tag`); the title was an <h1> (a page should have one) — now <h2>, category titles <h3>, questions <h4>;
// questions open with the keyboard and tell screen readers if they are open; the search box has a label;
// "All", the search placeholder and "Clear search" are translatable.
const ModernFAQSection = ({ attributes, setAttributes, isBackend = false, Tag = StaticTag }) => {
  const TagBuilder = Tag;
  const [ uid ] = useState( () => "bpsc-faq-" + Math.random().toString( 36 ).slice( 2, 8 ) );
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeItem, setActiveItem] = useState(null);

  const { faqData = [], faqHeader = {} } = attributes || {};

  const handleToggle = useCallback((index) => {
    setActiveItem((prev) => (prev === index ? null : index));
  }, []);

  const clearSearch = useCallback(() => setSearchQuery(""), []);
  const filteredData = useMemo(() => {
    const lowerSearch = searchQuery.toLowerCase();
    return faqData
      .filter(
        (cat) => activeCategory === "all" || cat.category === activeCategory
      )
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(lowerSearch) ||
            item.answer.toLowerCase().includes(lowerSearch)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [faqData, activeCategory, searchQuery]);

  useEffect(() => {
    setActiveItem(null);
  }, [activeCategory, searchQuery]);

  return (
    <div className="bpl-sc-mfaq-section">
      <div className="faq-container">
        {/* ===== Header Section ===== */}
        <div className="faq-header">
          <TagBuilder
            tag="h2"
            className="faq-title"
            placeholder={__("title...", "section-collection")}
            isBackend={isBackend}
            value={faqHeader.title}
            onChange={(value) =>
              setAttributes({
                faqHeader: updateData(faqHeader, value, "title"),
              })
            }
          />
          <TagBuilder
            isBackend={isBackend}
            tag="p"
            className="faq-subtitle"
            placeholder={__("sub title...", "section-collection")}
            value={faqHeader.subTitle}
            onChange={(value) =>
              setAttributes({
                faqHeader: updateData(faqHeader, value, "subTitle"),
              })
            }
          />
          {/* ===== Search Bar ===== */}
          <div className="search-container">
            <div className="search-box">
              <FaSearch className="search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                aria-label={__("Search questions", "section-collection")}
                placeholder={__("Search questions...", "section-collection")}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className="clear-search visible"
                  type="button"
                  onClick={clearSearch}
                  title={__("Clear search", "section-collection")}
                  aria-label={__("Clear search", "section-collection")}
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {/* ===== Category Filter ===== */}
          <div className="category-filter">
            <button
              className={`category-btn ${
                activeCategory === "all" ? "active" : ""
              }`}
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              data-category="all"
            >
              {__("All", "section-collection")}
            </button>
            {faqData.map((data) => (
              <button
                key={data.category}
                className={`category-btn ${
                  activeCategory === data.category ? "active" : ""
                }`}
                type="button"
                aria-pressed={activeCategory === data.category}
                onClick={() => setActiveCategory(data.category)}
                data-category={data.category}
              >
                {data.category.charAt(0).toUpperCase() + data.category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* ===== FAQ Content ===== */}
        <div className="faq-content">
          {filteredData.length > 0 ? (
            filteredData.map((category, catIndex) => (
              <div
                className="faq-category"
                key={category.category || catIndex}
                data-category={category.category}
              >
                <TagBuilder
                  tag="h3"
                  className="faq-cat-title"
                  placeholder={__("category name...", "section-collection")}
                  value={category.title}
                  isBackend={isBackend}
                  onChange={(value) =>
                    setAttributes({
                      faqData: updateData(faqData, value, catIndex, "title"),
                    })
                  }
                />

                {category.items.map((item, itemIndex) => {
                  const globalIndex = `${catIndex}-${itemIndex}`;
                  const isActive = activeItem === globalIndex;

                  return (
                    <div
                      className={`faq-item ${isActive ? "active" : ""}`}
                      key={globalIndex}
                    >
                      <div
                        className="faq-question"
                        role="button"
                        tabIndex={0}
                        aria-expanded={isActive}
                        aria-controls={`${ uid }-${ globalIndex }`}
                        onClick={() => handleToggle(globalIndex)}
                        onKeyDown={( e ) => {
                          if ( ( e.key === "Enter" || e.key === " " ) && e.target === e.currentTarget ) {
                            e.preventDefault();
                            handleToggle(globalIndex);
                          }
                        }}
                      >
                        <TagBuilder
                          isBackend={isBackend}
                          tag="h4"
                          className="faq-q-title"
                          placeholder={__("question...", "section-collection")}
                          value={item.question}
                          onChange={(value) =>
                            setAttributes({
                              faqData: updateData(
                                faqData,
                                value,
                                catIndex,
                                "items",
                                itemIndex,
                                "question"
                              ),
                            })
                          }
                        />
                        <span className="faq-icon" aria-hidden="true">
                          <FaPlus className="plus-icon" />
                        </span>
                      </div>

                      <div id={`${ uid }-${ globalIndex }`} className={`faq-answer ${isActive ? "active" : ""}`}>
                        <TagBuilder
                          isBackend={isBackend}
                          tag="p"
                          placeholder={__("answer...", "section-collection")}
                          value={item.answer}
                          onChange={(value) =>
                            setAttributes({
                              faqData: updateData(
                                faqData,
                                value,
                                catIndex,
                                "items",
                                itemIndex,
                                "answer"
                              ),
                            })
                          }
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          ) : (
            <TagBuilder
              isBackend={isBackend}
              tag="p"
              className="no-data-message"
              placeholder={__("No FAQ available", "section-collection")}
              value={faqHeader.noDataMessage}
              onChange={(value) =>
                setAttributes({
                  faqHeader: updateData(faqHeader, value, "noDataMessage"),
                })
              }
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ModernFAQSection;
