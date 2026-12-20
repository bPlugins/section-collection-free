import { InnerBlocks } from "@wordpress/block-editor";
const InnerContent = () => {
  return (
    <InnerBlocks
      template={[
        [
          "core/heading",
          {
            content: "Photo Showcase",
            level: 2,
            style: {
              spacing: { margin: "6px 0 19px 0" },
              typography: {
                fontSize: "22px",
                fontWeight: "900",
              },
              color: { text: "#000" },
            },
          },
        ],
        [
          "core/paragraph",
          {
            content:
              "Show your photos in clean, fast galleries on any post or page, with full control over layout, spacing and captions. Works with the block editor and popular page builders.",
            style: {
              spacing: { margin: "12px 0" },
              typography: { fontSize: "16px", lineHeight: "1.55" },
              color: { text: "#333" },
            },
          },
        ],
        [
          "core/paragraph",
          {
            content:
              "› Grid, masonry and slider layouts <br>› Lightbox with captions and keyboard support <br>› Lazy loading for faster pages",
            style: {
              spacing: { margin: "12px 0" },
              typography: { fontSize: "16px", lineHeight: "1.55" },
              color: { text: "#333" },
            },
          },
        ],
      ]}
    />
  );
};

export default InnerContent;
