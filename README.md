# TodoAnime

Plugin de Kino: anime en español latino, castellano o subtitulado de latanime.org.

- **Pantalla propia** (se abre desde el botón **Plugins**): un slider con los estrenos, pestañas Inicio, En emisión, Películas y Géneros, filas por género, "Continuar viendo" y un buscador con historial.
- **Header y ajustes:** el nombre de TodoAnime en la barra, un engranaje con la página de ajustes (servidor preferido) y los logos de título de TMDB sobre cada slide, cuando Kino puede buscarlos.
- **Carátulas:** los pósters y los fondos del slider salen de TMDB a través de `kino.meta`, con el título limpio de "Latino", "Castellano", la temporada y "Película". Si TMDB no empareja un título, se pide la miniatura del propio sitio.
- **Series:** cada anime muestra su ficha con sinopsis, géneros y la lista de episodios; el sitio publica el doblaje latino, el castellano y el subtitulado como títulos separados.
- **Servidores:** cada episodio trae varios (mp4upload, MixDrop, Hexload, StreamWish y familia, VidHide, VOE, Byse/Filemoon, Doodstream, SaveFiles y más). Los abre **Kino Resolver** (`xuper-plugin/kino-plugin-kino-resolver`), que este plugin necesita: mientras falte, la pantalla muestra el botón para instalarlo. El mejor que abre reproduce y los demás quedan como copias en el menú Servidor. Mega no se soporta: cifra en el navegador.
- **Navegador oculto:** lo que Kino Resolver no puede abrir (SaveFiles, por ejemplo) se intenta en el navegador oculto de Kino (`"browser": true`; se aprueba al instalar).
- **Hosts:** el sitio, los reproductores y el video puede salir de otros hosts (`streamHosts: any`, aviso en rojo al instalar).

## Construir y probar

```bash
npm run build      # empaqueta src/plugin.js en plugin.js con esbuild
node sdk/validate.mjs .
node --test test/plugin.test.mjs
```
