'use strict';
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const catalogPath = path.join(root, 'catalog.js');
const source = fs.readFileSync(catalogPath, 'utf8');
const entries = [...source.matchAll(/\{id:(\d+),cat:'([^']+)',n:'((?:\\\\'|[^'])*)',p:([^,}]+)([^}]*)\}/g)];
const errors = [];
const ids = new Set();
const report = { total: entries.length, realImages: 0, illustrative: 0, neutralPlaceholders: 0 };
for (const match of entries) {
  const id = match[1], tail = match[5];
  const image = (tail.match(/img:'([^']+)'/) || [])[1];
  if (!image) { errors.push('Produto ' + id + ' sem caminho de imagem'); continue; }
  if (!fs.existsSync(path.join(root, image))) errors.push('Produto ' + id + ' referencia arquivo inexistente: ' + image);
  if (ids.has(id)) errors.push('ID duplicado: ' + id);
  ids.add(id);
  if (/imgIllustrative:1/.test(tail)) report.illustrative++;
  else if (/imgUnavailable:1/.test(tail)) report.neutralPlaceholders++;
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
