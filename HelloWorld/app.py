from flask import Flask, jsonify

app = Flask (__name__)

@app.route('/')
def hello():
    return "Hello, World!"

@app.route('/greet/<name>')
def greet(name):
    return f"Hello, {name}!"

if __name__ == '__main__':
    app.run(debug=True)

@app.route('/info')
def info():
    return {
        "message": "This is a JSON response",
        "status": "success"
    }
