-- Seed: 14 books matching the frontend dummy data (chapter-react/apps/store).

INSERT INTO books (title, author, publisher, price, color, subject, stock, is_bestseller) VALUES
('ETS TOEIC RC 1000',      'ETS',                'ETS',          18000, 'ink',     'TOEIC', 100, TRUE),
('YBM TOEIC 750+',          'YBM 편집부',         'YBM',          16500, 'deepRed', 'TOEIC', 80,  TRUE),
('해커스 TOEIC RC',          '해커스 연구소',      '해커스',        17000, 'terra',   'TOEIC', 60,  FALSE),
('시나공 JLPT N2',           '길벗 편집팀',        '시나공',        14000, 'sage',    'JLPT',  50,  FALSE),
('길벗이지톡 HSK 4급',         '길벗이지톡',         '길벗이지톡',     15000, 'olive',   'HSK',   40,  FALSE),
('시원스쿨 토플 Writing',    '시원스쿨랩',         '시원스쿨',      19000, 'slate',   'TOEFL', 30,  FALSE),
('ETS TOEIC LC 공식서',     'ETS',                'ETS',          18000, 'ink',     'TOEIC', 90,  FALSE),
('해커스 JLPT N3',           '해커스 일본어',      '해커스',        13500, 'terra',   'JLPT',  45,  FALSE),
('YBM TOEFL Reading',       'YBM 편집부',         'YBM',          20000, 'deepRed', 'TOEFL', 35,  FALSE),
('시나공 HSK 5급',            '길벗 편집팀',        '시나공',        16000, 'sage',    'HSK',   28,  FALSE),
('파고다 TOEIC VOCA',        '파고다 어학원',      '파고다',        12000, 'slate',   'VOCA',  120, FALSE),
('길벗이지톡 스페인어',      '길벗이지톡',         '길벗이지톡',     14500, 'olive',   '어학',   25,  FALSE),
('해커스 TOEIC 실전 모의',  '해커스 연구소',      '해커스',        17500, 'terra',   'TOEIC', 70,  TRUE),
('YBM JLPT N1 특급',         'YBM 편집부',         'YBM',          21000, 'deepRed', 'JLPT',  20,  FALSE);
