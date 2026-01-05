FROM node:20-bookworm

RUN apt-get update && apt-get install -y \
    procs \
    lsof \
    iproute2 \
    net-tools \
    tcpdump \
    strace \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY app/ .

CMD ["node", "server.js"]