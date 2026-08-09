import { renderGenreOption, genreFilter } from "./genre.js"

const movieContainer = document.querySelector(".movie-container")

const fetchData = async () => {
  // const response = await fetch("https://api.themoviedb.org/3/movie/popular")
  // const data = await response.json()

  const response = await fetch("https://api.themoviedb.org/3/movie/popular",{
    method: 'GET',
    headers: { accept: 'application/json', Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YjM3Yjc1ZjAzN2RkMDQ2OThhNDhhYmQwMThhYTVlOCIsIm5iZiI6MTc4NjAwNDU2My4wNDQsInN1YiI6IjZhNzQ0NDUzNzQyZWFkOTMxMmJlMzNlMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.feGrhS_GvI-NkQ8_MLWx_UcQ2cFSzR_MqvhotpYRkYs' }
  })

  const data = await response.json()

  const result = data.results.map((item)=>{
    const title = item.title
    const description = item.overview
    const poster = `https://image.tmdb.org/t/p/w200${item.poster_path}`
    const genreId = item.genre_ids

    return {
      title: title,
      description: description,
      poster: poster,
      genreId: genreId,
      vote: item.vote_average,
      id: item.id
    }
  })
  return result
}

const fetchGenre = async () => {
  const response = await fetch("https://api.themoviedb.org/3/genre/movie/list", {
    method: 'GET',
    headers: { accept: 'application/json', Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YjM3Yjc1ZjAzN2RkMDQ2OThhNDhhYmQwMThhYTVlOCIsIm5iZiI6MTc4NjAwNDU2My4wNDQsInN1YiI6IjZhNzQ0NDUzNzQyZWFkOTMxMmJlMzNlMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.feGrhS_GvI-NkQ8_MLWx_UcQ2cFSzR_MqvhotpYRkYs' }
  })
  const allData = await fetchData()
  const genreData = await response.json()

  const genreDataHashMap = new Map ()
  genreData.genres.forEach(genre => {
    genreDataHashMap.set(genre.id, genre.name)
  });

  const result = allData.map((movie) => {
    const genre = movie.genreId.map((id) => {
      return genreDataHashMap.get(id)
    })
    return {
      title: movie.title,
      description: movie.description,
      poster: movie.poster,
      genreId: movie.genreId,
      genre: genre,
      vote: movie.vote,
      id: movie.id
    }
  })
  return result
}

const h2 = document.querySelector('h2')

let allData = []

const renderCards = (moviesList) => {
  movieContainer.textContent = ""
  h2.textContent = `All Films (${moviesList.length}) `

  if (moviesList.length === 0) {
    const emptyMovie = document.createElement('p')
    emptyMovie.textContent = "Tidak ada film dengan genre ini"
    emptyMovie.className = "text-center text-gray-400 text-lg py-12 italic"
    movieContainer.appendChild(emptyMovie)
    return
  }

  for (let i = 0; i < moviesList.length; i++) {
    const card = document.createElement('div')
    card.className = "flex flex-col md:flex-row gap-6 bg-cyan-950 text-white p-4 md:p-8 rounded-xl items-center md:items-stretch border border-white my-4 shadow-2xl shadow-black"

    const poster = document.createElement('img')
    poster.setAttribute("src", `${moviesList[i].poster}`)
    poster.className = "w-60 md:w-40 h-auto md:h-60 object-cover rounded-lg flex-shrink-0" // Ditambah spasi sebelum object-cover

    const contentInfo = document.createElement('div')
    contentInfo.className = "flex flex-col gap-3 md:gap-0 md:justify-between w-full flex-1 py-1"

    const title = document.createElement('h2')
    title.textContent = moviesList[i].title
    title.className = "text-lg md:text-2xl font-bold tracking-wide"

    const genre = document.createElement('ul')
    genre.className = "flex flex-wrap gap-2 list-none p-0 my-1"

    for (let j = 0; j < moviesList[i].genre.length; j++) {
      const listGenre = document.createElement('li')
      listGenre.textContent = moviesList[i].genre[j]
      listGenre.className = "text-xs px-3 py-1 rounded-full border border-gray-500 text-gray-300"
      genre.appendChild(listGenre)
    }

    const rateContainer = document.createElement('div')
    rateContainer.className = "flex items-center gap-2"

    const imdbBadge = document.createElement('span')
    imdbBadge.textContent = "IMDb"
    imdbBadge.className = "bg-amber-400 text-black font-extrabold text-xs px-1.5 py-0.5 rounded"

    const voteScore = document.createElement('span')
    voteScore.textContent = `${Number(moviesList[i].vote).toFixed(2)} ⭐`
    voteScore.className = "text-sm font-semibold text-gray-200"

    rateContainer.append(imdbBadge, voteScore)

    const description = document.createElement('p')
    description.textContent = moviesList[i].description
    description.className = "text-gray-400 text-sm line-clamp-2 md:line-clamp-3 xl:line-clamp-4 w-full" // Fix 'mf:' jadi 'md:'

    const buttonGroup = document.createElement('div')
    buttonGroup.className = "flex flex-wrap items-center gap-3 mt-2"

    const detailsButton = document.createElement('a')
    detailsButton.textContent = "VIEW DETAILS"
    detailsButton.className = "bg-white text-black text-xs font-bold px-5 py-2.5 rounded-full hover:bg-gray-200 transition uppercase tracking-wider cursor-pointer"
    detailsButton.setAttribute("href", `./details/details.html?id=${moviesList[i].id}`)

    const watchlistButton = document.createElement('a')
    watchlistButton.textContent = "ADD TO WATCHLIST"
    watchlistButton.className = "bg-transparent border border-white text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-white/10 transition uppercase tracking-wider cursor-pointer"

    buttonGroup.append(detailsButton, watchlistButton)
    contentInfo.append(title, genre, rateContainer, description, buttonGroup)
    card.append(poster, contentInfo)

    movieContainer.appendChild(card)
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  allData = await fetchGenre()
  renderGenreOption()
  renderCards(allData)
  genreFilter(renderCards, allData)
})
