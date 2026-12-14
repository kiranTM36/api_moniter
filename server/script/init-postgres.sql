
-- 1. Users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Monitored APIs
CREATE TABLE monitored_apis (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    url TEXT NOT NULL,
    method VARCHAR(10) DEFAULT 'GET',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
);

-- 3. Monitoring schedules
CREATE TABLE monitoring_schedules (
    id SERIAL PRIMARY KEY,
    api_id INT NOT NULL,
    interval_seconds INT NOT NULL DEFAULT 60,
    next_check_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_api_schedule
        FOREIGN KEY (api_id)
        REFERENCES monitored_apis(id)
        ON DELETE CASCADE
);

-- 4. Monitoring results
CREATE TABLE monitoring_results (
    id BIGSERIAL PRIMARY KEY,
    api_id INT NOT NULL,
    status_code INT,
    response_time INT,
    is_success BOOLEAN NOT NULL,
    response_headers JSONB,
    error_message TEXT,
    checked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_api_result
        FOREIGN KEY (api_id)
        REFERENCES monitored_apis(id)
        ON DELETE CASCADE
);

-- Indexes
CREATE INDEX idx_api_user
ON monitored_apis(user_id);

CREATE INDEX idx_schedule_next_check
ON monitoring_schedules(next_check_at);

CREATE INDEX idx_results_api_checked
ON monitoring_results(api_id, checked_at DESC);
