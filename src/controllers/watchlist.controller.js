import dotenv from "dotenv"
dotenv.config()
import { prisma } from "../config/db.js";

const getWatchList = async (req, res) => {
      try {
            const watchList = await prisma.watchListItem.findMany({
                  where: { userId: req.user.id }
            })

            res.status(200).json({
                  status: "success",
                  count: watchList.length,
                  data: watchList
            })
            
      } catch (error) {
            console.error('Error adding to watchlist - FULL ERROR:', error);
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
            res.status(500).json({
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
}

const getWatchListItem = async (req, res) => {
      try {
            const { id } = req.params;

            const watchListItem = await prisma.watchListItem.findUnique({
                  where: { id }
            });

            if (!watchListItem) {
                  return res.status(404).json({
                        message: "Watchlist item not found"
                  });
            }

            // Ownership check
            if (watchListItem.userId !== req.user.id) {
                  return res.status(403).json({
                        message: "You are not authorized to perform this action"
                  });
            }

            return res.status(200).json({
                  status: "success",
                  data: watchListItem
            });

      } catch (error) {
            console.error("Error getting watchlist item - FULL ERROR:", error);
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);

            return res.status(500).json({
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
};

const addToWatchList = async (req, res) => {
      try {
            const { movieId, status, rating, notes } = req.body

            const movie = await prisma.movie.findUnique({
                  where: { id: movieId }
            })

            if (!movie) {
                  return res.status(400).json({
                        error: "Movie not found"
                  })
            }

            const existingWatchList = await prisma.watchListItem.findUnique({
                  where: {
                        userId_movieId: {
                              userId: req.user.id,
                              movieId: movieId
                        }
                  }
            })

            if (existingWatchList) {
                  return res.status(400).json({
                        message: "Movie already exists in watchlist"
                  });
            }

            const watchListItem =
                  await prisma.watchListItem.create({
                        data: {
                              userId: req.user.id,
                              movieId,
                              status: PLANNED || "",
                              rating,
                              notes
                        }
                  });

            return res.status(201).json({
                  message: "Movie added to watchlist successfully",
                  data: watchListItem
            });

      } catch (error) {
            console.error('Error adding to watchlist - FULL ERROR:', error);
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
            res.status(500).json({
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
}

const deleteFromWatchList = async (req, res) => {
      try {
            const watchListItem = await prisma.watchListItem.findUnique({
                  where: { id: req.params.id }
            })

            if (!watchListItem) {
                  return res.status(404).json({
                        error: "Movie not found"
                  })
            }

            if (watchListItem.userId !== req.user.id) {
                  return res.status(404).json({
                        error: "You are not authorized to perform this action"
                  })
            }

            await prisma.watchListItem.delete({
                  where: { id: req.params.id }
            })

            res.status(200).json({
                  status: "Success",
                  message: "Movie Removed successfully"
            })
      } catch (error) {
            console.error('Error adding to watchlist - FULL ERROR:', error);
            console.error('Error message:', error.message);
            console.error('Error stack:', error.stack);
            res.status(500).json({
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
}

const updateWatchList = async (req, res) => {
      try {
            const { id } = req.params;
            const { status, rating, notes } = req.body;

            const watchListItem = await prisma.watchListItem.findUnique({
                  where: { id }
            });

            if (!watchListItem) {
                  return res.status(404).json({
                        error: "Movie not found"
                  });
            }

            // Check ownership
            if (watchListItem.userId !== req.user.id) {
                  return res.status(403).json({
                        error: "You are not authorized to perform this action"
                  });
            }

            const updatedWatchListItem =
                  await prisma.watchListItem.update({
                        where: { id },
                        data: {
                              status: status ?? watchListItem.status,
                              rating: rating ?? watchListItem.rating,
                              notes: notes ?? watchListItem.notes
                        }
                  });

            return res.status(200).json({
                  status: "Success",
                  message: "Watchlist item updated successfully",
                  data: updatedWatchListItem
            });

      } catch (error) {
            console.error("Error updating watchlist - FULL ERROR:", error);
            console.error("Error message:", error.message);
            console.error("Error stack:", error.stack);

            return res.status(500).json({
                  message: "Internal server error",
                  error: error.message,
                  type: error.constructor.name
            });
      }
};

export { addToWatchList, deleteFromWatchList, updateWatchList, getWatchList, getWatchListItem }