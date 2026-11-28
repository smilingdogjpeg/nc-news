const { fetchArticles, fetchArticleByID, updateArticleVoteCount } = require(`../models/articles.models`)
const { checkTopicExists } = require(`../models/topics.models`)

const getArticles = (req, res, next) => {
    const { sort_by, order, topic } = req.query;

    const promises = [fetchArticles(sort_by, order, topic)];
    if (topic) {
        promises.push(checkTopicExists(topic));
    }

    Promise.all(promises)
        .then(([articles]) => {
            res.status(200).send({ articles });
        })
        .catch(next);
}

const getArticleByID = (req, res, next) => {
    const { article_id } = req.params
    fetchArticleByID(article_id).then((article) => {
        res.status(200).send({ article })
    })
        .catch(next)
}

const updateVotesByArticleID = (req, res, next) => {
    const { article_id } = req.params
    const { inc_votes } = req.body
    return updateArticleVoteCount(article_id, inc_votes).then((article) => {
        res.status(200).send({ article })
    })
        .catch(next)
}



module.exports = { getArticles, getArticleByID, updateVotesByArticleID }