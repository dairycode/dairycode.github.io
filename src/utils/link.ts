/** 站外 http(s) 链接在新标签页打开，并切断 window.opener 引用。 */
export function externalLinkAttrs(href: string) {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
