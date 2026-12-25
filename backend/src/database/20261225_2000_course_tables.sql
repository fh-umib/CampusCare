-- Shared course tables: faculties, programs, courses and what a student studies.
-- Schedule, changes, exams, rooms, groups and roles come in a later file.
--
-- A course (`courses`) stays the same every year. `course_offerings` is that course in one
-- semester. Schedules, exams, chats and documents should point to the offering, so a new
-- year never mixes with the old one.
--
-- `is_sample` marks invented data. Pages must show it as "Shembull".

CREATE TABLE IF NOT EXISTS faculties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(20) NOT NULL UNIQUE CHECK (code ~ '^[a-z][a-z0-9-]*$'),
  name VARCHAR(150) NOT NULL UNIQUE CHECK (char_length(trim(name)) > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- The same program has one row per study plan, because each plan has its own courses:
-- first-year students can follow a new plan while the older years finish the previous one.
CREATE TABLE IF NOT EXISTS programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  faculty_id UUID NOT NULL REFERENCES faculties(id),
  name VARCHAR(200) NOT NULL CHECK (char_length(trim(name)) > 0),
  level VARCHAR(20) NOT NULL CHECK (level IN ('bachelor', 'master')),
  study_plan VARCHAR(9) NOT NULL CHECK (study_plan ~ '^20[0-9]{2}(-20[0-9]{2})?$'),
  -- Empty when we have no source for it.
  semester_count SMALLINT CHECK (semester_count BETWEEN 1 AND 12),
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (faculty_id, name, level, study_plan)
);

-- No unique code or name: two programs may teach different courses with the same name.
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(200) NOT NULL CHECK (char_length(trim(name)) > 0),
  code VARCHAR(30),
  ects SMALLINT CHECK (ects BETWEEN 1 AND 60),
  is_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- One course can belong to several programs, in a different semester of study in each.
CREATE TABLE IF NOT EXISTS program_courses (
  program_id UUID NOT NULL REFERENCES programs(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  study_semester SMALLINT NOT NULL CHECK (study_semester BETWEEN 1 AND 12),
  kind VARCHAR(20) NOT NULL CHECK (kind IN ('obligative', 'zgjedhore')),
  PRIMARY KEY (program_id, course_id)
);
CREATE INDEX IF NOT EXISTS idx_program_courses_course ON program_courses(course_id);

CREATE TABLE IF NOT EXISTS semesters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  academic_year CHAR(7) NOT NULL CHECK (academic_year ~ '^20[0-9]{2}/[0-9]{2}$'),
  season VARCHAR(10) NOT NULL CHECK (season IN ('dimeror', 'veror')),
  starts_on DATE NOT NULL,
  -- Empty until the university publishes it.
  ends_on DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (academic_year, season),
  CHECK (ends_on > starts_on)
);

CREATE TABLE IF NOT EXISTS course_offerings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id),
  semester_id UUID NOT NULL REFERENCES semesters(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (course_id, semester_id)
);
CREATE INDEX IF NOT EXISTS idx_course_offerings_semester ON course_offerings(semester_id);

-- Both tables below are about one student. They disappear with the account.
CREATE TABLE IF NOT EXISTS student_programs (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  program_id UUID NOT NULL REFERENCES programs(id),
  study_year SMALLINT NOT NULL CHECK (study_year BETWEEN 1 AND 6),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_student_programs_program ON student_programs(program_id);

DROP TRIGGER IF EXISTS trg_student_programs_updated_at ON student_programs;
CREATE TRIGGER trg_student_programs_updated_at
BEFORE UPDATE ON student_programs
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TABLE IF NOT EXISTS enrolments (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  offering_id UUID NOT NULL REFERENCES course_offerings(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, offering_id)
);
CREATE INDEX IF NOT EXISTS idx_enrolments_offering ON enrolments(offering_id);
