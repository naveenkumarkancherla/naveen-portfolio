-- =============================================================================
-- Seed data — Naveenkumar Kancherla
-- Run AFTER schema.sql. Re-runnable: clears content tables first (keeps messages).
-- Add real URLs / images later via the /admin panel.
-- =============================================================================

truncate table
  public.profile,
  public.skills,
  public.experience,
  public.projects,
  public.achievements,
  public.certifications,
  public.education,
  public.social_links
restart identity;

-- -------------------------------------------------------------- profile
insert into public.profile (name, title, tagline, bio, email, phone, location, languages)
values (
  'Naveenkumar Kancherla',
  'Software Engineer L1 · WMS · AI-driven Engineering · Supply Chain',
  'Building high-performance supply chain software — one clean commit at a time.',
  'I''m a Software Engineer at Shipsy working on the Warehouse Management System (WMS) product. I build scalable, high-performance web and mobile interfaces with Angular and Ionic, backed by Django/REST APIs. I follow a "functional-first, then optimized" philosophy, care deeply about code quality (SonarQube, peer reviews), and lean on AI-driven tooling to refactor and squeeze out performance. I''m actively expanding into backend engineering, and outside core WMS work I build side projects spanning AI chat apps, e-commerce platforms, and streaming clones.',
  'kancherlanaveenkumar574@gmail.com',
  '9704364602',
  'Bengaluru, Karnataka, India',
  array['English','Hindi','Telugu']
);

-- -------------------------------------------------------------- skills
insert into public.skills (category, name, proficiency, sort_order) values
  ('Languages','Java',90,1),
  ('Languages','Python',72,2),
  ('Languages','C',65,3),
  ('Languages','JavaScript',50,4),
  ('Languages','TypeScript',50,5),
  ('Frameworks','Angular',90,1),
  ('Frameworks','React',75,2),
  ('Frameworks','Django',65,3),
  ('Frameworks','Bootstrap',82,4),
  ('Frameworks','PrimeNG',80,5),
  ('Technologies','HTML',92,1),
  ('Technologies','CSS',88,2),
  ('Technologies','SQL',75,3),
  ('Technologies','MongoDB',68,4),
  ('Tools','Git',85,1),
  ('Tools','Linux',75,2),
  ('Tools','Windows',80,3);

-- -------------------------------------------------------------- experience
insert into public.experience (company, role, start_date, end_date, location, work_type, bullets, sort_order) values
  ('Shipsy','Software Engineer L1','May 2026',null,'Bengaluru, India','On-site',
   '["Spearheaded end-to-end development of scalable web applications using Angular for a high-performance Warehouse Management System (WMS); resolved 30+ critical bugs.","Engineered a suite of reusable Angular component libraries, improving UI consistency and accelerating frontend development cycles by 15%.","Maintained high code standards through peer reviews, SonarQube issue resolution, and AI-driven tooling for refactoring and performance optimization."]'::jsonb,
   1),
  ('Shipsy','Software Engineer','May 2025','April 2026','Bengaluru, India','On-site',
   '["Built and maintained responsive Angular web interfaces and Ionic / mobile modules.","Supported REST API / Django backend services; identified and resolved critical cross-platform bugs."]'::jsonb,
   2),
  ('Shipsy','SDE Intern','May 2024','April 2025','Bengaluru, India','On-site',
   '["Focused on the inbound side of the WMS; built UI features and resolved client issues across web and mobile using Angular."]'::jsonb,
   3),
  ('raise.digital','UI Developer / Frontend Intern','2023','2023',null,'Internship',
   '["Completed frontend internship certification and delivered practical UI project work."]'::jsonb,
   4);

-- -------------------------------------------------------------- projects
insert into public.projects (title, description, tech_tags, featured, sort_order) values
  ('Chat Application',
   'A real-time chat app with a FastAPI backend, integrated with Google Gemini AI for intelligent responses and a clean, well-structured API design.',
   array['FastAPI','Python','Gemini AI','WebSockets'], true, 1),
  ('HavenShopping — E-Commerce Platform',
   'A full e-commerce platform with secure transactions, a rich product catalog, and cart/checkout flows — built end to end on the MERN stack.',
   array['React','Express','MongoDB','Node.js'], true, 2),
  ('WatchHaven — Streaming Site',
   'A Netflix-style streaming experience with an extensive movie/TV library, dynamic rows, and smooth, responsive browsing.',
   array['React','TMDB API','CSS'], true, 3),
  ('Angular Weather Application',
   'Search any city for real-time weather data through an intuitive, fully responsive interface.',
   array['Angular','TypeScript','REST API'], false, 4),
  ('College Management System',
   'A multi-role login system (student / faculty / admin) with tailored dashboards and permissions for each role.',
   array['Java','SQL','Web'], false, 5),
  ('Netflix Clone',
   'A UI clone of Netflix focused on layout, hero banners, and responsive media rows.',
   array['React','CSS'], false, 6),
  ('Quiz Application',
   'An interactive quiz app with scoring, timers, and question navigation.',
   array['JavaScript','HTML','CSS'], false, 7),
  ('GPA Calculator',
   'A clean utility to compute GPA/CGPA across courses with weighted credits.',
   array['JavaScript','HTML','CSS'], false, 8);

-- -------------------------------------------------------------- achievements
insert into public.achievements (title, year, description, sort_order) values
  ('National Award','2015','Won awards at district, state, and national levels; selected for the Japan Sakura Science Program.',1),
  ('Prathibha Puraskar','2016','Awarded by the Chief Minister of Andhra Pradesh for notable achievement.',2),
  ('Ashoka Youth Venturer Fellowship',null,'Selected for demonstrating leadership and measurable social impact.',3),
  ('Child Rights Role Model Award',null,'Recognised by the CRY organization for advocacy on child rights.',4);

-- -------------------------------------------------------------- certifications
insert into public.certifications (title, issuer_year, sort_order) values
  ('Java Programming','2022–2023',1),
  ('MERN Stack Certification','SURE Trust',2),
  ('Frontend Internship Certification','raise.digital',3),
  ('National Level Science Fair Merit Certificate','Government of India',4);

-- -------------------------------------------------------------- education
insert into public.education (degree, institution, duration, score, sort_order) values
  ('B.Tech, Computer Science & Engineering','RGUKT, RK Valley','2021 – 2025','CGPA 9.0',1),
  ('Intermediate (PUC), MPC','RGUKT, RK Valley','2019 – 2021','CGPA 9.42',2),
  ('SSC (10th)','Hope Municipal High School','2019','CGPA 9.8',3);

-- -------------------------------------------------------------- social links
insert into public.social_links (label, url, icon, sort_order) values
  ('GitHub','https://github.com/naveenkumarkancherla','github',1),
  ('LinkedIn','https://www.linkedin.com/in/naveenkumar-kancherla-71585a1b5/','linkedin',2),
  ('LeetCode','https://leetcode.com/u/kancherla191099/','code',3),
  ('Instagram','https://www.instagram.com/_naveen_kancherla/','instagram',4);
