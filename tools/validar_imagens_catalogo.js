'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'catalog.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { timeout: 1000 });
const products = sandbox.window.EM_CATALOG;
const errors = [];
const report = { total: products.length, realImages: 0, illustrative: 0, neutralPlaceholders: 0 };
const ids = new Set();
for (const product of products) {
  if (!product || !Number.isInteger(product.id)) { errors.push('Produto com ID inválido'); continue; }
  if (ids.has(product.id)) errors.push('ID duplicado: ' + product.id);
  ids.add(product.id);
  if (!product.img) { errors.push('Produto ' + product.id + ' sem caminho de imagem'); continue; }
  if (!fs.existsSync(path.join(root, product.img))) errors.push('Produto ' + product.id + ' referencia arquivo inexistente: ' + product.img);
  if (product.imgIllustrative === 1) report.illustrative++;
  else if (product.imgUnavailable === 1) report.neutralPlaceholders++;
  else report.realImages++;
}
if (report.total !== 242) errors.push('Total de catálogo inesperado: ' + report.total);
if (report.realImages !== 156) errors.push('Quantidade de imagens reais alterada: ' + report.realImages);
if (report.illustrative !== 45) errors.push('Quantidade de ilustrações genéricas inesperada: ' + report.illustrative);
if (report.neutralPlaceholders !== 41) errors.push('Quantidade de marcadores neutros inesperada: ' + report.neutralPlaceholders);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Catálogo validado: ' + JSON.stringify(report));
