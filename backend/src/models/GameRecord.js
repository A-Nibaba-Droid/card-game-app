const mongoose = require('mongoose');

const gameRecordSchema = new mongoose.Schema({
  roomId: String,
  players: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    username: String,
    position: Number,
    finalCards: Number,
    score: Number,
    ranking: Number
  }],
  winner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  startTime: Date,
  endTime: Date,
  duration: Number,
  totalRounds: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('GameRecord', gameRecordSchema);
