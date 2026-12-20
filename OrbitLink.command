#!/bin/bash

cd "$(dirname "$0")" || exit 1

echo "Starting OrbitLink..."

open -a Docker

until docker info > /dev/null 2>&1; do
    echo "Waiting for Docker..."
    sleep 3
done

docker start orbitlink_db || exit 1

until docker exec orbitlink_db pg_isready \
    -U orbitlink_user -d orbitlink > /dev/null 2>&1; do
    sleep 2
done

echo "Database ready."

if ! curl -fsS http://localhost:8080/api/services > /dev/null 2>&1; then
    (
        cd SourceCode/backend || exit 1
        ./mvnw spring-boot:run
    ) &
fi

if ! curl -fsS http://localhost:5173 > /dev/null 2>&1; then
    (
        cd SourceCode/frontend || exit 1
        npm run dev -- --port 5173 --strictPort
    ) &
fi

for i in {1..90}; do
    if curl -fsS http://localhost:8080/api/services > /dev/null 2>&1 &&
       curl -fsS http://localhost:5173 > /dev/null 2>&1; then
        open http://localhost:5173
        echo "OrbitLink is running."
        wait
        exit 0
    fi
    sleep 2
done

echo "Startup timed out. Check the logs."
wait