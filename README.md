<h3 align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/logos/exports/1544x1544_circle.png" width="100" alt="Logo"/><br/>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
	Catppuccin for <a href="https://t3.codes">T3 Code</a>
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/misc/transparent.png" height="30" width="0px"/>
</h3>

<p align="center">
	<a href="https://github.com/ncn1issad/t3-code/stargazers"><img src="https://img.shields.io/github/stars/ncn1issad/t3-code?colorA=363a4f&colorB=b7bdf8&style=for-the-badge"></a>
	<a href="https://github.com/ncn1issad/t3-code/issues"><img src="https://img.shields.io/github/issues/ncn1issad/t3-code?colorA=363a4f&colorB=f5a97f&style=for-the-badge"></a>
	<a href="https://github.com/ncn1issad/t3-code/contributors"><img src="https://img.shields.io/github/contributors/ncn1issad/t3-code?colorA=363a4f&colorB=a6da95&style=for-the-badge"></a>
</p>

<p align="center">
	<img src="assets/preview.webp"/>
</p>

## Previews

<details>
<summary>🌻 Latte</summary>
<img src="assets/latte.webp"/>
</details>
<details>
<summary>🪴 Frappé</summary>
<img src="assets/frappe.webp"/>
</details>
<details>
<summary>🌺 Macchiato</summary>
<img src="assets/macchiato.webp"/>
</details>
<details>
<summary>🌿 Mocha</summary>
<img src="assets/mocha.webp"/>
</details>

## Usage

Verified with T3 Code v0.1.13.

### GUI

1. Choose a theme from [`themes/`](./themes/) (or pick one from the table below). On GitHub, open **Raw** to copy or save the JSON.
2. Open T3 Code and go to **Settings** > **Appearance** > **Create theme** > **Import theme**, then paste the JSON or select the saved file.
3. Select the imported theme.

Frappé, Macchiato, and Mocha each include Latte in the same accent for light mode. To pair two different accents, select the light and dark halves independently in **Settings** > **Appearance**.

<details>
<summary>All themes (4 flavors × 14 accents)</summary>

| Accent | 🌻 Latte | 🪴 Frappé | 🌺 Macchiato | 🌿 Mocha |
| --- | --- | --- | --- | --- |
| Rosewater | [JSON](themes/catppuccin-latte-rosewater.json) | [JSON](themes/catppuccin-frappe-rosewater.json) | [JSON](themes/catppuccin-macchiato-rosewater.json) | [JSON](themes/catppuccin-mocha-rosewater.json) |
| Flamingo | [JSON](themes/catppuccin-latte-flamingo.json) | [JSON](themes/catppuccin-frappe-flamingo.json) | [JSON](themes/catppuccin-macchiato-flamingo.json) | [JSON](themes/catppuccin-mocha-flamingo.json) |
| Pink | [JSON](themes/catppuccin-latte-pink.json) | [JSON](themes/catppuccin-frappe-pink.json) | [JSON](themes/catppuccin-macchiato-pink.json) | [JSON](themes/catppuccin-mocha-pink.json) |
| Mauve | [JSON](themes/catppuccin-latte-mauve.json) | [JSON](themes/catppuccin-frappe-mauve.json) | [JSON](themes/catppuccin-macchiato-mauve.json) | [JSON](themes/catppuccin-mocha-mauve.json) |
| Red | [JSON](themes/catppuccin-latte-red.json) | [JSON](themes/catppuccin-frappe-red.json) | [JSON](themes/catppuccin-macchiato-red.json) | [JSON](themes/catppuccin-mocha-red.json) |
| Maroon | [JSON](themes/catppuccin-latte-maroon.json) | [JSON](themes/catppuccin-frappe-maroon.json) | [JSON](themes/catppuccin-macchiato-maroon.json) | [JSON](themes/catppuccin-mocha-maroon.json) |
| Peach | [JSON](themes/catppuccin-latte-peach.json) | [JSON](themes/catppuccin-frappe-peach.json) | [JSON](themes/catppuccin-macchiato-peach.json) | [JSON](themes/catppuccin-mocha-peach.json) |
| Yellow | [JSON](themes/catppuccin-latte-yellow.json) | [JSON](themes/catppuccin-frappe-yellow.json) | [JSON](themes/catppuccin-macchiato-yellow.json) | [JSON](themes/catppuccin-mocha-yellow.json) |
| Green | [JSON](themes/catppuccin-latte-green.json) | [JSON](themes/catppuccin-frappe-green.json) | [JSON](themes/catppuccin-macchiato-green.json) | [JSON](themes/catppuccin-mocha-green.json) |
| Teal | [JSON](themes/catppuccin-latte-teal.json) | [JSON](themes/catppuccin-frappe-teal.json) | [JSON](themes/catppuccin-macchiato-teal.json) | [JSON](themes/catppuccin-mocha-teal.json) |
| Sky | [JSON](themes/catppuccin-latte-sky.json) | [JSON](themes/catppuccin-frappe-sky.json) | [JSON](themes/catppuccin-macchiato-sky.json) | [JSON](themes/catppuccin-mocha-sky.json) |
| Sapphire | [JSON](themes/catppuccin-latte-sapphire.json) | [JSON](themes/catppuccin-frappe-sapphire.json) | [JSON](themes/catppuccin-macchiato-sapphire.json) | [JSON](themes/catppuccin-mocha-sapphire.json) |
| Blue | [JSON](themes/catppuccin-latte-blue.json) | [JSON](themes/catppuccin-frappe-blue.json) | [JSON](themes/catppuccin-macchiato-blue.json) | [JSON](themes/catppuccin-mocha-blue.json) |
| Lavender | [JSON](themes/catppuccin-latte-lavender.json) | [JSON](themes/catppuccin-frappe-lavender.json) | [JSON](themes/catppuccin-macchiato-lavender.json) | [JSON](themes/catppuccin-mocha-lavender.json) |

</details>

### CLI

On a machine running a T3 Code environment, publish and select a theme from the repository root:

```sh
t3 theme set ./themes/catppuccin-mocha-lavender.json
```

> [!NOTE]
> T3 Code v0.1.13 lists up to 32 environment theme files. Publish a selection that fits within this limit, including any themes already installed. See the [T3 Code appearance docs](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md) for details.

## Development

Install [Whiskers](https://github.com/catppuccin/whiskers), Catppuccin's theme generator, to regenerate all 56 theme files in [`themes/`](./themes/) from [`t3-code.tera`](./t3-code.tera):

```sh
whiskers t3-code.tera
```

To update the previews, replace the four Lavender screenshots in [`assets/`](./assets/) at the same dimensions and rebuild `assets/preview.webp` with [Catwalk](https://github.com/catppuccin/catwalk):

```sh
catwalk --directory assets --output preview.webp
```

## 💝 Thanks to

- [ncn1issad](https://github.com/ncn1issad)
- [jainvaibhav671](https://github.com/jainvaibhav671) (original [Catppuccin Mocha theme in T3 Themes](https://t3themes.com/themes/catppuccin-mocha/))

&nbsp;

<p align="center">
	<img src="https://raw.githubusercontent.com/catppuccin/catppuccin/main/assets/footers/gray0_ctp_on_line.svg?sanitize=true" />
</p>

<p align="center">
	Copyright &copy; 2021-present <a href="https://github.com/catppuccin" target="_blank">Catppuccin Org</a>
</p>

<p align="center">
	<a href="https://github.com/catppuccin/catppuccin/blob/main/LICENSE"><img src="https://img.shields.io/static/v1.svg?style=for-the-badge&label=License&message=MIT&logoColor=d9e0ee&colorA=363a4f&colorB=b7bdf8"/></a>
</p>
