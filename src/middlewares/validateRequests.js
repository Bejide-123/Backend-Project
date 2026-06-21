export const validateRequest = (schema) => {
      return (req, res, next) => {
            const result = schema.safeParse(req.body);

            if (!result.success) {
                  const errors = result.error.flatten().fieldErrors;

                  return res.status(400).json({
                        message: "Validation error",
                        errors
                  });
            }

            next();
      };
};