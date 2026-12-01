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
const report = { total: products.length, realImages: 0, illustrative: 0, neutralPlaceholders: 0, uniqueImageFiles: 0, orphanWebp: 0 };
const ids = new Set();
const used = new Set();
for (const product of products) {
  if (!product || !Number.isInteger(product.id)) { errors.push('Produto com ID inválido'); continue; }
  if (ids.has(product.id)) errors.push('ID duplicado: ' + product.id);
  ids.add(product.id);
  if (!product.img) { errors.push('Produto ' + product.id + ' sem caminho de imagem'); continue; }
  const imagePath = path.join(root, product.img);
  if (!fs.existsSync(imagePath)) errors.push('Produto ' + product.id + ' referencia arquivo inexistente: ' + product.img);
  used.add(product.img);
  if (product.imgIllustrative === 1 && product.imgUnavailable === 1) errors.push('Produto ' + product.id + ' possui marcadores de imagem conflitantes');
  if (product.imgIllustrative === 1) report.illustrative++;
  else if (product.imgUnavailable === 1) report.neutralPlaceholders++;
  else report.realImages++;
}
const productDir = path.join(root, 'assets', 'produtos');
const webpFiles = fs.readdirSync(productDir).filter(name => name.toLowerCase().endsWith('.webp')).map(name => 'assets/produtos/' + name);
const orphanFiles = webpFiles.filter(file => !used.has(file));
report.uniqueImageFiles = new Set(webpFiles).size;
report.orphanWebp = orphanFiles.length;
if (orphanFiles.length) errors.push('Imagens WebP sem vínculo no catálogo: ' + orphanFiles.join(', '));
if (report.total !== 242) errors.push('Total de catálogo inesperado: ' + report.total);
if (report.realImages !== 156) errors.push('Quantidade de fotos reais preservadas inesperada: ' + report.realImages);
if (report.illustrative !== 86) errors.push('Quantidade de imagens ilustrativas específicas inesperada: ' + report.illustrative);
if (report.neutralPlaceholders !== 0) errors.push('Ainda existem produtos sem imagem específica: ' + report.neutralPlaceholders);
if (report.uniqueImageFiles !== 242) errors.push('Quantidade de arquivos WebP inesperada: ' + report.uniqueImageFiles);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('Catálogo validado: ' + JSON.stringify(report));
