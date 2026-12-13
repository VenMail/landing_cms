import { PortableText } from "@portabletext/react";
import { useMemo } from "react";

export function articleMediaUrl(value, origin) {
  if (typeof value !== "string" || !value.trim()) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  try {
    const url = new URL(value, origin);
    return ["https:", "http:"].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function articleHref(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, "https://venmail.io");
    if (["mailto:", "tel:"].includes(url.protocol)) return url.href;
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    if (value.startsWith("#")) return url.hash;
    if (url.origin === "https://venmail.io" && url.pathname.startsWith("/posts/")) {
      return `/blog/${url.pathname.slice("/posts/".length)}${url.search}${url.hash}`;
    }
    return url.href;
  } catch {
    return null;
  }
}

const paragraphStyles = {
  h1: ({ children }) => <h2>{children}</h2>,
  blockquote: ({ children }) => <blockquote className="border-l-4 border-primary-200 pl-5 italic">{children}</blockquote>,
};

function Table({ value, components }) {
  if (!Array.isArray(value.rows)) return null;
  return (
    <div tabIndex={0} role="region" aria-label="Article table" className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-base">
        <tbody>
          {value.rows.map((row, rowIndex) => (
            <tr key={row._key ?? rowIndex}>
              {(row.cells ?? []).map((cell, cellIndex) => {
                const Cell = cell.isHeader ? "th" : "td";
                const content = Array.isArray(cell.content) ? [{
                  _type: "block",
                  _key: cell._key ?? String(cellIndex),
                  style: "normal",
                  children: cell.content,
                  markDefs: [...(value.markDefs ?? []), ...(cell.markDefs ?? [])],
                }] : null;
                return (
                  <Cell key={cell._key ?? cellIndex} className="border border-slate-200 p-3"
                    colSpan={cell.colspan} rowSpan={cell.rowspan}
                    scope={cell.isHeader ? (rowIndex === 0 ? "col" : "row") : undefined}>
                    {content ? <PortableText value={content} components={components} />
                      : typeof cell.content === "string" ? cell.content : null}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function EmDashArticleBody({ value, origin }) {
  const components = useMemo(() => ({
    block: paragraphStyles,
    marks: {
      link: ({ children, value }) => {
        const href = articleHref(value?.href);
        return href ? <a href={href}>{children}</a> : children;
      },
      underline: ({ children }) => <u>{children}</u>,
      superscript: ({ children }) => <sup>{children}</sup>,
      subscript: ({ children }) => <sub>{children}</sub>,
    },
    types: {
      image: ({ value }) => {
        const asset = value.asset;
        const source = asset?.url || (asset?._ref && `/_emdash/api/media/file/${encodeURIComponent(asset._ref)}`);
        const src = articleMediaUrl(source, origin);
        if (!src) return null;
        return <figure><img src={src} alt={value.alt ?? ""} loading="lazy" />
          {value.caption && <figcaption className="text-sm text-slate-500">{value.caption}</figcaption>}</figure>;
      },
      code: ({ value }) => <pre tabIndex={0} className="overflow-x-auto rounded-xl bg-slate-950 p-5 text-sm text-slate-100"><code>{value.code}</code></pre>,
      table: ({ value }) => <Table value={value} components={components} />,
      break: () => <hr />,
    },
    unknownType: () => null,
  }), [origin]);

  return (
    <div className="space-y-6 break-words text-[1.0625rem] leading-8 text-slate-700
      [&_a]:text-primary-700 [&_a]:underline [&_h2]:text-3xl [&_h2]:font-bold
      [&_h3]:text-2xl [&_h3]:font-bold [&_h4]:text-xl [&_h4]:font-bold
      [&_img]:max-w-full [&_img]:rounded-xl [&_ol]:list-decimal [&_ol]:pl-6
      [&_ul]:list-disc [&_ul]:pl-6">
      <PortableText value={value} components={components} onMissingComponent={false} />
    </div>
  );
}
