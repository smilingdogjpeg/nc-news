const db = require(`../db/connection`)

const fetchUsers = () => {
    return db.query(`SELECT * FROM users`)
        .then(({ rows: users }) => {
            return users
        })
}

const checkUserExists = (username) => {
    return db.query(`SELECT username
                     FROM users
                     WHERE username = $1;`,
        [username]).then(({ rows }) => {
        if (rows.length === 0) {
            return Promise.reject({ status: 404, msg: "User Not Found" })
        }
    })
}

module.exports = { fetchUsers, checkUserExists }