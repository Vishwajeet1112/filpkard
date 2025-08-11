// database/db.js
import mongoose from 'mongoose';

export const Connection = async (username, password) => {
  const URL = `mongodb+srv://${username}:${password}@cluster0.qzczjhe.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

  try {
    await mongoose.connect(URL, {
      useUnifiedTopology: true,
      useNewUrlParser: true,
    });
    console.log('Database connected successfully');
  } catch (error) {
    console.log('Error while connecting with the database:', error.message);
  }
};

export default Connection;
