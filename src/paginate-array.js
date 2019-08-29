const CURRENT_PAGE = 1;
const PER_PAGE = 10;

export default (collection, page = CURRENT_PAGE, numItems = PER_PAGE) => {
  if( !Array.isArray(collection) ) {
    throw `Expect array and got ${typeof collection}`;
  }
  const currentPage = parseInt(page) || CURRENT_PAGE;
  const perPage = parseInt(numItems) || PER_PAGE;
  const offset = (page - 1) * perPage;
  const paginatedItems = collection.slice(offset, offset + perPage);

  return {
    currentPage,
    perPage,
    total: collection.length,
    totalPages: Math.ceil(collection.length / perPage),
    data: paginatedItems
  };
}
