export function useCloudinary() {
  function toWebP(url: string, width: number | null = null, height: number | null = null): string {
    if (!url) return ''

    let newUrl = url.replace('/upload/', '/upload/f_webp/')

    if (width || height) {
      const sizeStr: string[] = []
      if (width) sizeStr.push(`w_${width}`)
      if (height) sizeStr.push(`h_${height}`)
      sizeStr.push('c_fill')
      newUrl = newUrl.replace('/upload/', `/upload/${sizeStr.join(',')}/`)
    }

    return newUrl
  }

  return { toWebP }
}
