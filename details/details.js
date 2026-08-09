const container = document.querySelector("main > div")
const urlParams = new URLSearchParams(window.location.search)
const movieId = urlParams.get('id')

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YjM3Yjc1ZjAzN2RkMDQ2OThhNDhhYmQwMThhYTVlOCIsIm5iZiI6MTc4NjAwNDU2My4wNDQsInN1YiI6IjZhNzQ0NDUzNzQyZWFkOTMxMmJlMzNlMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.feGrhS_GvI-NkQ8_MLWx_UcQ2cFSzR_MqvhotpYRkYs'
  }
}

const fetchMovie = async () => {
  try {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}`, options)
    const details = await res.json()

    const poster = `https://image.tmdb.org/t/p/w500${details.poster_path}`
    const genre = details.genres.map((g) => g.name)

    return {
      title: details.title,
      poster: poster,
      genre: genre,
      imdb: details.vote_average,
      description: details.overview
    }
  } catch (error) {
    console.error("Gagal mengambil data film:", error)
  }
}

const fetchAll = async () => {
  try {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits`, options)
    const credits = await res.json()
    const detail = await fetchMovie()

    const casting = []
    const castLength = Math.min(3, credits.cast.length)
    for (let i = 0; i < castLength; i++) {
      casting.push(credits.cast[i].name)
    }

    const directing = []
    for (let i = 0; i < credits.crew.length; i++) {
      if (credits.crew[i].job === 'Director') {
        directing.push(credits.crew[i].name)
      }
    }

    return {
      title: detail.title,
      poster: detail.poster,
      genre: detail.genre,
      imdb: detail.imdb,
      description: detail.description,
      casting: casting,
      director: directing
    }
  } catch (error) {
    console.error("Gagal mengambil data credits:", error)
  }
}

const renderData = async () => {
  const data = await fetchAll()

  const cardWrapper = document.createElement('div')
  cardWrapper.className = "flex flex-col md:flex-row gap-6 bg-cyan-950 text-white p-6 md:p-8 rounded-xl items-center md:items-start border border-white my-4 shadow-2xl shadow-black w-full"

  const posterContainer = document.createElement('div')
  posterContainer.className = "w-60 md:w-64 h-auto flex-shrink-0"

  const img = document.createElement('img')
  img.src = data.poster
  img.alt = data.title
  img.className = "w-full h-auto object-cover rounded-lg"

  posterContainer.appendChild(img)

  const contentContainer = document.createElement('div')
  contentContainer.className = "flex flex-col gap-4 w-full flex-1 py-1"

  const title = document.createElement('h2')
  title.className = "text-2xl md:text-3xl font-bold tracking-wide text-white"
  title.textContent = data.title

  const tagsContainer = document.createElement('ul')
  tagsContainer.className = "flex flex-wrap gap-2 list-none p-0 my-1"

  data.genre.forEach((g) => {
    const badge = document.createElement('li')
    badge.className = "text-xs px-3 py-1 rounded-full border border-gray-500 text-gray-300"
    badge.textContent = g
    tagsContainer.appendChild(badge)
  })

  const ratingContainer = document.createElement('div')
  ratingContainer.className = "flex items-center gap-2"

  const imdbBadge = document.createElement('span')
  imdbBadge.className = "bg-amber-400 text-black font-extrabold text-xs px-1.5 py-0.5 rounded"
  imdbBadge.textContent = 'IMDb'

  const ratingVal = document.createElement('span')
  ratingVal.className = "text-sm font-semibold text-gray-200"
  ratingVal.textContent = `${data.imdb ? Number(data.imdb).toFixed(2) : 'N/A'} ⭐`

  ratingContainer.append(imdbBadge, ratingVal)

  const description = document.createElement('p')
  description.className = "text-gray-400 text-sm leading-relaxed w-full"
  description.textContent = data.description

  const metaContainer = document.createElement('div')
  metaContainer.className = "text-sm space-y-1 text-gray-300 border-t border-gray-800 pt-3"

  const directorParagraph = document.createElement('p')
  directorParagraph.className = "text-gray-400"
  const directorLabel = document.createElement('span')
  directorLabel.className = "text-gray-200 font-medium"
  directorLabel.textContent = 'Director : '
  directorParagraph.append(directorLabel, data.director.length > 1 ? data.director.join(', ') : data.director)

  const castParagraph = document.createElement('p')
  castParagraph.className = "text-gray-400"
  const castLabel = document.createElement('span')
  castLabel.className = "text-gray-200 font-medium"
  castLabel.textContent = 'Cast : '
  castParagraph.append(castLabel, data.casting.length > 1 ? data.casting.join(', ') : data.casting)

  metaContainer.append(directorParagraph, castParagraph)

  const btnWrapper = document.createElement('div')
  btnWrapper.className = "flex flex-wrap items-center gap-3 mt-2"

  const watchlistButton = document.createElement('button')
  watchlistButton.className = "bg-transparent border border-white text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-white/10 transition uppercase tracking-wider cursor-pointer"
  watchlistButton.textContent = 'ADD TO WATCHLIST'
  btnWrapper.appendChild(watchlistButton)

  contentContainer.append(title, tagsContainer, ratingContainer, description, metaContainer, btnWrapper)
  cardWrapper.append(posterContainer, contentContainer)

  container.appendChild(cardWrapper)
}

renderData()