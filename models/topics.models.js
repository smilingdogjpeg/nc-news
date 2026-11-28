const db = require(`../db/connection`)

const fetchTopics = () => {
    return db.query(`SELECT * FROM topics`)
        .then(({ rows: topics }) => {
            return topics
        })
}

const checkTopicExists = (topic) => {
    return db.query(`SELECT slug
                     FROM topics
                     WHERE slug = $1;`,
        [topic]).then(({rows}) => {
        if (rows.length === 0) {
            return Promise.reject({status: 404, msg: "Topic Not Found"})
        }
    })
}

module.exports = { fetchTopics, checkTopicExists }