const db = require(`../db/connection`)

const fetchArticles = (sort_by = "created_at", order = "DESC", topic) => {
  const validSortColumns = [
    "article_id",
    "title",
    "topic",
    "author",
    "created_at",
    "votes",
    "comment_count"
  ];
  const validOrders = ["ASC", "DESC"];

  if (!validSortColumns.includes(sort_by)) {
      return Promise.reject({ status: 400, msg: "Invalid sort_by query" });
  }
  if (!validOrders.includes(order.toUpperCase())) {
      return Promise.reject({status: 400, msg: "Invalid order query"});
  }

  const columnMap = {
        article_id: "articles.article_id",
        title: "articles.title",
        topic: "articles.topic",
        author: "articles.author",
        created_at: "articles.created_at",
        votes: "articles.votes",
        comment_count: "comment_count"
    };

  const values = [];
  let whereClause = "";

  if (topic) {
      values.push(topic);
      whereClause = "WHERE articles.topic = $1";
  }

  const queryStr = `
    SELECT articles.article_id, articles.title, articles.topic, articles.author, articles.created_at, 
           articles.votes, articles.article_img_url, COUNT(comments.comment_id)::int AS comment_count
    FROM articles
    LEFT JOIN comments ON comments.article_id = articles.article_id
    ${whereClause}
    GROUP BY articles.article_id
    ORDER BY ${columnMap[sort_by]} ${order};
  `;
    return db.query(queryStr, values).then(({ rows: articles }) => {
        return articles;
  });
};

const fetchArticleByID = (article_id) => {
    return db.query(`SELECT articles.*, COUNT(comments.comment_id)::int AS comment_count
                     FROM articles
                     LEFT JOIN comments ON comments.article_id = articles.article_id
                     WHERE articles.article_id = $1
                     GROUP BY articles.article_id;`,
        [article_id]).then(({ rows }) => {
        if (rows.length === 0) {
            return Promise.reject({ status: 404, msg: "Article Not Found" })
        }
        const article = rows[0]
        return article
    })
}

const updateArticleVoteCount = (article_id, inc_vote) => {
    return db.query(`UPDATE articles SET votes = votes + $2
                     WHERE article_id = $1
                     RETURNING *`, [article_id, inc_vote ?? 0])
        .then(({ rows }) => {
            if (rows.length === 0) {
                return Promise.reject({ status: 404, msg: "Article Not Found" })
            }
            return rows[0]
        })
}

const checkArticleExists = (article_id) => {
    return db.query(`SELECT article_id
                    FROM articles
                    WHERE article_id = $1;`,
            [article_id]).then(({ rows }) => {
                if (rows.length === 0) {
                    return Promise.reject({ status: 404, msg: "Article Not Found" })
                }
    })
}


module.exports = { fetchArticles, fetchArticleByID, updateArticleVoteCount, checkArticleExists }