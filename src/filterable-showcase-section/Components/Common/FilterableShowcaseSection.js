import { useState, useMemo } from "react";
import { updateData } from "../../utils/functions";
import { __ } from "@wordpress/i18n";
import { safeHref } from '../../../utils/security';


// RichTextComponent is passed in by the editor only: importing @wordpress/block-editor here loaded the whole
// block editor on the front end for visitors.
const FilterableShowcaseSection = ({
  attributes,
  setAttributes,
  isBackend = false,
  RichTextComponent = null,
}) => {
  const [search, setSearch] = useState("");
  const [currentFilter, setCurrentFilter] = useState("all");

  const { data = [], sectionHeading, options } = attributes || {};

  // const data = [
  //   {
  //     title: "Portfolio Website",
  //     desc: "Modern personal portfolio with smooth animations and responsive layout.",
  //     category: "web",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-1.webp",
  //   },
  //   {
  //     title: "Mobile App UI",
  //     desc: "Clean mobile UI design focused on user experience and usability.",
  //     category: "app",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-2.webp",
  //   },
  //   {
  //     title: "Landing Page",
  //     desc: "High-converting landing page for startups and digital products.",
  //     category: "web",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-3.webp",
  //   },
  //   {
  //     title: "Dashboard Design",
  //     desc: "Analytics dashboard with modern charts and clean data display.",
  //     category: "design",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-4.webp",
  //   },
  //   {
  //     title: "Ecommerce UI",
  //     desc: "Elegant product showcase with modern shopping experience.",
  //     category: "design",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-5.webp",
  //   },
  //   {
  //     title: "Chat App",
  //     desc: "Real-time messaging app with smooth and fast interactions.",
  //     category: "app",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-6.webp",
  //   },
  //   {
  //     title: "Admin Panel",
  //     desc: "Powerful dashboard for managing users, content, and analytics.",
  //     category: "web",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-7.webp",
  //   },
  //   {
  //     title: "Brand Design",
  //     desc: "Creative branding system with logo and identity design.",
  //     category: "design",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-8.webp",
  //   },
  //   {
  //     title: "Fitness App",
  //     desc: "Health tracking app with progress insights and modern UI.",
  //     category: "app",
  //     img: "bpsc-asset:images/defaults/picsum-400-300-9.webp",
  //   },
  // ];

  // ✅ Dynamic categories
  const categories = useMemo(() => {
    const unique = new Set(data.map((item) => item.category));
    return ["all", ...unique];
  }, [data]);

  // ✅ Category count
  // const categoryCount = (cat) => {
  //   if (cat === "all") return data.length;
  //   return data.filter((item) => item.category === cat).length;
  // };

  // ✅ Filtering logic (title + tags)
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      const matchCategory =
        currentFilter === "all" || item.category === currentFilter;

      const query = search.toLowerCase();

      // search the description too, not only the title
      const matchTitle = [item.title, item.description].join(" ").toLowerCase().includes(query);

      // const matchTags = item.tags.some((tag) =>
      //   tag.toLowerCase().includes(query),
      // );

      return matchCategory && matchTitle;
    });
  }, [search, currentFilter, data]);

  return (
    <div className="bpl-fss">
      <section className="section">
        {/* Header */}
        {sectionHeading?.status && (
          <div className="section-header">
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
                  dangerouslySetInnerHTML={{ __html: sectionHeading?.title }}
                />
                <p
                  dangerouslySetInnerHTML={{
                    __html: sectionHeading?.description,
                  }}
                />
              </>
            )}
          </div>
        )}

        {/* Controls */}
        <div className="controls">
          <input
            type="text"
            placeholder={__("Search projects...", "section-collection")}
            aria-label={__("Search projects", "section-collection")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="filters">
            {categories.map((cat) => (
              <button
                type="button"
                aria-pressed={currentFilter === cat}
                key={cat}
                className={`filter-btn ${
                  currentFilter === cat ? "active" : ""
                }`}
                onClick={() => setCurrentFilter(cat)}
              >
                {cat === "all" ? __("All", "section-collection") : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid">
          {filteredData.length > 0 ? (
            filteredData.map((item, index) => (
              <div className="card" key={index}>
                <div className="img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />

                  <div className="overlay">
                    <a
                      href={ safeHref( item?.btn?.link || "#" ) }
                      target={options?.isNewTab ? "_blank" : "_self"}
                      className="overlayBtn"
                      rel={
                        options?.isNewTab ? "noopener noreferrer" : undefined
                      }
                    >
                      {item?.btn?.text || __("View", "section-collection")}
                    </a>
                  </div>
                </div>

                <div className="card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="empty">
              <p>{__("No projects found.", "section-collection")}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default FilterableShowcaseSection;
