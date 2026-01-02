from flask import Flask, request

app = Flask(__name__)


@app.route('/flag', methods=['PUT'])
def flag():
    
    param_query = request.args.get('admin')
    if not param_query or param_query != 'true':
        return "Query param 'admin' must be 'true'", 400
    
    if not request.headers.get('Authorization') or not request.headers.get('Authorization').startswith('Bearer '):
        return "Authorization header must be 'Bearer YOUR_TOKEN'", 401
    
    if not request.headers.get('User-Agent') or 'brave' not in request.headers.get('User-Agent').lower():
        return "You must be using brave user agent", 400

    data = request.get_json()
    if not data:
        return "Body must be JSON", 400
    secret = data.get('secret')
    if not secret :
        return "You must supply secret in your JSON body", 400
    if str(secret) != '9':
        return "Value must be a number between 1 and 10", 400
    

    response = app.response_class(
        response="Congratulations! You found the flag.\n\nshellpath{gg_i_hope_u_learned_something_new_in_this_session}",
        status=200,
        mimetype='text/plain'
    )
    return response

@app.route('/')
def home():
    return "path must be /flag"

if __name__ == '__main__':
    app.run(port=1337, debug=True)