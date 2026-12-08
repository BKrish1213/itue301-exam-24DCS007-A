/**
 * Validates parcel booking fields (destinationCity, weightKg, serviceType)
 * before hitting the database.
 */
const validateParcel = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body;
  const errors = [];

  if (typeof destinationCity !== 'string' || destinationCity.trim().length === 0) {
    errors.push('destinationCity is required and must be a non-empty string.');
  }

  const weight = Number(weightKg);
  if (weightKg === undefined || weightKg === null || Number.isNaN(weight) || weight < 0.1 || weight > 30) {
    errors.push('weightKg must be a number between 0.1 and 30.');
  }

  if (!['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be either "standard" or "express".');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  return next();
};

module.exports = validateParcel;
