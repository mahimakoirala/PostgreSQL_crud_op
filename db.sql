-- CREATE TABLE IF NOT EXISTS users(
--   user_id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--   username varchar(50) NOT NULL UNIQUE,
--   email varchar(50) NOT NULL UNIQUE
-- );

-- ALTER TABLE users
-- ADD COLUMN name varchar(30) NOT NULL;

-- DROP TABLE users;

-- INSERT INTO users ( username, email , name)
-- VALUES ('mAHIMA', 'koirala@gmail.com', 'mahima koirala');


-- SELECT * FROM users;

-- UPDATE users 
-- SET name = 'koiralaaaaaaaa'
-- WHERE user_id = 1;

-- DELETE FROM users 
-- where user_id = 1;

-- CREATE TABLE posts(
--   post_id int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
--   user_id int REFERENCES users(user_id),
--   title text NOT NULL,
--   body text NOT NULL
-- );

INSERT INTO crud ( crudname) 
VALUES ( 'hiii')

-- CREATE VIEW post_info AS
--   SELECT title, username 
--   FROM posts INNER JOIN users 
--   on posts.user_id = users.user_id;

-- select * from post_info;