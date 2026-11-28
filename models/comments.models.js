const db = require(`../db/connection`)
const { checkArticleExists } = require(`./articles.models`)
const { checkUserExists } = require(`./users.models`)

const fetchCommentsByArticleID = (article_id) => {
    return db.query(`SELECT * FROM comments 
                    WHERE comments.article_id = $1
                    ORDER BY created_at DESC`,
        [article_id]).then(({ rows }) => {
            return rows
        })
}

const newComment = (article_id, username, body) => {
    if (!username || !body) {
        return Promise.reject({ status: 400, msg: "Bad Request" })
    }

    return checkArticleExists(article_id)
        .then(() => checkUserExists(username))
        .then(() => {
            return db.query(`INSERT INTO comments (article_id, author, body)
                            VALUES ($1, $2, $3)
                            RETURNING *`,
                [article_id, username, body])
        })
        .then(({ rows }) => {
            return rows[0]
        })
}

const updateCommentVoteCount = (comment_id, inc_vote) => {
    return db.query(`UPDATE comments SET votes = votes + $2 
                    WHERE comment_id = $1 
                    RETURNING *`, [comment_id, inc_vote ?? 0])
        .then(({ rows }) => {
            if (rows.length === 0) {
                return Promise.reject({ status: 404, msg: "Comment Not Found" })
            }
            return rows[0]
        })
}

const removeComment = (comment_id) => {
    return db.query(`DELETE 
                    FROM comments
                    WHERE comment_id = $1
                    RETURNING *`,
        [comment_id])
        .then(({ rows }) => {
            return rows[0] || null
        })
}



module.exports = { fetchCommentsByArticleID, newComment, updateCommentVoteCount, removeComment }