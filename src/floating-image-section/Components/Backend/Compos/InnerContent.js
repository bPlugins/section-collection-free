import { InnerBlocks } from "@wordpress/block-editor";
const InnerContent = () => {
  return (
    <InnerBlocks
      template={[
        [
          "core/heading",
          {
            content: "bPlugins",
            level: 2,
            style: {
              spacing: { margin: "6px 0 19px 0" },
              typography: {
                fontSize: "72px",
                fontWeight: "900",
              },
              color: { text: "#fff" },
            },
          },
        ],
        [
          "core/paragraph",
          {
            content:
              "",
            style: {
              color: { text: "#fff" },
            },
          },
        ],
      ]}
    />
  );
};

export default InnerContent;
