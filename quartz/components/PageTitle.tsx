import { joinSegments, pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { i18n } from "../i18n"
import style from "./styles/pageTitle.scss"

const PageTitle: QuartzComponent = ({ fileData, cfg, displayClass }: QuartzComponentProps) => {
  const title = cfg?.pageTitle ?? i18n(cfg.locale).propertyDefaults.title
  const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
  const baseDir = fileData.slug === "404" ? url.pathname : pathToRoot(fileData.slug!)
  const homeHref = baseDir.endsWith("/") ? baseDir : `${baseDir}/`
  const logoPath = joinSegments(baseDir, "static/red-vault-verde.svg")
  return (
    <h2 class={classNames(displayClass, "page-title")}>
      <a href={homeHref}>
        <img
          src={logoPath}
          alt=""
          class="page-title-logo"
          width="30"
          height="30"
          aria-hidden="true"
        />
        <span>{title}</span>
      </a>
    </h2>
  )
}

PageTitle.css = style

export default (() => PageTitle) satisfies QuartzComponentConstructor
