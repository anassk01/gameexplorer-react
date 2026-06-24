import axios from 'axios'

const apiKey = import.meta.env.VITE_RAWG_API_KEY

export async function getData(path, params = {}) {
  if (!apiKey) {
    throw new Error('Missing RAWG API key. Add VITE_RAWG_API_KEY in .env')
  }

  const cleanParams = Object.fromEntries(
    Object.entries(params).filter((item) => item[1] !== '' && item[1] !== null && item[1] !== undefined),
  )

  const response = await axios.get(`https://api.rawg.io/api${path}`, {
    params: { key: apiKey, ...cleanParams },
  })

  return response.data
}

export function textFromHtml(html) {
  if (!html) {
    return ''
  }

  const page = new DOMParser().parseFromString(html, 'text/html')
  return page.body.textContent || ''
}
