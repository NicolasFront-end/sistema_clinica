// src/utils/controller.js
export const handleSuccess = (res, data) => {
  res.status(200).json(data);
};

export const handleError = (res, error) => {
  res.status(500).json({ error: error.message || 'Erro interno' });
};
