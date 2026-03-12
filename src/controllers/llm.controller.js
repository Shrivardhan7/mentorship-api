const LLMService = require('../services/llm.service');

const summarize = async (req, res, next) => {
  try {
    const { text } = req.body;
    const result = await LLMService.summarize(text);

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { summarize };
