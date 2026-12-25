-- The official course list of FIMK, "Shkenca Kompjuterike dhe Inxhinieri" BSc, study plan 2026-2031.
-- Source, read on 25.12.2026:
-- https://umib.net/fakulteti-inxhinierise-mekanike-dhe-kompjuterike/syllabusi-informatike-inxhinierike/
--
-- Codes, names, ECTS, semester and status are copied as they are written there. Of the elective
-- courses a student takes only as many as are needed for 30 ECTS in a semester.
-- Older plans have other courses and get their own program row.

INSERT INTO faculties (code, name)
VALUES ('fimk', 'Fakulteti i Inxhinierisë Mekanike dhe Kompjuterike')
ON CONFLICT DO NOTHING;

INSERT INTO programs (faculty_id, name, level, study_plan, semester_count)
SELECT id, 'Shkenca Kompjuterike dhe Inxhinieri', 'bachelor', '2026-2031', 6
FROM faculties WHERE code = 'fimk'
ON CONFLICT DO NOTHING;

WITH program AS (
  SELECT p.id FROM programs p JOIN faculties f ON f.id = p.faculty_id
  WHERE f.code = 'fimk' AND p.name = 'Shkenca Kompjuterike dhe Inxhinieri'
    AND p.level = 'bachelor' AND p.study_plan = '2026-2031'
),
official (code, name, ects, study_semester, kind) AS (
  VALUES
    ('101SHKI', 'Matematikë I', 7, 1, 'obligative'),
    ('102SHKI', 'Fizikë Inxhinierike', 6, 1, 'obligative'),
    ('103SHKI', 'Hyrje në Shkenca Kompjuterike', 6, 1, 'obligative'),
    ('104SHKI', 'Interneti dhe Web Teknologjitë', 7, 1, 'obligative'),
    ('105SHKI', 'Anglisht për Inxhinierë', 4, 1, 'obligative'),
    ('106SHKI', 'Matematikë II', 6, 2, 'obligative'),
    ('107SHKI', 'Kompjuterikë I', 6, 2, 'obligative'),
    ('108SHKI', 'Bazat e Inxhinierisë Elektrike', 5, 2, 'obligative'),
    ('109SHKI', 'Shkathësi Komunikuese', 5, 2, 'obligative'),
    ('110SHKI', 'Bazat e Inteligjencës Artificiale', 4, 2, 'zgjedhore'),
    ('111SHKI', 'Dizajnimi me Ndihmën e Kompjuterit – CAD', 4, 2, 'zgjedhore'),
    ('112SHKI', 'Siguria e të Dhënave', 4, 2, 'zgjedhore'),
    ('113SHKI', 'Bazat e Mekatronikës', 4, 2, 'zgjedhore'),
    ('201SHKI', 'Kompjuterikë II', 6, 3, 'obligative'),
    ('202SHKI', 'Sistemet e Bazës së të Dhënave', 5, 3, 'obligative'),
    ('203SHKI', 'Elektronikë', 5, 3, 'obligative'),
    ('204SHKI', 'Matematikë Diskrete', 5, 3, 'obligative'),
    ('205SHKI', 'Arkitektura dhe Organizimi i Kompjuterëve', 5, 3, 'obligative'),
    ('206SHKI', 'Menaxhimi i Projekteve të TI-së', 4, 3, 'zgjedhore'),
    ('207SHKI', 'Inxhinieria me Ndihmën e Kompjuterit dhe Industria 5.0', 4, 3, 'zgjedhore'),
    ('208SHKI', 'Ndërveprimi Njeri–Kompjuter', 4, 3, 'zgjedhore'),
    ('209SHKI', 'Përpunimi i Gjuhës Natyrore', 4, 3, 'zgjedhore'),
    ('210SHKI', 'Inxhinieri Softuerike', 5, 4, 'obligative'),
    ('211SHKI', 'Sistemet Operative', 5, 4, 'obligative'),
    ('212SHKI', 'Mikroprocesorët dhe Mikrokompjuterët', 5, 4, 'obligative'),
    ('213SHKI', 'Statistikë', 5, 4, 'obligative'),
    ('214SHKI', 'Inteligjenca e Biznesit', 5, 4, 'zgjedhore'),
    ('215SHKI', 'Matjet dhe Sistemet e Mbledhjes së të Dhënave', 5, 4, 'zgjedhore'),
    ('216SHKI', 'Ndërmarrësia Digjitale dhe Inovacioni', 5, 4, 'zgjedhore'),
    ('217SHKI', 'IA Gjenerative', 5, 4, 'zgjedhore'),
    ('301SHKI', 'Rrjetat Kompjuterike', 6, 5, 'obligative'),
    ('302SHKI', 'Përpunimi i Big Data', 4, 5, 'obligative'),
    ('303SHKI', 'Zhvillimi i Aplikacioneve Mobile', 5, 5, 'obligative'),
    ('304SHKI', 'Bazat Moderne të të Dhënave', 6, 5, 'obligative'),
    ('305SHKI', 'Siguria Kibernetike', 5, 5, 'obligative'),
    ('306SHKI', 'Sistemi Informatik i Kontabilitetit', 4, 5, 'zgjedhore'),
    ('307SHKI', 'Grafikë Kompjuterike dhe Multimedia', 4, 5, 'zgjedhore'),
    ('308SHKI', 'Web3 dhe Blockchain', 4, 5, 'zgjedhore'),
    ('309SHKI', 'Zhvillimi i Lojërave', 4, 5, 'zgjedhore'),
    ('310SHKI', 'Programimi i Avancuar', 6, 6, 'obligative'),
    ('311SHKI', 'Kurs Laboratorik', 7, 6, 'obligative'),
    ('312SHKI', 'Tema e Diplomës', 7, 6, 'obligative'),
    ('313SHKI', 'Web Programimi', 5, 6, 'obligative'),
    ('314SHKI', 'Analiza e Algoritmeve', 5, 6, 'zgjedhore'),
    ('315SHKI', 'Etika, Ligji dhe Teknologjia', 5, 6, 'zgjedhore'),
    ('316SHKI', 'Modelet e Mëdha Gjuhësore', 5, 6, 'zgjedhore'),
    ('317SHKI', 'Cloud Computing dhe DevOps', 5, 6, 'zgjedhore')
),
-- Running this twice adds nothing twice.
added AS (
  INSERT INTO courses (code, name, ects)
  SELECT o.code, o.name, o.ects FROM official o
  WHERE NOT EXISTS (
    SELECT 1 FROM program_courses pc JOIN courses c ON c.id = pc.course_id
    WHERE pc.program_id = (SELECT id FROM program) AND c.code = o.code
  )
  RETURNING id, code
)
INSERT INTO program_courses (program_id, course_id, study_semester, kind)
SELECT program.id, added.id, official.study_semester, official.kind
FROM added JOIN official USING (code) CROSS JOIN program;
