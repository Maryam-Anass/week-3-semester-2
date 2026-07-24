const sendValidationErrors = (res, errors) => {
  return res.status(400).json({
    success: false,
    errors: errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    })),
  });
};

module.exports = { sendValidationErrors };
