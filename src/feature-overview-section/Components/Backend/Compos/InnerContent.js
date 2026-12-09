import { InnerBlocks } from "@wordpress/block-editor";
const InnerContent = () => {
  return (
    <InnerBlocks
      template={[
        [
          "core/heading",
          {
            content: "3D Viewer",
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
              "Display interactive 3D models in posts, pages, or WooCommerce with full control over lighting, rotation, and layout. Supports major 3D formats, popular page builders, and Gutenberg blocks.",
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
              "› Supports GLB, GLTF, OBJ, and STL 3D files <br>› WooCommerce-ready for 3D product previews <br>› Work with external model URLs (Amazon S3, Google Drive, etc.)",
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
