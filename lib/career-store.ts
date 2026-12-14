"use client"

import { useSyncExternalStore } from "react"

export interface CareerRecord {
  id: string
  score: number
  at: string
}

export interface CareerState {
  simulations: CareerRecord[]
  interviews: CareerRecord[]
}

const STORAGE_KEY = "proofera_career"
const CHANGE_EVENT = "proofera-career-change"
const EMPTY: CareerState = { simulations: [], interviews: [] }

let cachedRaw: string | null | undefined = undefined
let cachedState: CareerState = EMPTY

export function getCareer(): CareerState {
  if (typeof window === "undefined") {
    return EMPTY
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === cachedRaw) {
      return cachedState
    }
    cachedRaw = raw
    if (!raw) {
      cachedState = EMPTY
      return cachedState
    }
    const parsed = JSON.parse(raw) as Partial<CareerState>
    cachedState = {
      simulations: Array.isArray(parsed.simulations) ? parsed.simulations : [],
      interviews: Array.isArray(parsed.interviews) ? parsed.interviews : [],
    }
    return cachedState
  } catch {
    cachedState = EMPTY
    return cachedState
  }
}

function save(next: CareerState) {
  cachedState = next
  try {
    const serialized = JSON.stringify(next)
    window.localStorage.setItem(STORAGE_KEY, serialized)
    cachedRaw = serialized
  } catch {
    // Depolama kapalıysa yalnızca bellekte tutulur.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

function upsert(list: CareerRecord[], record: CareerRecord): CareerRecord[] {
  return [...list.filter((item) => item.id !== record.id), record]
}

export function recordSimulation(id: string, score: number) {
  const state = getCareer()
  save({ ...state, simulations: upsert(state.simulations, { id, score, at: new Date().toISOString() }) })
}

export function recordInterview(id: string, score: number) {
  const state = getCareer()
  save({ ...state, interviews: upsert(state.interviews, { id, score, at: new Date().toISOString() }) })
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {}
  }
  window.addEventListener("storage", callback)
  window.addEventListener(CHANGE_EVENT, callback)
  return () => {
    window.removeEventListener("storage", callback)
    window.removeEventListener(CHANGE_EVENT, callback)
  }
}

export function useCareer(): CareerState {
  return useSyncExternalStore(subscribe, getCareer, () => EMPTY)
}
