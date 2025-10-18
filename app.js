const { MongoClient } = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    const db = client.db('bookstore');
    const books = db.collection('books');

    // 🔍 QUERY: Find all books in stock
    const inStockBooks = await books.find({ in_stock: true }).toArray();
    console.log('📚 Books in stock:', inStockBooks);

    // ✏️ UPDATE: Change price of a specific book
    const updateResult = await books.updateOne(
      { title: 'Dune' },
      { $set: { price: 12.99 } }
    );
    console.log(`💰 Updated ${updateResult.modifiedCount} book(s)`);

    // 🗑️ DELETE: Remove a book by title
    const deleteResult = await books.deleteOne({ title: 'The Book Thief' });
    console.log(`🗑️ Deleted ${deleteResult.deletedCount} book(s)`);

  } catch (err) {
    console.error('❌ Error:', err);
  } finally {
    await client.close();
  }
}

run();
