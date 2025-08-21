-- Create Database named 'main':
CREATE DATABASE main;
use main;

-- Create table login    
CREATE TABLE login (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId CHAR(40) UNIQUE,
    userPassword CHAR(255),
    userName CHAR(40),
);

-- INSERT VALUES:
INSERT INTO login (userId, userPassword, userName) VALUES ('randomId', '123456789', 'Alice');

-- UPDATE VALUES:
UPDATE login
SET userId = 'randomIdChanged'
WHERE id = 1

-- Create table attendanceinfo
CREATE TABLE attendanceinfo (
    serialNo INT AUTO_INCREMENT PRIMARY KEY,
    uniqueMainQrId CHAR(40) UNIQUE,
    memberName CHAR(255),
    memberPassword CHAR(40),
    scannedStatus BOOLEAN DEFAULT FALSE,
    linkToQr VARCHAR(150)
); 

-- INSERT VALUES 
INSERT INTO attendanceinfo (uniqueMainQrId, memberName, memberPassword, scannedStatus) VALUES ('randomId', '123456789', 'Alice', 0);

-- If Safe Error Encountered:
SET SQL_SAFE_UPDATES = 1;   -- turn ON
#CodeToRun 
SET SQL_SAFE_UPDATES = 0;   -- turn OFF