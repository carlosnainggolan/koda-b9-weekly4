export const renderGenreOption = async () => {
  const option = document.getElementById('genreSelect')
  const response = await fetch("https://api.themoviedb.org/3/genre/movie/list", {
    method: 'GET',
    headers: { accept: 'application/json', Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YjM3Yjc1ZjAzN2RkMDQ2OThhNDhhYmQwMThhYTVlOCIsIm5iZiI6MTc4NjAwNDU2My4wNDQsInN1YiI6IjZhNzQ0NDUzNzQyZWFkOTMxMmJlMzNlMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.feGrhS_GvI-NkQ8_MLWx_UcQ2cFSzR_MqvhotpYRkYs' }
  })
  const genre = await response.json()
  genre.genres.forEach((item) => {
    const list = document.createElement('option')
    list.value = item.id
    list.textContent = item.name
    list.className = "bg-gray-900 text-white"
    option.appendChild(list)
  })
}

export const genreFilter = (renderCards, allData) => {
  const selectedGenre = document.getElementById('genreSelect')
  selectedGenre.addEventListener("change", (e) => {
    const select = e.target.value

    if (!select) {
      renderCards(allData)
      return
    }
    const filterByGenre = allData.filter((movie) => {
      return movie.genreId.includes(Number(select))
    })
    renderCards(filterByGenre)
  })
}