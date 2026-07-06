class APIFeatures {
  constructor(query, queryString, searchField = 'name') {
    this.query = query;
    this.queryString = queryString || {};
    this.searchField = searchField;
  }

  search() {
    const search = this.queryString.search;
    if (search) {
      this.query = this.query.find({
        [this.searchField]: { $regex: search, $options: 'i' },
      });
    }
    return this;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excludedFields = ['page', 'limit', 'search'];
    excludedFields.forEach((field) => delete queryObj[field]);

    if (Object.keys(queryObj).length === 0) {
      return this;
    }

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, (match) => `$${match}`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  paginate() {
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 10;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);
    return this;
  }
}

module.exports = APIFeatures;
