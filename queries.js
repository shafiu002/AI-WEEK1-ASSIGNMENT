--TASK 2
Find all books in a specific genre
Find books published after a certain year
Find books by a specific author
Update the price of a specific book
Delete a book by its titleconst { MongoClient } = require('mongodb');




_TASK3
const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

// 🔢 Page number (change this to view different pages)
const page = 1; // Page 1
const pageSize = 5;
const skipCount = (page - 1) * pageSize;

async function run() {
  try {
    await client.connect();
    const db = client.db('bookstore');
    const books = db.collection('books');

    // 🔍 Query: in stock and published after 2010
    const filter = {
      in_stock: true,
      published_year: { $gt: 2010 }
    };

    // 🎯 Projection: only title, author, price
    const projection = {
      title: 1,
      author: 1,
      price: 1,
      _id: 0
    };

    // ⬆️ Sort by price ascending
    const ascending = await books
      .find(filter)
      .project(projection)
      .sort({ price: 1 })
      .skip(skipCount)
      .limit(pageSize)
      .toArray();

    console.log('📈 Price Ascending:', ascending);

    // ⬇️ Sort by price descending
    const descending = await books
      .find(filter)
      .project(projection)
      .sort({ price: -1 })
      .skip(skipCount)
      .limit(pageSize)
      .toArray();

    console.log('📉 Price Descending:', descending);

  } catch (err) {
    console.error('❌ Error:', err




