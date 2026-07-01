export const groupBy = (items, key) =>
  items.reduce((groups, item) => {
    const value = item[key] || 'Other';
    groups[value] = [...(groups[value] || []), item];
    return groups;
  }, {});
