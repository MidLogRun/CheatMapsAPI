

// scripts/run-addObs.js
const controller = require('../controllers/controller');

function createStubReqRes({ body = {}, headers = {} } = {}) {
    const req = { body, headers, get: n => headers[String(n).toLowerCase()] };
    const out = { body: undefined };
    let doneResolve;
    const done = new Promise(r => (doneResolve = r));
    const res = {
        statusCode: 200,
        headers: {},
        status(c){ this.statusCode=c; return this; },
        set(k,v){ this.headers[String(k).toLowerCase()] = v; return this; },
        json(p){ out.body=p; doneResolve(); return this; },
        send(p){ out.body=p; doneResolve(); return this; },
        end(p){ out.body = p ?? out.body; doneResolve(); return this; }
    };
    return { req, res, out, done };
}

(async () => {
    const body = {
        UserID: '123abcuser',
        notes: 'manual smoke add',           // <-- lowercase matches controller
        verificationRating: 4,
        locationData: {                      // <-- shape matches controller
            coords: { latitude: 39.7392, longitude: -104.9903, accuracy: 5 }
        },
        obsDate: Date.now(),
        photoFileLocation: 'https://example.com/test.jpg'
    };

    const { req, res, out, done } = createStubReqRes({ body });

    await controller.addObs(req, res);
    await done;

    console.log('Status:', res.statusCode);
    console.log('Body:', out.body);
})();
