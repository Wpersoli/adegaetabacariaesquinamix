# Imagens do catálogo — 01/12/2026

## Resultado da revisão
- 242 produtos no catálogo.
- 156 fotografias reais existentes preservadas sem substituição.
- 86 imagens ilustrativas específicas adicionadas e vinculadas ao produto correspondente, em arquivos WebP de 800 × 800 px.
- Nenhum produto permanece com o marcador neutro “Foto não disponível”.
- Os 242 arquivos WebP da pasta `assets/produtos/` estão vinculados a um produto do catálogo.

## Como interpretar
As imagens marcadas com `imgIllustrative:1` são representações ilustrativas específicas do tipo de produto. Elas não são fotografias reais e não garantem fidelidade à embalagem, marca, variante, cor ou tamanho comercial. A interface informa que essas imagens não representam a embalagem real. As fotografias reais já existentes foram preservadas.

## Substituição futura por fotografia
Use imagens próprias da loja ou arquivos autorizados pelo fabricante/fornecedor. Confirme visualmente o produto, tamanho e variante antes de alterar o caminho em `catalog.js`. Não use imagens de marketplaces sem confirmar a licença e a correspondência do produto. Ao substituir uma ilustração por uma fotografia real, remova `imgIllustrative:1` do item correspondente.

## Validação
Execute `node tools/validar_imagens_catalogo.js`. O teste verifica IDs duplicados, referências inexistentes, marcadores conflitantes, contagem de fotografias e ilustrações e arquivos WebP sem vínculo no catálogo.
