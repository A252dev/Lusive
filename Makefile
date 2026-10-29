.PHONY: build up down restart logs status deploy clean

APP_NAME := nextjs-app
IMAGE_NAME := nextjs-app:latest
CONTAINER_PORT := 3000

SERVER_USER := root
SERVER_HOST := 132.243.124.149
SERVER_PATH := /opt/nextjs-app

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

deploy: build
	docker save $(IMAGE_NAME) | gzip | ssh $(SERVER_USER)@$(SERVER_HOST) 'docker load'
	ssh $(SERVER_USER)@$(SERVER_HOST) 'mkdir -p $(SERVER_PATH)'
	scp compose.yaml $(SERVER_USER)@$(SERVER_HOST):$(SERVER_PATH)/compose.yaml
	ssh $(SERVER_USER)@$(SERVER_HOST) 'cd $(SERVER_PATH) && docker compose up -d --no-build'

clean:
	docker image rm $(IMAGE_NAME)
