-- LearnVerse full setup for phpMyAdmin / XAMPP
-- Generated file including schema and seed data.

CREATE DATABASE IF NOT EXISTS learnverse CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE learnverse;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS enrollments;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS sessions;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS courses;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE courses (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(255) NOT NULL UNIQUE,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL,
  instructor VARCHAR(120) NOT NULL,
  rating DECIMAL(3,2) NOT NULL DEFAULT 0,
  reviews_count INT UNSIGNED NOT NULL DEFAULT 0,
  price DECIMAL(10,2) NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  enrolled_count INT UNSIGNED NOT NULL DEFAULT 0,
  duration_hours INT UNSIGNED NOT NULL DEFAULT 1,
  level ENUM('Beginner', 'Intermediate', 'Advanced', 'All Levels') NOT NULL DEFAULT 'Beginner',
  language VARCHAR(40) NOT NULL DEFAULT 'English',
  certificate_included TINYINT(1) NOT NULL DEFAULT 1,
  description TEXT NOT NULL,
  thumbnail_emoji VARCHAR(8) NOT NULL,
  thumbnail_gradient VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE sessions (
  session_id VARCHAR(128) COLLATE utf8mb4_bin NOT NULL,
  expires INT UNSIGNED NOT NULL,
  data MEDIUMTEXT COLLATE utf8mb4_bin,
  PRIMARY KEY (session_id),
  KEY sessions_expires_idx (expires)
) ENGINE=InnoDB;

CREATE TABLE cart_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  course_id INT UNSIGNED NOT NULL,
  quantity INT UNSIGNED NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_cart_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_cart_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  UNIQUE KEY uq_cart_user_course (user_id, course_id)
) ENGINE=InnoDB;

CREATE TABLE orders (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  order_number VARCHAR(40) NOT NULL UNIQUE,
  status ENUM('pending', 'paid', 'failed') NOT NULL DEFAULT 'pending',
  subtotal DECIMAL(10,2) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'USD',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE order_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT UNSIGNED NOT NULL,
  course_id INT UNSIGNED NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  quantity INT UNSIGNED NOT NULL DEFAULT 1,
  line_total DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_order_items_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id BIGINT UNSIGNED NULL,
  user_id INT UNSIGNED NOT NULL,
  provider VARCHAR(32) NOT NULL DEFAULT 'demo',
  payment_type ENUM('buy_now', 'cart') NOT NULL,
  status ENUM('approved', 'declined', 'invalid') NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'USD',
  transaction_reference VARCHAR(80) NOT NULL UNIQUE,
  card_holder VARCHAR(120) NOT NULL,
  card_last4 CHAR(4) NOT NULL,
  failure_reason VARCHAR(255) NULL,
  request_payload JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_payments_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE SET NULL,
  CONSTRAINT fk_payments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE enrollments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  course_id INT UNSIGNED NOT NULL,
  order_item_id BIGINT UNSIGNED NULL,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_enrollments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_enrollments_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  CONSTRAINT fk_enrollments_order_item FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE SET NULL,
  UNIQUE KEY uq_enrollment_user_course (user_id, course_id)
) ENGINE=InnoDB;

USE learnverse;

INSERT INTO courses (
  slug,
  title,
  category,
  instructor,
  rating,
  reviews_count,
  price,
  original_price,
  enrolled_count,
  duration_hours,
  level,
  language,
  certificate_included,
  description,
  thumbnail_emoji,
  thumbnail_gradient
)
VALUES
  (
    'complete-web-development-bootcamp',
    'The Complete Web Development Bootcamp',
    'development',
    'Dr. Angela Yu',
    4.80,
    12450,
    49.99,
    199.99,
    18320,
    63,
    'Beginner',
    'English',
    1,
    'Become a full-stack web developer with one practical path covering HTML, CSS, JavaScript, Node.js, React, SQL, APIs, and deployment.',
    '💻',
    'linear-gradient(135deg, #6C5CE7, #A29BFE)'
  ),
  (
    'ui-ux-design-masterclass-figma',
    'UI/UX Design Masterclass: Design System & Figma',
    'design',
    'Sarah Chen',
    4.90,
    8730,
    39.99,
    149.99,
    12540,
    42,
    'All Levels',
    'English',
    1,
    'Learn modern UI/UX from research to polished prototypes. Build production-ready design systems in Figma with components and variants.',
    '🎨',
    'linear-gradient(135deg, #FD79A8, #FAB1A0)'
  ),
  (
    'python-data-science-machine-learning',
    'Python for Data Science & Machine Learning',
    'data-science',
    'Jose Portilla',
    4.70,
    15200,
    59.99,
    229.99,
    22100,
    78,
    'Intermediate',
    'English',
    1,
    'Master Python, NumPy, Pandas, data visualization, machine learning workflows, and real-world model deployment projects.',
    '📊',
    'linear-gradient(135deg, #00CEC9, #55EFC4)'
  ),
  (
    'digital-marketing-strategy-zero-to-hero',
    'Digital Marketing Strategy: From Zero to Hero',
    'marketing',
    'Mark Thompson',
    4.60,
    6890,
    34.99,
    129.99,
    9870,
    38,
    'Beginner',
    'English',
    1,
    'Build a complete digital marketing engine with SEO, social campaigns, paid ads, email funnels, and conversion analytics.',
    '📣',
    'linear-gradient(135deg, #FDCB6E, #F9CA24)'
  ),
  (
    'business-strategy-and-entrepreneurship',
    'Business Strategy & Entrepreneurship',
    'business',
    'Alex Rivera',
    4.80,
    5430,
    44.99,
    179.99,
    7650,
    45,
    'All Levels',
    'English',
    1,
    'Turn ideas into execution with startup validation, growth strategy, financial planning, team building, and operational systems.',
    '📈',
    'linear-gradient(135deg, #00B894, #55EFC4)'
  ),
  (
    'professional-photography-stunning-images',
    'Professional Photography: Capture Stunning Images',
    'photography',
    'Emma Wilson',
    4.90,
    4280,
    29.99,
    119.99,
    6200,
    32,
    'Beginner',
    'English',
    1,
    'Learn composition, light, camera settings, and pro editing workflows to consistently create portfolio-grade photos.',
    '📷',
    'linear-gradient(135deg, #636E72, #B2BEC3)'
  ),
  (
    'react-nextjs-complete-developer-guide',
    'React & Next.js - The Complete Developer Guide',
    'development',
    'Maximilian Schwarzmuller',
    4.80,
    9870,
    54.99,
    189.99,
    15400,
    55,
    'Intermediate',
    'English',
    1,
    'Ship production-ready React and Next.js apps with routing, server rendering, state management, authentication, and deployment.',
    '⚛️',
    'linear-gradient(135deg, #0984E3, #74B9FF)'
  ),
  (
    'music-production-ableton-live-12',
    'Music Production in Ableton Live 12',
    'music',
    'David Park',
    4.70,
    3650,
    39.99,
    159.99,
    5100,
    48,
    'Beginner',
    'English',
    1,
    'Compose, mix, and master tracks from scratch with practical lessons in sound design, arrangement, and creative workflow.',
    '🎵',
    'linear-gradient(135deg, #A29BFE, #6C5CE7)'
  ),
  (
    'advanced-css-animations-creative-coding',
    'Advanced CSS Animations & Creative Coding',
    'design',
    'Kevin Powell',
    4.90,
    7210,
    34.99,
    139.99,
    10800,
    36,
    'Intermediate',
    'English',
    1,
    'Create expressive interfaces with transitions, keyframes, SVG animation, scroll effects, and advanced layout choreography.',
    '✨',
    'linear-gradient(135deg, #E17055, #FAB1A0)'
  ),
  (
    'aws-cloud-practitioner-solutions-architect',
    'AWS Cloud Practitioner & Solutions Architect',
    'development',
    'Stephane Maarek',
    4.70,
    11300,
    49.99,
    199.99,
    16800,
    68,
    'Beginner',
    'English',
    1,
    'Prepare for AWS certifications with practical architecture labs covering IAM, EC2, S3, networking, and serverless patterns.',
    '☁️',
    'linear-gradient(135deg, #FDCB6E, #F39C12)'
  ),
  (
    'social-media-marketing-content-creation',
    'Social Media Marketing & Content Creation',
    'marketing',
    'Nina Patel',
    4.60,
    5150,
    29.99,
    109.99,
    8400,
    28,
    'Beginner',
    'English',
    1,
    'Grow audience and revenue through platform strategy, content systems, video creation, and performance optimization.',
    '📱',
    'linear-gradient(135deg, #E84393, #FD79A8)'
  ),
  (
    'blockchain-web3-development-solidity',
    'Blockchain & Web3 Development with Solidity',
    'development',
    'Patrick Collins',
    4.80,
    4670,
    59.99,
    249.99,
    7200,
    52,
    'Advanced',
    'English',
    1,
    'Build decentralized applications and smart contracts with Solidity while learning security practices for Web3 production systems.',
    '⛓️',
    'linear-gradient(135deg, #2D3436, #636E72)'
  );
