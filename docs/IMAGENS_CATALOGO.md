# Imagens do catálogo — 30/11/2026

## Resultado da revisão
- 242 produtos no catálogo.
- 156 fotografias reais existentes preservadas sem substituição.
- 45 produtos de bebidas e conveniência receberam ilustrações vetoriais genéricas, sem logotipos nem embalagens que pareçam corresponder a uma marca.
- 41 itens de categorias relacionadas a tabacaria, narguilé e headshop receberam um marcador neutro de “Foto não disponível”, em vez de uma embalagem fictícia.

## Como interpretar
As imagens marcadas com `imgIllustrative:1` são ilustrações de categoria e não representam a embalagem, marca, variante ou tamanho reais. Os itens marcados com `imgUnavailable:1` não têm foto de produto. Fotografias reais já presentes em `assets/produtos/` foram preservadas.

## Substituição futura por fotografia
Use imagens próprias da loja ou arquivos autorizados pelo fabricante/fornecedor. Confirme visualmente o produto, tamanho e variante antes de alterar o caminho em `catalog.js`. Não use imagens de marketplaces sem confirmar a licença e a correspondência do produto.

## Validação
Execute `node tools/validar_imagens_catalogo.js`. O teste confirma se os 242 itens possuem arquivo correspondente e se a contagem de imagens reais, ilustrações e marcadores neutros permanece consistente.
