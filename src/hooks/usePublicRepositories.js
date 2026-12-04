import { useEffect, useState } from 'react'
import { contactDetails } from '../data/socialLinks.js'
import { githubRepositorySnapshot } from '../data/githubRepositorySnapshot.js'

const cacheKey = 'hasnat-public-github-repositories-v1'
const cacheDuration = 30 * 60 * 1000
const pageSize = 100

function readCache() {
  try {
    const saved = window.localStorage.getItem(cacheKey)
    if (!saved) {
      return {
        value: { repositories: githubRepositorySnapshot, fetchedAt: null, source: 'snapshot' },
        warning: 'Showing the verified repository snapshot while live GitHub data loads.',
      }
    }

    const value = JSON.parse(saved)
    if (Array.isArray(value.repositories) && Number.isFinite(value.fetchedAt)) {
      return { value, warning: '' }
    }

    window.localStorage.removeItem(cacheKey)
    return {
      value: { repositories: githubRepositorySnapshot, fetchedAt: null, source: 'snapshot' },
      warning: 'The saved GitHub cache was invalid; showing the verified snapshot while live data loads.',
    }
  } catch {
    return {
      value: { repositories: githubRepositorySnapshot, fetchedAt: null, source: 'snapshot' },
      warning: 'Browser storage is unavailable; showing the verified snapshot while live data loads.',
    }
  }
}

function saveCache(repositories, fetchedAt) {
  try {
    window.localStorage.setItem(cacheKey, JSON.stringify({ repositories, fetchedAt }))
    return ''
  } catch {
    return 'Browser storage is unavailable; repositories will not be cached.'
  }
}

function normalizeRepository(repository) {
  return {
    id: repository.id,
    name: repository.name,
    description: repository.description || '',
    language: repository.language || '',
    stars: Number(repository.stargazers_count) || 0,
    forks: Number(repository.forks_count) || 0,
    updatedAt: repository.updated_at,
    url: repository.html_url,
    homepage: repository.homepage || '',
    topics: Array.isArray(repository.topics) ? repository.topics : [],
  }
}

async function fetchPublicRepositories(signal) {
  const repositories = []
  let page = 1

  while (true) {
    const url = new URL(`https://api.github.com/users/${encodeURIComponent(contactDetails.githubUsername)}/repos`)
    url.searchParams.set('per_page', String(pageSize))
    url.searchParams.set('page', String(page))
    url.searchParams.set('sort', 'updated')

    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    })

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        const resetTimestamp = Number(response.headers.get('x-ratelimit-reset'))
        const resetHint = resetTimestamp
          ? ` Try again after ${new Date(resetTimestamp * 1000).toLocaleTimeString()}.`
          : ' Please wait before retrying.'
        throw new Error(`GitHub temporarily rate-limited the public repository request.${resetHint}`)
      }

      throw new Error(`GitHub could not return repositories (HTTP ${response.status}).`)
    }

    const pageResults = await response.json()
    if (!Array.isArray(pageResults)) {
      throw new Error('GitHub returned an unexpected repository response.')
    }

    repositories.push(...pageResults.map(normalizeRepository))
    if (pageResults.length < pageSize) return repositories
    page += 1
  }
}

function usePublicRepositories() {
  const [retryCount, setRetryCount] = useState(0)
  const [state, setState] = useState({
    repositories: [],
    loading: true,
    refreshing: false,
    stale: false,
    error: '',
    warning: '',
    fetchedAt: null,
  })

  useEffect(() => {
    const { value: cached, warning: cacheReadWarning } = readCache()
    const hasCachedRepositories = Boolean(cached?.repositories?.length)
    const cacheIsFresh = hasCachedRepositories &&
      Number.isFinite(cached.fetchedAt) &&
      Date.now() - cached.fetchedAt < cacheDuration
    const controller = new AbortController()

    setState({
      repositories: cached?.repositories || [],
      loading: !hasCachedRepositories,
      refreshing: hasCachedRepositories && !cacheIsFresh,
      stale: hasCachedRepositories && !cacheIsFresh && cached.source !== 'snapshot',
      error: '',
      warning: cacheReadWarning,
      fetchedAt: cached?.fetchedAt || null,
    })

    if (cacheIsFresh) return () => controller.abort()

    async function loadRepositories() {
      try {
        const repositories = await fetchPublicRepositories(controller.signal)
        const fetchedAt = Date.now()
        const cacheWarning = saveCache(repositories, fetchedAt)

        setState({
          repositories,
          loading: false,
          refreshing: false,
          stale: false,
          error: '',
          warning: cacheWarning,
          fetchedAt,
        })
      } catch (error) {
        if (error.name === 'AbortError') return

        setState((current) => ({
          ...current,
          loading: false,
          refreshing: false,
          stale: current.repositories.length > 0,
          error: error.message || 'Repositories could not be loaded from GitHub.',
          warning: cacheReadWarning,
        }))
      }
    }

    loadRepositories()
    return () => controller.abort()
  }, [retryCount])

  return {
    ...state,
    retry: () => setRetryCount((count) => count + 1),
  }
}

export default usePublicRepositories
