import type { Preview } from "@storybook/react-vite";

import "../src/theme/theme.css";

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ["Welcome", "Components"],
      },
    },
    controls: {
      expanded: true,
    },
  },
};

export default preview;
