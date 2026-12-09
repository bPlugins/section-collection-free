import { produce } from "immer";

export const updateData = (attr, value, ...props) => {
  if (props.length === 0) {
    return value;
  }
  const [currentProp, ...remainingProps] = props;
  if (remainingProps.length === 0) {
    return produce(attr, (draft) => {
      draft[currentProp] = value;
    });
  }
  return produce(attr, (draft) => {
    if (!Object.prototype.hasOwnProperty.call(draft, currentProp)) {
      draft[currentProp] = {};
    }
    draft[currentProp] = updateData(
      draft[currentProp],
      value,
      ...remainingProps,
    );
  });
};

/**
 * Higher-Order Function to create an onChange handler that caps '%' values at 100
 * and handles nested attribute updates via updateData.
 * @param {function} setAttributes The block's setAttributes function.
 * @param {string} attributeKey The key on the 'items' object to update (e.g., 'height', 'navigation').
 * @param {object} items The current value of the block's 'items' attribute.
 * @param {Array<string>} [path=[]] Optional array representing the nested path (e.g., ['size', 'desktop']).
 * @returns {function} The validated onChange handler for the UnitControl.
 */
export const limitPercentageTo100 =
  (setAttributes, attributeKey, items, path = []) =>
  (val) => {
    // --- 1. Validation Logic ---
    const unitMatch = val.match(/([0-9.]+)(px|%|em|rem|vw|vh)/);
    let finalValue = val;

    if (unitMatch) {
      const numericValue = parseFloat(unitMatch[1]);
      const unit = unitMatch[2];

      // Cap the value at 100% and floor at 0% only if the unit is percentage.
      if (unit === "%") {
        if (numericValue > 100) {
          finalValue = "100%";
        } else if (numericValue < 0) {
          finalValue = "0%";
        }
      }
    }

    // --- 2. Update Logic ---
    // This spreads the arguments: [items, finalValue, attributeKey, ...path]
    const updateArgs = [items, finalValue, attributeKey, ...path];

    // Call setAttributes with the validated/capped value
    setAttributes({
      items: updateData(...updateArgs),
    });
  };


