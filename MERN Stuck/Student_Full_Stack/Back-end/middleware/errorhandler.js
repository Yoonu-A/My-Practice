const errorHandler = (err, req, res, next) => {
  console.error(err.message);
  if (res.headersSent) {
    return next(err);
  }
  
  //invalid JSON request 
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON request' });
  }

  //unique constraint error
  if (err.code === "23505") {
    return res.status(409).json({ message: 'Duplicate key error' });
  }

  //forign key constraint error
  if (err.code === "23503") {
    return res.status(400).json({ message: 'Foreign key constraint error' });
  }

  //unexpected server error
  res.status(500).json({ message: 'Something went wrong!' });
};
export default errorHandler;