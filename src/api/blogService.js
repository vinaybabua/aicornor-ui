import axiosClient from './axiosClient'

export async function fetchPosts(track) {
  const res = await axiosClient.get('/api/posts', { params: track ? { track } : {} })
  return res.data?.data?.posts ?? []
}

export async function fetchPostById(id) {
  const res = await axiosClient.get(`/api/posts/${id}`)
  return res.data?.data ?? null
}

export async function fetchTopPosts() {
  const res = await axiosClient.get('/api/posts/top')
  return res.data?.data ?? []
}
