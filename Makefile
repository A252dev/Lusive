.PHONY: deploy

APP_NAME := nextjs-app
IMAGE_NAME := nextjs-app:latest
CONTAINER_PORT := 3000

SERVER_USER := root
SERVER_HOST := 213.109.203.67
SERVER_PATH := /home/nextjs-app
SSH_PORT := 56777

# SSH := ssh -p $(SSH_PORT)
# SCP := scp -P $(SSH_PORT)

SSH := ssh -o ConnectTimeout=10 -o ServerAliveInterval=15 -o ServerAliveCountMax=2 -p $(SSH_PORT)
SCP := scp -o ConnectTimeout=10 -P $(SSH_PORT)

build:
	docker build -t $(IMAGE_NAME) .
 
up:
	docker compose up -d --build

down:
	docker compose down

restart:
	docker compose restart

logs:
	docker compose logs -f nextjs

status:
	docker compose ps

deploy:
	@echo "DONE!"

clean:
	docker image rm $(IMAGE_NAME)