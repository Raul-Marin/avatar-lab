export const downloadTextFile = (source: string, fileName: string, mimeType: string) => {
  const blob = new Blob([source], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

export const fetchText = async (path: string) => {
  const response = await fetch(path)
  if (!response.ok) throw new Error(`Unable to read ${path}`)
  return response.text()
}
