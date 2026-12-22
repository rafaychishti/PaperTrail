-- M010: Seed Mathematics 9709 subject and Pure Mathematics 1 chapters.
-- Uses a DO block to avoid hardcoding UUIDs for FK references.

do $$
declare
  v_subject_id uuid;
begin
  insert into public.subjects (name, code, exam_board, level, syllabus_year)
  values ('Mathematics', '9709', 'Cambridge International AS & A Level', 'A Level', 2020)
  on conflict (code) do nothing;

  select id into v_subject_id from public.subjects where code = '9709';

  insert into public.chapters (subject_id, number, name, description, topics)
  values
    (v_subject_id, 1,  'Quadratics',          'Completing the square, discriminant, roots',                    array['Completing the square','Discriminant','Roots of quadratics']),
    (v_subject_id, 2,  'Functions',            'Domain, range, inverse and composite functions',               array['Domain and range','Inverse functions','Composite functions']),
    (v_subject_id, 3,  'Coordinate geometry',  'Lines, distances, midpoints, perpendicular bisectors',         array['Gradient','Midpoint','Perpendicular bisector','Circle equations']),
    (v_subject_id, 4,  'Circular measure',     'Radians, arc length, sector area',                            array['Radians','Arc length','Sector area']),
    (v_subject_id, 5,  'Trigonometry',         'Solving equations, identities, graphs',                       array['sin/cos/tan equations','Pythagorean identities','Graphs of trig functions']),
    (v_subject_id, 6,  'Series',               'Arithmetic and geometric progressions, binomial expansion',   array['Arithmetic progressions','Geometric progressions','Binomial expansion']),
    (v_subject_id, 7,  'Differentiation',      'Derivatives, stationary points, rates of change',            array['Chain rule','Product rule','Stationary points','Tangents and normals']),
    (v_subject_id, 8,  'Integration',          'Indefinite and definite integrals, area under curve',         array['Indefinite integrals','Definite integrals','Area under curve'])
  on conflict (subject_id, number) do nothing;
end;
$$;
