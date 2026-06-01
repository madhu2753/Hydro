FROM node:24-bookworm-slim

RUN apt-get update \
    && apt-get install -y --no-install-recommends git ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /workspace

COPY states/ ./states/
COPY tests/ ./tests/
COPY environment/run-tests-eval.sh /test.sh

RUN chmod +x /test.sh

ENTRYPOINT []
