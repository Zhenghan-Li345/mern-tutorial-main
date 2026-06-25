const asyncHandler = require('express-async-handler')

const Game = require('../models/gameModel')
const User = require('../models/userModel')

// @desc    Get games
// @route   GET /api/games
// @access  Private
const getGames = asyncHandler(async (req, res) => {
  const games = await Game.find({ user: req.user.id })
  res.status(200).json(games)
})

// @desc    Set game
// @route   POST /api/games
// @access  Private
const setGame = asyncHandler(async (req, res) => {
  
  const textValue = req.body.text || (req.body.gameData && req.body.gameData.text);

  if (!textValue) {
    res.status(400)
    throw new Error('Please add a text field')
  }

  const game = await Game.create({
    text: textValue, 
    user: req.user.id,
  })

  res.status(200).json(game)
})

// @desc    Update game
// @route   PUT /api/games/:id
// @access  Private
const updateGame = asyncHandler(async (req, res) => {
  const game = await Game.findById(req.params.id)

  if (!game) {
    res.status(400)
    throw new Error('Game record not found')
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the game user
  if (game.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  const updatedGame = await Game.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  })

  res.status(200).json(updatedGame)
})

// @desc    Delete game
// @route   DELETE /api/games/:id
// @access  Private
const deleteGame = asyncHandler(async (req, res) => {
  const game = await Game.findById(req.params.id)

  if (!game) {
    res.status(400)
    throw new Error('Game record not found')
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the game user
  if (game.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  await Game.deleteOne({ _id: req.params.id })

  res.status(200).json({ id: req.params.id })
})

module.exports = {
  getGames,
  setGame,
  updateGame,
  deleteGame,
}