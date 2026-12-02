// Everything the page says that may change. Figures come from the product's own test records; each one names its limits.
export const PRODUCT_URL = 'https://flint.sundram.tech/'
export const CONTACT_EMAIL = '' // set to the address people should write to; the contact buttons appear only when this is set

export type Example = {
  who: string
  question: string
  read: string
  steps: string[]
  columns?: string[]
  rows?: string[][]
  marked?: number // the column whose figures carry the highlighter
  seats?: boolean
  check: string
  cannot?: string
}

export const EXAMPLES: Example[] = [
  {
    who: 'Exam cell',
    question: 'Seat everyone writing on 8 December afternoon in the halls, in hall order, so students of the same course do not sit side by side.',
    read: 'Afternoon is the AN session. Everyone registered for a course with its exam then gets one seat, hall by hall, with neighbours from different courses.',
    steps: ['Found the 20 courses with an exam in that session', 'Took their 2,453 registrations', 'Filled the halls in hall order, alternating courses'],
    columns: ['Hall', 'Seats', 'Seated', 'Courses in the hall'],
    rows: [['E1-101', '60', '60', 'CSE101, CSE301'], ['E1-102', '60', '60', 'CSE101, CSE301, ECE101'], ['E1-103', '60', '60', '6 courses'], ['E1-104', '60', '60', '6 courses'], ['and the halls after these', '', '', '']],
    marked: 2,
    seats: true,
    check: 'Checked: 2,453 seated, none left over, no hall over its seats, no two neighbours writing the same course.',
  },
  {
    who: 'Tutor',
    question: 'Split third year IT section A into project teams of 4, balanced on CGPA and gender.',
    read: 'The 30 students of IT, year 3, section A, in teams of 4 with average CGPA kept close and a fair mix in each team.',
    steps: ['Found the 30 students of the section', 'Dealt them into 8 teams and swapped members until the averages were close'],
    columns: ['Team', 'Members', 'Average CGPA', 'Women / men'],
    rows: [['Team 1', '3', '7.17', '1 / 2'], ['Team 2', '3', '7.17', '1 / 2'], ['Team 3', '4', '7.21', '2 / 2'], ['Team 4', '4', '7.20', '2 / 2'], ['and 4 more teams', '', '', '']],
    marked: 2,
    check: 'Checked: all 30 in exactly one team; team averages run from 7.16 to 7.21. A more even split may exist.',
  },
  {
    who: 'Class teacher',
    question: 'Which students are below 75% attendance in three or more of their courses?',
    read: 'For each student and course, classes attended out of classes held; then the students with three or more courses under 75%.',
    steps: ['Worked out the percentage for 24,474 student-course rows', 'Kept the rows under 75%', 'Counted them for each student and kept those with 3 or more'],
    columns: ['Roll no', 'Courses under 75%', 'Lowest', 'Course'],
    rows: [['22AIDS104', '5', '50.0%', 'AIDS402'], ['25CSE150', '4', '61.5%', 'CSE104'], ['24CSE008', '4', '56.4%', 'CSE204'], ['24CSE052', '4', '63.2%', 'CSE205'], ['and 390 more students', '', '', '']],
    marked: 1,
    check: 'Worked out from the attendance table alone. Nothing was changed.',
  },
  {
    who: 'Office',
    question: 'Which students have library fines pending?',
    read: '',
    steps: [],
    check: '',
    cannot: 'I cannot answer this. None of the tables you have given holds library fines. The tables I can read are students, courses, registrations, marks, attendance, fee accounts, faculty, teaching and halls.',
  },
]

export const STEPS = [
  { title: 'Bring your data', text: 'Upload the spreadsheets you already keep, or let FLINT read your existing database through a read-only connection. It never writes to your system.' },
  { title: 'Ask in your own words', text: 'Type the question the way you would say it to a colleague. If it can be read two ways, FLINT asks you which one you mean before working anything out.' },
  { title: 'Get a sheet you can check', text: 'The answer comes as a PDF or an Excel file, with a line saying how your question was read and what was checked. You decide what to do with it.' },
]

export const ASKS = [
  { place: 'Colleges, first', items: ['Seat an exam across halls, with courses mixed', 'Split a class into balanced project teams', 'Who is short of attendance, and in which courses', 'Fee still pending, by department or by student', 'Top students of each department; courses with no faculty yet'] },
  { place: 'Operations', items: ['Delivery routes for a day of orders and a fleet', 'Which order goes to which store or rider', 'A machine schedule for a set of jobs', 'Next month from the last three years', 'How many boxes or vehicles a load needs'] },
]

export const MEASURED = [
  { what: 'College questions answered from a sentence', figure: '35 of 37', detail: 'None answered wrongly; 2 were declined. One pass on an invented college of 5,040 students, with questions we wrote ourselves.' },
  { what: 'Delivery routes against the best-known distances', figure: '0.82% above', detail: 'Average over 37 public CVRPLIB instances at 10 seconds each. Google OR-Tools measured 3.23% in the same test.' },
  { what: 'Forecasts on the M4 competition data', figure: 'sMAPE 8.83', detail: '4,773 series. The competition benchmark Naive2 scored 9.84 and AutoETS 9.20; lower is better.' },
  { what: 'Teams of 5 across a whole college', figure: '5.4 seconds', detail: '5,040 students, worked out and checked on our test database.' },
]

export const PROMISES = [
  { title: 'It reads. It does not act.', text: 'FLINT works things out and reports. Sending a message or changing a record is listed as not carried out, for a person to do.' },
  { title: 'It says how it read you.', text: 'Every sheet states in one line what your question was taken to mean, so a misreading shows before anyone relies on it.' },
  { title: 'It says when it cannot.', text: 'If your data does not hold the answer, FLINT says so and names what it can read. It does not fill the gap.' },
  { title: 'Arithmetic is done by code.', text: 'The language model only plans the steps. Counting, matching, seating and routing are ordinary programs, each followed by a separate check.' },
]

export const SOURCES = ['PostgreSQL', 'MySQL', 'MariaDB', 'SQL Server', 'Oracle', 'SQLite', 'MongoDB', 'JSON and OData services', 'Excel and CSV files']
