from flask import Flask, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_url_path='', static_folder='templates')
CORS(app)  # Add this line to enable CORS for all routes

@app.route('/x')
def x_index():
    return app.send_static_file('x/index.html')

@app.route('/xeoi')
def xeoi_index():
    return app.send_static_file('xeoi/index.html')

# Catch non-existent routes and redirect to index.html
@app.errorhandler(404)
def catch_all(e):
    return app.send_static_file('xeoi/index.html')

if __name__ == '__main__':
    app.run(debug=True)
