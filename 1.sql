CREATE DATABASE todolist;

CREATE TABLE user (
    id INT auto_increment primary key,
    username varchar(100) unique,
    password varchar(100)
)

CREATE TABLE job {
    job_id INT auto_increment primary key,
    user_id INT,
    job,
    FOREIGN KEY (user_id) REFERENCES user(id)
}