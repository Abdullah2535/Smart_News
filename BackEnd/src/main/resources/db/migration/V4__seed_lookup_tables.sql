-- Seed categories matching final_crawler.py
INSERT IGNORE INTO category (id, name) VALUES
    (4, 'مصر'),
    (5, 'العالم'),
    (6, 'إقتصاد'),
    (7, 'رياضة');

-- Seed sentiments matching OllamaService.java (1=Positive, 2=Neutral, 3=Negative)
INSERT IGNORE INTO sentiment (id, type) VALUES
    (1, 'إيجابي'),
    (2, 'محايد'),
    (3, 'سلبي');