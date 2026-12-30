<p align="center">
  <img src="quartz/static/red-vault-verde.svg" alt="Logo de Red Vault" width="120" />
</p>

# Red Vault

Base de conocimiento de ciberseguridad **red team**, infraestructura **DevSecOps** y resolución de **CTFs**, publicada como sitio estático con [Quartz v4](https://quartz.jzhao.xyz/).

**Sitio publicado:** https://n1krov.github.io/web-red_vault/

## Secciones

| Sección | Descripción |
| :--- | :--- |
| **`apuntes/`** | Notas generales, metodologías y hojas de referencia. |
| **`docker/`** | Seguridad en contenedores, virtualización y fragmentos de despliegue. |
| **`overthewire/`** | Writeups de CTFs, soluciones de wargames y recorridos de retos. |
| **`scripts/`** | Automatización propia, utilidades y scripts orientados a red teaming. |
| **`templates/`** | Plantillas Markdown para estructurar nuevas investigaciones. |

## Desarrollo local

Requisitos:

- **Node.js** `>= 22`
- **npm** `>= 10.9.2`

Pasos para compilar y previsualizar el sitio localmente:

```bash
git clone https://github.com/n1krov/web-red_vault.git
cd web-red_vault
npm ci
npx quartz build
```

Para levantar el servidor local con recarga automática:

```bash
npx quartz build --serve
```

## Cómo funciona el despliegue

El sitio se construye y publica automáticamente en GitHub Pages mediante GitHub Actions:

1. Al producirse un `push` en `main`/`master`, un evento `repository_dispatch` o una ejecución manual (`workflow_dispatch`), se inicia el flujo de despliegue.
2. El workflow sincroniza las notas desde un repositorio externo (bóveda de Obsidian) hacia `content/`, **preservando `content/index.md`**.
3. Se ejecuta `sanitize_frontmatter.py` para validar y normalizar el frontmatter YAML de los archivos Markdown.
4. Se instalan las dependencias con `npm ci` y se genera el sitio estático con `npx quartz build`.
5. El resultado en `public/` se publica directamente en GitHub Pages.

## Aviso de uso ético

El contenido de **Red Vault** tiene fines estrictamente educativos, de investigación defensiva y ofensiva controlada, y de práctica en entornos autorizados (laboratorios propios y plataformas de CTF). No debe utilizarse para acceder ni interferir en sistemas sin autorización explícita.

## Créditos y licencia

- Proyecto creado por **n1krov** y **universoparalelo**.
- Construido con [Quartz v4](https://quartz.jzhao.xyz/) (creado por [jackyzha0](https://github.com/jackyzha0)).
- Distribuido bajo la licencia MIT. Consultá [LICENSE.txt](LICENSE.txt) para más detalles.
