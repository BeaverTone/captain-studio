# Captain Studio

**Éditeur live pour pédalier MIDI Captain STD (10 switches) + firmware « Studio mode ».**
*Live editor for the MIDI Captain STD (10-switch) foot controller + "Studio mode" firmware.*

[Français](#français) · [English](#english)

---

> [!CAUTION]
> **À VOS PROPRES RISQUES / AT YOUR OWN RISK**
>
> Ce logiciel et ce firmware sont fournis **« tels quels », sans aucune garantie**. Installer un
> firmware non officiel peut rendre votre pédale inutilisable, effacer sa configuration et
> **annuler la garantie du fabricant**. L'auteur n'est **responsable d'aucun dommage**, perte de
> données ou problème matériel.
>
> This software and firmware are provided **"as is", without any warranty**. Installing unofficial
> firmware may make your pedal unusable, erase its configuration and **void the manufacturer's
> warranty**. The author is **not liable for any damage**, data loss or hardware problem.

> [!IMPORTANT]
> **Projet indépendant, aucune affiliation avec Paint Audio ou MIDI Captain.**
> Captain Studio n'est ni produit, ni approuvé, ni supporté par Paint Audio. « MIDI Captain » et
> « Paint Audio » sont des marques de leurs propriétaires respectifs, citées uniquement pour
> indiquer avec quel matériel ce logiciel fonctionne. Pour le support officiel, voir
> [paintaudio.com](https://www.paintaudio.com/pages/support).
>
> **Independent project, not affiliated with Paint Audio or MIDI Captain.** Captain Studio is not
> made, endorsed or supported by Paint Audio. "MIDI Captain" and "Paint Audio" are trademarks of
> their respective owners, used only to say which hardware this software works with.

---

## Français

### Ce que c'est

- **Captain Studio.exe** : application Windows pour éditer les pages, switches, LED, écran et
  commandes MIDI de la pédale, en direct, avec moniteur MIDI, base d'appareils MIDI et
  formation MIDI intégrée (8 langues).
- **Firmware Studio mode 0.9.8** : firmware CircuitPython qui permet l'édition en direct par USB
  MIDI. Il s'installe, et se désinstalle, depuis la page **Firmware** de l'application.
  Il ne garde qu'un seul mode, le SuperMode (pages `supersetup/`) : **GeekMode, les modes Kemper
  (KPP), le mode LPSW, le Time Engine et le sans-fil 2.4G du firmware d'origine sont retirés**.
  Le lecteur USB (switch 1), toutes les commandes des switches et le contrôle MIDI externe
  restent. Pour retrouver ces modes, revenez au firmware d'origine depuis la même page.

### Matériel

Testé uniquement sur le **MIDI Captain STD (10 switches, firmware officiel « 10S » FW 5.x)**.
Les autres modèles (Mini, Nano, Duo, One, Blue…) **ne sont pas supportés** : n'y installez pas le
firmware.

### Téléchargement

Dans **[Releases](../../releases/latest)** :

| Fichier | Contenu |
|---|---|
| `CaptainStudio-1.2.2-win64.zip` | L'application (Windows 10/11, 64 bits), le firmware Studio mode 0.9.8 et le manuel (PDF) |
| `CaptainStudio-1.2.2-SHA256.zip` | Empreintes SHA-256 pour vérifier les téléchargements |

### Installation

1. Décompressez `CaptainStudio-1.2.2-win64.zip` où vous voulez (gardez **tout** le dossier).
2. Lancez `Captain Studio.exe`. L'application n'est pas signée : Windows SmartScreen peut afficher
   un avertissement (« Informations complémentaires » → « Exécuter quand même »).
3. **Avant toute chose, faites une sauvegarde** de votre pédale (menu Fichier → « Sauvegarde complète du
   lecteur ») et gardez le firmware officiel de Paint Audio à portée de main.
4. Pour l'édition en direct, installez Studio mode depuis la page **Firmware** de l'application
   et suivez les étapes à l'écran.

Sans Studio mode, l'application peut quand même éditer la pédale par son lecteur USB avec le
firmware officiel.

### Revenir au firmware officiel

Page **Firmware** → « Revenir au firmware d'origine ». Il faut télécharger vous-même le firmware
officiel sur le site de Paint Audio (il n'est pas fourni ici).

### Soutenir le projet

Captain Studio est gratuit. Si l'application vous rend service, vous pouvez soutenir son développement sur **[Ko-fi](https://ko-fi.com/beavertone)**.

### Code source

Captain Studio est un logiciel **gratuit mais propriétaire** : le code source n'est pas publié.
Voir [LICENSE.md](LICENSE.md). Les composants libres utilisés sont listés dans
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

### Problèmes

Vous pouvez ouvrir une *issue*, mais aucun support ni correctif n'est garanti.

---

## English

### What it is

- **Captain Studio.exe**: a Windows app to edit the pedal's pages, switches, LEDs, screen and MIDI
  commands live, with a MIDI monitor, a MIDI device database and a built-in MIDI course
  (8 languages).
- **Studio mode firmware 0.9.8**: a CircuitPython firmware that enables live editing over USB
  MIDI. It is installed, and removed, from the app's **Firmware** page.
  It keeps a single mode, SuperMode (`supersetup/` pages): **GeekMode, the Kemper (KPP) modes,
  LPSW mode, the Time Engine and 2.4G wireless of the original firmware are removed**. The USB
  drive (switch 1), every switch command and external MIDI control stay. To get those modes
  back, return to the original firmware from the same page.

### Hardware

Tested only on the **MIDI Captain STD (10 switches, official "10S" firmware FW 5.x)**. Other
models (Mini, Nano, Duo, One, Blue…) are **not supported**: do not install the firmware on them.

### Download

From **[Releases](../../releases/latest)**:

| File | Contents |
|---|---|
| `CaptainStudio-1.2.2-win64.zip` | The app (Windows 10/11, 64-bit), the Studio mode firmware 0.9.8 and the manual (PDF) |
| `CaptainStudio-1.2.2-SHA256.zip` | SHA-256 checksums to verify the downloads |

### Install

1. Unzip `CaptainStudio-1.2.2-win64.zip` anywhere (keep the **whole** folder).
2. Run `Captain Studio.exe`. The app is not code-signed, so Windows SmartScreen may warn you
   ("More info" → "Run anyway").
3. **First, back up your pedal** (File menu → full drive backup) and keep Paint Audio's official
   firmware at hand.
4. For live editing, install Studio mode from the app's **Firmware** page and follow the steps.

Without Studio mode, the app can still edit the pedal through its USB drive with the official
firmware.

### Going back to the official firmware

**Firmware** page → "Back to the original firmware". You need to download the official firmware
from Paint Audio's website yourself (it is not distributed here).

### Support the project

Captain Studio is free. If the app helps you, you can support its development on **[Ko-fi](https://ko-fi.com/beavertone)**.

### Source code

Captain Studio is **free but proprietary** software: the source code is not published. See
[LICENSE.md](LICENSE.md). Open-source components are listed in
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

### Issues

You can open an issue, but no support or fix is guaranteed.
