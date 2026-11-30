export default (function () {
	// DOMParser builds an inert document: no scripts run, no images load, no event handlers fire.
	// (innerHTML on an element of the live document would run <img onerror> even when it is never attached.)
	var parser = new DOMParser();

	function decodeHTMLEntities(str) {
		if (str && typeof str === 'string') {
			var body = parser.parseFromString(str, 'text/html').body;
			// Find all script tags and remove them.
			body.querySelectorAll('script').forEach( n => n.remove() );
			body.querySelectorAll('iframe').forEach( n => n.remove() );
			// Get the plain text; this removes all HTML, but keeps the content.
			str = body.textContent;
		}

		return str;
	}

	return decodeHTMLEntities;
})();
