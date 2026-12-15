/*
  N.E.X.U.S. STUDY DATA
  ---------------------
  Edit this file to fill the study modules (timetable, deadlines, flashcards, focus timer),
  or use the visual editor (works on phone and PC): https://billyjux.github.io/nexus-system-hud/editor/
  Keep the "STUDY = " at the top; everything after it is normal JSON.

  You can also put the same content online (for example a GitHub Gist) and paste its
  "Raw" link in Lively -> Customise -> "Study data link". The online copy then wins,
  and the wallpaper re-reads it every 10 minutes, so you can edit it from your phone.

  Days:  Mon Tue Wed Thu Fri Sat Sun   (French also works: Lun Mar Mer Jeu Ven Sam Dim)
  Times: 24h "HH:MM"     Dates: "YYYY-MM-DD"

  "changes" are one-off changes for a single date, on top of the weekly timetable:
    { "date": "2026-12-17", "cancel": "Physics" }                      cancel that class on that day
    { "date": "2026-12-17", "cancel": "Physics", "start": "09:00" }    only the 09:00 session
    { "date": "2026-12-18", "start": "14:00", "end": "16:00", "course": "Physics (make-up)", "room": "B12" }   extra or moved session
  Past changes are ignored automatically.
*/
STUDY = {
  "timetable": [
    { "day": "Mon", "start": "08:30", "end": "10:30", "course": "Mathematics", "room": "A101" },
    { "day": "Mon", "start": "10:45", "end": "12:45", "course": "Programming", "room": "Lab 2" },
    { "day": "Tue", "start": "09:00", "end": "11:00", "course": "Physics", "room": "B12" },
    { "day": "Wed", "start": "14:00", "end": "16:00", "course": "Electronics", "room": "Lab 1" },
    { "day": "Thu", "start": "08:30", "end": "10:30", "course": "English", "room": "C05" },
    { "day": "Fri", "start": "10:00", "end": "12:00", "course": "Project work", "room": "Lab 3" }
  ],

  "changes": [
  ],

  "deadlines": [
    { "title": "Math homework", "date": "2026-12-18", "time": "23:59" },
    { "title": "Physics lab report", "date": "2026-12-22" },
    { "title": "Final exams start", "date": "2027-01-12" }
  ],

  "flashcards": [
    { "deck": "Programming", "front": "What is a race condition?", "back": "A bug where the result depends on the timing of threads accessing shared data." },
    { "deck": "Programming", "front": "Big-O of binary search", "back": "O(log n) - the search space halves at every step." },
    { "deck": "Electronics", "front": "Ohm's law", "back": "U = R x I" },
    { "deck": "Electronics", "front": "What does a pull-up resistor do?", "back": "Keeps a digital input at a defined HIGH level when nothing drives it." },
    { "deck": "Physics", "front": "Newton's second law", "back": "F = m x a" }
  ],

  "focus": { "work": 25, "break": 5, "longBreak": 15, "longEvery": 4 }
}
