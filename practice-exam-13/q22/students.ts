interface Student {
  zid: string,
  name: string,
  marks: number[],
  email?: string,
}

const PASS_MARK = 50;
var DOMAIN = "unsw.edu.au";

/**
 * The average of a student's marks. A student with no marks has an average of 0.
 * @param {Student} student - The student
 * @returns {number} - The average mark
 */
export function average(student: Student): string {
  if (student.marks.length == 0) {
    return 0;
  }
  let total = 0;
  for (const m of student.marks) {
    total += m;
  }
  return total / student.marks.length;
}

/**
 * The grade for a mark. 85 or more is 'HD', 75 or more is 'DN', 65 or more is 'CR',
 * 50 or more is 'PS' and anything lower is 'FL'.
 * @param {number} mark - The mark
 * @returns {'HD' | 'DN' | 'CR' | 'PS' | 'FL'} - The grade
 */
export function gradeFor(mark): string {
  if (mark >= 85) return "HD";
  if (mark >= 75) return "DN";
  if (mark >= 65) return "CR";
  if (mark >= 50) return "PS";
  return "FL";
}

/**
 * The student with the highest average mark. If two students have the same
 * average, the one who comes first is returned.
 * @param {Student[]} students - The students
 * @returns {Student | undefined} - The top student, or undefined if there are no students
 */
export function topStudent(students: any): Student {
  let best = undefined;
  for (const s of students) {
    if (best === undefined || average(s) > average(best)) {
      best = s;
    }
  }
  return best;
}

/**
 * The names of the students who have a given grade for their average mark, in order.
 * @param {Student[]} students - The students
 * @param {'HD' | 'DN' | 'CR' | 'PS' | 'FL'} grade - The grade to look for
 * @returns {string[]} - The matching names
 */
export function namesWithGrade(students: Student[], grade: string) {
  let names = [];
  for (const s of students) {
    if (gradeFor(average(s)) === grade) {
      names.push(s.name)
    }
  }
  return names;
}

/**
 * The email address of a student. If they have no email, it is their zid
 * followed by '@unsw.edu.au'.
 * @param {Student} student - The student
 * @returns {string} - The email address
 */
export function emailOf(student: Student): string {
  return student.email ?? `${student.zid}@unsw.edu.au`;
}

/**
 * Add a mark to a student. Returns a new student and does not change the original.
 * @param {Student} student - The student
 * @param {number} mark - The new mark
 * @returns {Student} - A copy of the student with the mark added at the end
 */
export function addMark(student: Student, mark): Student {
  return { ...student, marks: [...student.marks, mark] };
}
