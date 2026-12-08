// Builds the endpoint list from GET /api, so this page always matches endpoints.json.
// Everything from the API is inserted with textContent, never innerHTML, so it can't inject markup.

const apiBase = `${window.location.origin}/api`;

document.getElementById("base-url").textContent = apiBase;
document.getElementById("example-curl").textContent =
    `curl "${apiBase}/articles?topic=coding&sort_by=votes"`;

const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
};

const codeBlock = (summaryText, value) => {
    const details = el("details");
    details.append(el("summary", null, summaryText));
    const pre = el("pre", "code");
    pre.append(el("code", null, JSON.stringify(value, null, 2)));
    details.append(pre);
    return details;
};

const queriesList = (queries) => {
    // queries is either [] (none) or an object of { name: description }
    if (!queries || Array.isArray(queries)) return null;
    const list = el("ul", "queries");
    for (const [name, description] of Object.entries(queries)) {
        const item = el("li");
        item.append(el("code", null, name), document.createTextNode(`: ${description}`));
        list.append(item);
    }
    return list;
};

const renderEndpoint = (key, info) => {
    const [method, path] = key.split(" ");
    const card = el("article", "endpoint");
    card.id = key.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    const head = el("div", "endpoint-head");
    head.append(el("span", `method method-${method}`, method), el("span", "path", path));
    card.append(head);

    if (info.description) card.append(el("p", null, info.description));

    const queries = queriesList(info.queries);
    if (queries) card.append(queries);

    if (info.exampleRequest) card.append(codeBlock("Example request body", info.exampleRequest));
    if (info.exampleResponse) card.append(codeBlock("Example response", info.exampleResponse));

    return card;
};

fetch(apiBase)
    .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
    })
    .then(({ endpoints }) => {
        const container = document.getElementById("endpoints");
        container.replaceChildren(
            ...Object.entries(endpoints).map(([key, info]) => renderEndpoint(key, info))
        );
    })
    .catch(() => {
        const container = document.getElementById("endpoints");
        const message = el("p", "status", "The endpoint list couldn't load. You can still read it as JSON at ");
        const link = el("a", null, "/api");
        link.href = "/api";
        message.append(link, document.createTextNode("."));
        container.replaceChildren(message);
    });