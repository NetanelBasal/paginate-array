function positiveInteger(value, name) {
  const number = typeof value === 'string' ? Number(value) : value;
  if (!Number.isInteger(number) || number < 1) {
    throw new TypeError(name + ' must be a positive integer');
  }
  return number;
}

export default (collection, page = 1, numItems = 10) => {
  if( !Array.isArray(collection) ) {
    throw `Expect array and got ${typeof collection}`;
  }
  const currentPage = positiveInteger(page, 'page');
  const perPage = positiveInteger(numItems, 'numItems');
  const offset = (currentPage - 1) * perPage;
  const paginatedItems = collection.slice(offset, offset + perPage);

  return {
    currentPage,
    perPage,
    total: collection.length,
    totalPages: Math.ceil(collection.length / perPage),
    data: paginatedItems
  };
}
