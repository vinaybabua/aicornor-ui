import axiosClient from './axiosClient'

export async function fetchMLCourses() {
  const res = await axiosClient.get('/api/courses', { params: { track: 'ml' } })
  return res.data?.data?.courses ?? []
}

export async function fetchMLPosts() {
  const res = await axiosClient.get('/api/posts', { params: { track: 'ml' } })
  return res.data?.data?.posts ?? []
}

export async function fetchCourseById(id) {
  const res = await axiosClient.get(`/api/courses/${id}`)
  return res.data?.data ?? null
}
