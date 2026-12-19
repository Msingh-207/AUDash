// localStorage keys are unchanged from the old site, so returning users keep their data.
const KEYS = {
  semester: 'selectedSem',
  subjects: 'audSelectedSubjects',
  timetable: 'cachedTimetableData',
}

const EVEN_SEMESTERS = new Set([2, 4, 6, 8])

function read(key, parse = true) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return null
    return parse ? JSON.parse(raw) : raw
  } catch {
    return null
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
  } catch {
    // storage unavailable (private mode etc.) — the app still works without it
  }
}

export const loadSemester = () => {
  const sem = read(KEYS.semester, false)
  const n = sem ? parseInt(sem, 10) : null
  if (n && !EVEN_SEMESTERS.has(n)) {
    // Odd-semester choices no longer match this timetable.
    try {
      localStorage.removeItem(KEYS.semester)
      localStorage.removeItem(KEYS.subjects)
      localStorage.removeItem(KEYS.timetable)
    } catch {
      // storage unavailable
    }
    return null
  }
  return n
}
export const saveSemester = (sem) => write(KEYS.semester, String(sem))
export const loadSubjects = () => read(KEYS.subjects) ?? []
export const saveSubjects = (subjects) => write(KEYS.subjects, subjects)
export const loadTimetable = () => read(KEYS.timetable) ?? []
export const saveTimetable = (timetable) => write(KEYS.timetable, timetable)

export const loadTheme = () => read('theme', false)
export const saveTheme = (theme) => write('theme', theme)
