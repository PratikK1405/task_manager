import axios from 'axios'
import { supabase } from './supabaseClient'

const API_URL = import.meta.env.VITE_API_URL

const getAuthHeader = async () => {
  const { data } = await supabase.auth.getSession()
  const token = data.session?.access_token
  return { Authorization: `Bearer ${token}` }
}

export const getTasks = async () => {
  const headers = await getAuthHeader()
  const res = await axios.get(`${API_URL}/tasks/`, { headers })
  return res.data
}

export const createTask = async (task) => {
  const headers = await getAuthHeader()
  const res = await axios.post(`${API_URL}/tasks/`, task, { headers })
  return res.data
}

export const updateTask = async (id, task) => {
  const headers = await getAuthHeader()
  const res = await axios.put(`${API_URL}/tasks/${id}`, task, { headers })
  return res.data
}

export const deleteTask = async (id) => {
  const headers = await getAuthHeader()
  const res = await axios.delete(`${API_URL}/tasks/${id}`, { headers })
  return res.data
}