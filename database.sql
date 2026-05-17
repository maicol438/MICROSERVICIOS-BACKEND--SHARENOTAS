-- ============================================================
-- Script SQL - microservicios_db
-- Ejecutar en phpMyAdmin > pestaña SQL
-- ============================================================

CREATE DATABASE IF NOT EXISTS microservicios_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE microservicios_db;

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    username    VARCHAR(50)  NOT NULL UNIQUE,
    email       VARCHAR(100) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Tabla de Items de Negocio (vinculados al usuario)
CREATE TABLE IF NOT EXISTS business_items (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    title       VARCHAR(100) NOT NULL,
    description TEXT,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla de Notas (para el microservicio notes-service)
CREATE TABLE IF NOT EXISTS notes (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    user_id     INT          NOT NULL,
    title       VARCHAR(200) NOT NULL,
    content     TEXT         NOT NULL,
    created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tabla de Notas Compartidas
CREATE TABLE IF NOT EXISTS shared_notes (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    note_id             INT NOT NULL,
    shared_with_user_id INT NOT NULL,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE,
    FOREIGN KEY (shared_with_user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_share (note_id, shared_with_user_id)
) ENGINE=InnoDB;
