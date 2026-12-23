function handler(event) {
  var request = event.request;
  var uri = request.uri;
  /*__AUTH__*/

  if (uri === '/en' || uri === '/en/') {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: '/' },
      },
    };
  }

  if (uri.indexOf('/en/') === 0) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: {
        location: { value: uri.slice(3) },
      },
    };
  }

  if (uri.endsWith('/')) {
    request.uri += 'index.html';
  } else if (uri.lastIndexOf('.') === -1) {
    request.uri += '/index.html';
  }

  return request;
}
