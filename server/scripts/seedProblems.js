const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Problem = require('../models/Problem');
const problemsSeed = require('../data/problemsSeed');

dotenv.config();

const run = async () => {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/dsa-tracker';

  await mongoose.connect(mongoUri);

  const operations = problemsSeed.map((problem) => ({
    updateOne: {
      filter: { title: problem.title, topic: problem.topic },
      update: { $set: problem },
      upsert: true
    }
  }));

  await Problem.bulkWrite(operations);

  const totalCount = await Problem.countDocuments();
  const grouped = await Problem.aggregate([
    { $group: { _id: '$topic', count: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]);

  console.log(`Seed complete. Total problems in DB: ${totalCount}`);
  grouped.forEach((row) => console.log(`${row._id}: ${row.count}`));

  await mongoose.disconnect();
};

run()
  .then(() => process.exit(0))
  .catch(async (error) => {
    console.error('Seed failed:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
