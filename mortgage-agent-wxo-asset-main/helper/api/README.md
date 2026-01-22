## External Document Endpoint FastAPI

Create and activate a virtual environment using venv tpye:

```
python3 -m venv .venv
source .venv/bin/activate
```

## Run application locally

Run the application on port 3000 with

```
uvicorn main:app --port 3000 --reload
```

## Access Open API Documentation

http://127.0.0.1:3000/docs

## Access Open API spec for Watson Assistant to import into Watson Assistant (if needs be)

http://127.0.0.1:3000/openapi.json

## Run in container:

Run it locally for test purposes before testing in code engine as its quicker.
Podman is a good option.

1. Build the container

podman build -t kong_apic_ai_migration .

2. Run the container on the port specified.

podman run --env-file .env -p 3000:3000 kong_apic_ai_migration

Navigate to http://127.0.0.1:3000/docs
