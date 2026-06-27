exports.getHome = (req, res) => {
  res.status(200).json({
    message: "Backend connected"
  });
};
