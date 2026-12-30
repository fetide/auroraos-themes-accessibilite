# Thèmes et accessibilité d'AuroraOS

**[Voir la présentation d'AuroraOS en vidéo](https://fetide.github.io/auroraos-themes-accessibilite/presentation/)** · [Essayer les thèmes en direct](https://fetide.github.io/auroraos-themes-accessibilite/)

Cinq thèmes de couleur, des fenêtres façon verre, des filtres pour le daltonisme et des aides à la lecture pour la dyslexie, tirés d'**AuroraOS**, un système d'exploitation à qui l'on parle, pensé pour tout le monde.

![Le thème Violet](captures/violet.png)

| Nuit | Aube |
|---|---|
| ![Nuit](captures/nuit.png) | ![Aube](captures/aube.png) |
| **Émeraude** | **Contraste élevé** |
| ![Émeraude](captures/emeraude.png) | ![Contraste élevé](captures/contraste.png) |

## Accessibilité

![Filtre pour le daltonisme et aides à la lecture](captures/accessibilite.png)

**Daltonisme.** Trois filtres, `protan`, `deutan` et `tritan`, décalent les couleurs confondues vers des couleurs mieux distinguées. Les gris ne changent pas. La force se règle de 0 à 100 %. Ils partent du modèle de vision de [Machado, Oliveira et Fernandes (2009)](https://doi.org/10.1109/TVCG.2009.113).

**Dyslexie.** Deux niveaux d'espacement entre les lettres, les mots et les lignes, et la police OpenDyslexic en option. L'effet varie d'une personne à l'autre : chaque réglage s'essaie séparément.

Ces outils ont été vérifiés par le calcul (`node tests/vision.js`), pas encore avec des personnes concernées. **Si tu es daltonien ou dyslexique, ton avis est précieux** : dis-moi ce qui t'aide ou te gêne, [par e-mail](#mécrire-en-confiance). Ils ne remplacent pas un avis médical.

Sur un ordinateur sans carte graphique, un filtre de couleurs peut rendre les pages très animées moins fluides. La police et l'espacement n'ont pas cet effet.

## Langue des signes : en projet

Rien n'est encore fait : j'aimerais qu'Aurora comprenne un jour la langue des signes, puis réponde en signant. Je veux construire cette partie avec des personnes sourdes et malentendantes.

**Tu signes ?** [Voir comment aider](https://fetide.github.io/auroraos-themes-accessibilite/presentation/#signes) ou écris à [AuroraOS-officiel@proton.me](mailto:AuroraOS-officiel@proton.me?subject=Langue%20des%20signes).

Pas de vidéo ici : tout le monde la verrait. Écris-moi d'abord, je te ferai lire et signer un accord simple, réservé aux personnes majeures.

## M'écrire en confiance

Daltonisme, dyslexie, surdité, difficulté à voir, à bouger, à parler, ou aucune gêne du tout : si tu as une idée ou un besoin, écris à [AuroraOS-officiel@proton.me](mailto:AuroraOS-officiel@proton.me?subject=Accessibilit%C3%A9).

Les mêmes droits valent pour tout le monde, avec ou sans handicap.

- **Tu choisis qui lit ton message.** Une IA en ligne, Claude (de la société Anthropic), m'aide à lire les messages et à préparer mes réponses. Pour que je sois le seul à lire le tien, mets **(privé)** au début du titre : [écrire un message privé](mailto:AuroraOS-officiel@proton.me?subject=(priv%C3%A9)%20AuroraOS). Claude voit seulement ton adresse et le titre. Je lis ces messages seul : si j'en reçois beaucoup, ma réponse peut prendre plus de temps.
- **Tes messages ne sont pas publiés.** Je n'ai pas besoin de ton dossier médical. Avant 18 ans, écris avec l'accord d'un parent.
- **Tu peux changer d'avis** : j'efface tes messages ou tes vidéos si tu le demandes. Si Aurora a déjà appris avec une vidéo, elle ne peut pas toujours l'oublier, mais cette vidéo ne servira plus.
- **Attention aux faux messages** : je ne demande jamais de mot de passe ni de coordonnées bancaires, et je réponds seulement depuis cette adresse.

## Essayer

Télécharge le projet et ouvre `index.html` dans ton navigateur : tu changes de thème, d'opacité et d'aides en direct.

## Utiliser

**Sur une page web**

```html
<link rel="stylesheet" href="web/themes.css">
<link rel="stylesheet" href="web/verre.css">
<link rel="stylesheet" href="web/accessibilite.css">
<script src="web/themes.js"></script>
<script src="web/accessibilite.js"></script>
```

```js
AuroraThemes.choisir({ theme: 'nuit' });   // violet, nuit, aube, emeraude, contraste
AuroraThemes.choisir({ opacite: 40 });     // de 15 à 100 %
AuroraAcces.choisir({ vision: 'deutan' }); // aucun, protan, deutan, tritan
AuroraAcces.choisir({ police: 'opendyslexic', espacement: 'large' });
```

Ajoute `class="verre"` à une fenêtre pour lui donner l'effet verre.

**Dans le terminal [foot](https://codeberg.org/dnkl/foot)** : copie un fichier de `terminal-foot/` vers `~/.config/foot/foot.ini`. Garde une copie de l'ancien avant.

**Dans [labwc](https://labwc.github.io/)** : copie un dossier de `labwc/` dans `~/.local/share/themes/`, puis indique son nom dans `rc.xml` :

```xml
<theme><name>AuroraOS-nuit</name></theme>
```

Toutes les couleurs sont aussi dans `palettes.json`.

## Lisibilité

- Le thème « Contraste élevé » reste toujours opaque.
- L'effet verre se coupe tout seul si le système demande moins de transparence.

## Participer

**Une idée est une aide aussi**, autant qu'un don. Je suis seul sur ce projet et je ne peux pas penser à tout. Un avis, un problème repéré, une idée pour ce dépôt ou pour AuroraOS, une correction : tout est utile, même sans savoir programmer. Écris à [AuroraOS-officiel@proton.me](mailto:AuroraOS-officiel@proton.me?subject=Id%C3%A9e%20pour%20AuroraOS) : [tes messages sont protégés](#mécrire-en-confiance). Tout est expliqué dans [CONTRIBUER.md](CONTRIBUER.md).

## Et AuroraOS ?

AuroraOS est privé pour le moment et développé par une seule personne. Ce dépôt en partage la partie visuelle et des outils d'accessibilité : c'est ici que l'on peut proposer des modifications. Pour AuroraOS, je m'occupe seul du code, mais **toutes les idées sont les bienvenues** : [écris-moi](mailto:AuroraOS-officiel@proton.me?subject=Id%C3%A9e%20pour%20AuroraOS). Les dons servent à son développement.

*Né de la passion d'un seul, pensé pour le plaisir de tous.*

## Licence

[MIT](LICENSE) : tu peux utiliser, modifier et partager ces thèmes, en gardant la mention de licence.

Le dossier `presentation/` fait exception : la page et la vidéo sont [tous droits réservés](presentation/LICENCE.txt).

La police OpenDyslexic, d'Abbie Gonzalez, est sous [licence SIL OFL](polices/LICENCE-OpenDyslexic.txt).
