const API_URL = '/api/films'

export async function getSeances(filmId) {
  const response = await fetch(`${API_URL}/${filmId}/seances`)

  if (!response.ok) {
    throw new Error('Impossible de récupérer les séances.')
  }

  return await response.json()
}
