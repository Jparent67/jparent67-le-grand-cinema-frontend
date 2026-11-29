const API_URL = '/api/films'

export async function getFilms() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Impossible de récupérer les films.')
  }

  return await response.json()
}
