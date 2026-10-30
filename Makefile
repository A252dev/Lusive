.PHONY: install build docker-build deploy

APP_NAME := nextjs-app
IMAGE_NAME := nextjs-app:latest
CONTAINER_PORT := 3000

SERVER_USER := root
SERVER_HOST := 213.109.203.67
SERVER_PATH := /home/nextjs-app
SSH_PORT := 56777

SSH_TARGET := $(SERVER_USER)@$(SERVER_HOST)
SSH := ssh -p $(SSH_PORT)

# SSH := ssh $(SERVER_USER)@$(SERVER_HOST) -p $(SSH_PORT)
RSYNC_SSH := ssh -p $(SSH_PORT)

install:
	npm ci

build:
	npm run build

docker-build:
	docker build -t nextjs-app:latest .

deploy:
	$(SSH) $(SSH_TARGET) "mkdir -p $(SERVER_PATH)"

	rsync -avz \
		-e "$(RSYNC_SSH)" \
		./ $(SSH_TARGET):$(SERVER_PATH)/

	$(SSH) $(SSH_TARGET) \
		"cd $(SERVER_PATH) && docker compose up -d --build"
