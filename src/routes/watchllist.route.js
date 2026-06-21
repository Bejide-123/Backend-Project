import { Router } from 'express';
import { addToWatchList, deleteFromWatchList, getWatchList, getWatchListItem, updateWatchList } from '../controllers/watchlist.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validateRequest } from '../middlewares/validateRequests.js';
import { addToWatchListSchema } from "../validators/watchListValidators";

const router = Router();
router.use(authMiddleware)

router.route("/")
      .post( validateRequest(addToWatchListSchema), addToWatchList )
      .get( getWatchList )

router.route("/:id")
      .delete( deleteFromWatchList )

router.route("/:id")
      .patch( updateWatchList )
      .get( getWatchListItem )

export default router;