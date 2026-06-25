const mongoose = require('mongoose')

const gameSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    text: {
      type: String,
      required: [true, 'Please add a game record'],
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model('Game', gameSchema)