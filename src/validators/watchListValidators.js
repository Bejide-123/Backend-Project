import { z } from "zod"

export const addToWatchListSchema = z.object({
      movieId: z.string().uuid(),
      status: z.enum(
            ["PLANNED", "WATCHING", "COMPLETED", "DROPPED"], {
            error = () => ({
                  message: "Status must be either PLANNED, WATCHING, COMPLETED OR DROPPED"
            })
      }).optional(),
      rating: z.coerce.number().int("Rating must be an integer").mix(1).max(10).optional(),
      notes: z.string().optional(),
})