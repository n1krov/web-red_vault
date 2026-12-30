import { joinSegments, pathToRoot } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  const Footer: QuartzComponent = ({ displayClass, fileData, cfg }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const links = opts?.links ?? {}
    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const baseDir = fileData.slug === "404" ? url.pathname : pathToRoot(fileData.slug!)
    const homeHref = baseDir.endsWith("/") ? baseDir : `${baseDir}/`
    const resolveLink = (link: string): string => {
      if (link === "/") return homeHref
      if (link.startsWith("/") && !link.startsWith("//")) {
        return joinSegments(baseDir, link.slice(1))
      }
      return link
    }

    return (
      <footer class={`${displayClass ?? ""}`}>
        <p>
          Hecho por <b>n1krov</b> y <b>universoparalelo</b> © {year}
        </p>
        <ul>
          {Object.entries(links).map(([text, link]) => (
            <li>
              <a href={resolveLink(link)}>{text}</a>
            </li>
          ))}
        </ul>
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
