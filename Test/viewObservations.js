const controller = require('../controllers/controller');


function createStubReqRes({body = {}, headers = {}} = {}) {
    const req = {body, headers, get: n => headers[String(n).toLowerCase()]};
    const out = {body: undefined};
    let doneResolve;
    const done = new Promise(r => (doneResolve = r));
    const res = {
        statusCode: 200,
        headers: {},
        status(c) {
            this.statusCode = c;
            return this;
        },
        set(k, v) {
            this.headers[String(k).toLowerCase()] = v;
            return this;
        },
        json(p) {
            out.body = p;
            doneResolve();
            return this;
        },
        send(p) {
            out.body = p;
            doneResolve();
            return this;
        },
        end(p) {
            out.body = p ?? out.body;
            doneResolve();
            return this;
        }
    };
    return {req, res, out, done};
}


(async () => {

    const body = {}
    const {req, res, out, done} = createStubReqRes({body});
    await controller.sendAll(req, res, out, done);
    await done;

    console.log(out.body);


})();