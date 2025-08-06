const mongoose = require('./conexao');
const LivroSchema = new mongoose.Schema({
  titulo: String,
  resumo: String,
  autores: [String],
  codEditora: Number
});
module.exports = mongoose.model('livros', LivroSchema);

