// import { defineAsyncComponent } from 'vue';

import list from "lite/assets/js/lite-blocks";

const BLOCK_LIST = {
  ...list,
  // Plop: block-list - add block
  /* blockExample: defineAsyncComponent(() =>
		import('~/components/BlockList/blocks/BlockListExample.vue')
	), */
};

export const getBlockNameFromAlias = (alias) => {
  const toPascalCase = (str) =>
    (str.match(/[a-zA-Z0-9]+/g) || [])
      .map((w) => `${w.charAt(0).toUpperCase()}${w.slice(1)}`)
      .join("");
  return `${toPascalCase(alias)}`;
};
export const getBlockList = () =>
  Object.entries(BLOCK_LIST).reduce(
    (acc, [alias, component]) => ({
      ...acc,

      [getBlockNameFromAlias(alias)]: component,
    }),
    {}
  );
