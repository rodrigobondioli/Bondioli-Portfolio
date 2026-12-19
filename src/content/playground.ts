/**
 * As peças da /playground (16/10/2026): mistura de foto e vídeo, em
 * formatos diferentes. Vaga sem `src` aparece vazia ("Coming soon").
 * Vídeo entra comprimido (sem áudio, na largura que a vaga pede); o
 * original pesado vai pra _originais/playground/. Cada peça tem só o formato
 * (`ratio`); quando houver material, ganha `src` (imagem ou .mp4) e
 * `title`.
 *
 * Duas metades (29/10, pra a pomba ocupar duas colunas): cada metade é um
 * masonry de 2 colunas (CSS columns), preenchido coluna por coluna, de 3
 * em 3. Peça `wide` abre a metade dela, na largura das duas colunas. As
 * colunas fecham juntas porque cada uma soma uma altura parecida (altura
 * ≈ 1/proporção: ~3,1 a 3,2; a peça larga conta 1,125 nas duas).
 */
export type PecaPlayground = {
  ratio: string
  src?: string
  title?: string
  wide?: boolean
  /** pôster (primeiro quadro) do vídeo: com ele o vídeo só baixa perto da
   *  tela (data-src + VideoForaDaTela), como na colagem da /work */
  poster?: string
}

export const PLAYGROUND: PecaPlayground[][] = [
  [
    // coluna 1
    // 01: balanço de parquinho, em Remotion (16/10; projeto em
    // _originais/roadr-remotion, composição "Balanco", 864×1080 → 640×800)
    { ratio: "4 / 5", src: "/playground/balanco.mp4", title: "Swing" },
    // 02: vídeo horizontal (16/10; original de 11MB em _originais/playground/,
    // aqui sem áudio, 960×540, ~1MB)
    { ratio: "16 / 9", src: "/playground/play01.mp4" },
    // skate nas rampas entre os prédios (19/12, pedido do Rodrigo). Original
    // 1080×1920 com áudio, 27s, em _originais/playground/skate-predios.mp4;
    // aqui recortado no 3:4 da vaga (sem a borda da câmera que aparece
    // embaixo), 640×854, sem áudio, ~2,5MB.
    { ratio: "3 / 4", src: "/playground/skate.mp4", poster: "/playground/skate.poster.webp", title: "Bearded, tattooed man and a friend skateboarding down wooden ramps between city rooftops" },
    // coluna 2
    // 04: o logo do Monster (17/10; original 1920×1080 em _originais/playground/,
    // aqui recortado no quadrado da vaga, 900px, com o desenho 10% menor)
    { ratio: "1 / 1", src: "/playground/logo-monster.webp", title: "Monster logo: a pale head with many eyes and three toothy mouths" },
    // 05: corrida de triciclo entre os carros (21/10; original 1080×1920
    // em _originais/playground/, aqui recortado no 2:3 da vaga, 640×960,
    // sem áudio, ~1,5MB)
    { ratio: "2 / 3", src: "/playground/triciclo.mp4", title: "Bearded man racing a red tricycle between two sports cars" },
    { ratio: "3 / 2" },
  ],
  [
    // em destaque, nas duas colunas (29/10, pedido do Rodrigo): os pombos
    // na faixa de pedestres (original 1280×720 com áudio em
    // _originais/playground/, aqui sem áudio, 960×540, ~1,8MB)
    { ratio: "16 / 9", wide: true, src: "/playground/pomba.mp4", title: "Bearded, tattooed man crossing a busy city street as pigeons take off around him" },
    // coluna 3
    // a camiseta do Monster, no corpo (17/10; original em
    // _originais/playground/tshirt-monster2.png — a segunda foto, que ficou)
    { ratio: "3 / 4", src: "/playground/tshirt-monster.webp", title: "Black Monster T-shirt worn by a bearded, tattooed man leaning on a concrete wall" },
    // armas no deserto (13/12, pedido do Rodrigo: "o horizontal"). Original
    // 2880×2160 (4:3) com áudio em _originais/playground/arm-playgorund.mp4
    // (e a versão 9:16 ao lado); aqui recortado no 3:2 da vaga, 960×640,
    // sem áudio, ~1,6MB. A vaga não mudou de formato: as colunas seguem
    // fechando juntas.
    { ratio: "3 / 2", src: "/playground/arm.mp4", poster: "/playground/arm.poster.webp", title: "Bearded, tattooed man firing a rifle at a desert shooting range" },
    // coluna 4
    // voando de tênis a jato sobre a cidade (01/11; original 720×1280 com
    // áudio em _originais/playground/bondioli-voando.mp4, aqui recortado no
    // 2:3 da vaga, 640×960, sem áudio). Entrou no lugar de dois quadrados
    // vazios; a vaga 2:1 de baixo fecha a coluna na altura das outras.
    { ratio: "2 / 3", src: "/playground/voando.mp4", title: "Bearded man in a black jacket flying over the city on jet-powered trainers" },
    { ratio: "2 / 1" },
  ],
]
