FROM python:3.14

ADD . .

RUN python3 -m pip install -r requirements.txt
ENTRYPOINT [ "fastapi", "run", "server.py", "--port", "80"]
